import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ params: string[] }> }
) {
  const resolvedParams = await params;
  
  // Join all params and decode to get the original URL
  const encodedUrl = resolvedParams.params.join('/');
  const url = decodeURIComponent(encodedUrl);

  if (!url) {
    return NextResponse.json({ error: 'Missing URL parameter' }, { status: 400 });
  }

  try {
    // For Google Photos, try to extract the actual image URL
    if (url.includes('photos.app.goo.gl')) {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });
      
      const html = await response.text();
      
      // Try multiple patterns to extract the image URL
      let imageUrlMatch = 
        html.match(/"(https:\/\/lh3\.googleusercontent\.com[^"]+)"/) ||
        html.match(/"(https:\/\/lh4\.googleusercontent\.com[^"]+)"/) ||
        html.match(/"(https:\/\/lh5\.googleusercontent\.com[^"]+)"/) ||
        html.match(/url\("(https:\/\/lh\d\.googleusercontent\.com[^"]+)"\)/) ||
        html.match(/'(https:\/\/lh\d\.googleusercontent\.com[^']+)'/);
      
      console.log('Google Photos HTML length:', html.length);
      console.log('Image URL match found:', !!imageUrlMatch);
      
      if (imageUrlMatch) {
        let actualImageUrl = imageUrlMatch[1];
        console.log('Original URL:', actualImageUrl);
        
        // Remove all Google Photos size and processing parameters
        actualImageUrl = actualImageUrl.replace(/=w\d+-h\d+-p-k/g, '');
        actualImageUrl = actualImageUrl.replace(/=w\d+-h\d+/g, '');
        actualImageUrl = actualImageUrl.replace(/=s\d+/g, '');
        actualImageUrl = actualImageUrl.replace(/=w\d+/g, '');
        actualImageUrl = actualImageUrl.replace(/=h\d+/g, '');
        actualImageUrl = actualImageUrl.replace(/-p-k/g, '');
        actualImageUrl = actualImageUrl.replace(/-p/g, '');
        actualImageUrl = actualImageUrl.replace(/-k/g, '');
        
        // Add parameter to get original full quality image
        actualImageUrl += '=s0'; // s0 means original size
        
        console.log('Modified URL:', actualImageUrl);
        
        const imageResponse = await fetch(actualImageUrl);
        
        console.log('Image response status:', imageResponse.status);
        console.log('Image response content-type:', imageResponse.headers.get('Content-Type'));
        
        if (imageResponse.ok) {
          const imageBuffer = await imageResponse.arrayBuffer();
          console.log('Image buffer size:', imageBuffer.byteLength);
          
          if (imageBuffer.byteLength === 0) {
            console.log('Empty image buffer received');
            return NextResponse.json({ error: 'Empty image received' }, { status: 500 });
          }
          
          return new NextResponse(imageBuffer, {
            headers: {
              'Content-Type': imageResponse.headers.get('Content-Type') || 'image/jpeg',
              'Cache-Control': 'public, max-age=3600',
              'Accept-Ranges': 'bytes',
              'Content-Length': imageBuffer.byteLength.toString(),
            },
          });
        } else {
          console.log('Image response not OK:', imageResponse.statusText);
        }
      } else {
        console.log('No image URL found in HTML');
        // Log first 500 chars of HTML to see what we got
        console.log('HTML snippet:', html.substring(0, 500));
      }
    }

    // For other image URLs, fetch directly
    const response = await fetch(url);
    if (response.ok) {
      const imageBuffer = await response.arrayBuffer();
      
      return new NextResponse(imageBuffer, {
        headers: {
          'Content-Type': response.headers.get('Content-Type') || 'image/jpeg',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    return NextResponse.json({ error: 'Failed to fetch image' }, { status: 500 });
  } catch (error) {
    console.error('Error fetching image:', error);
    return NextResponse.json({ error: 'Failed to fetch image' }, { status: 500 });
  }
}