'use client';

import { useState, useEffect } from 'react';

interface InstagramPost {
  id: string;
  media_url: string;
  caption: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  permalink: string;
  timestamp: string;
}

interface InstagramFeedProps {
  accessToken?: string;
  userId?: string;
  limit?: number;
  className?: string;
}

export default function InstagramFeed({ 
  accessToken,
  userId,
  limit = 6,
  className = ""
}: InstagramFeedProps) {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Sample Instagram images from @acharadublin (you'll replace these with actual API calls)
  const samplePosts = [
    {
      id: '1',
      media_url: '/images/achara-1.jpg',
      caption: 'Grilled lemongrass chicken with fresh herbs #acharadublin #thaifood',
      media_type: 'IMAGE' as const,
      permalink: 'https://instagram.com/p/sample1',
      timestamp: '2024-01-15T12:00:00.000Z'
    },
    {
      id: '2',
      media_url: '/images/achara-2.jpg',
      caption: 'Northern Thai larb - traditional and authentic #northernthai',
      media_type: 'IMAGE' as const,
      permalink: 'https://instagram.com/p/sample2',
      timestamp: '2024-01-14T18:30:00.000Z'
    },
    {
      id: '3',
      media_url: '/images/achara-3.jpg',
      caption: 'Tom Yum Goong - the perfect balance of spicy and sour',
      media_type: 'IMAGE' as const,
      permalink: 'https://instagram.com/p/sample3',
      timestamp: '2024-01-13T19:45:00.000Z'
    },
    {
      id: '4',
      media_url: '/images/achara-4.jpg',
      caption: 'Fresh ingredients prepared daily in our kitchen',
      media_type: 'IMAGE' as const,
      permalink: 'https://instagram.com/p/sample4',
      timestamp: '2024-01-12T16:20:00.000Z'
    },
    {
      id: '5',
      media_url: '/images/achara-5.jpg',
      caption: 'Mango sticky rice - the perfect end to your meal',
      media_type: 'IMAGE' as const,
      permalink: 'https://instagram.com/p/sample5',
      timestamp: '2024-01-11T20:15:00.000Z'
    },
    {
      id: '6',
      media_url: '/images/achara-6.jpg',
      caption: 'Our cozy dining room ready for your visit',
      media_type: 'IMAGE' as const,
      permalink: 'https://instagram.com/p/sample6',
      timestamp: '2024-01-10T17:30:00.000Z'
    }
  ];

  useEffect(() => {
    const fetchInstagramPosts = async () => {
      if (accessToken && userId) {
        try {
          // Real Instagram Basic Display API call would go here
          const response = await fetch(
            `https://graph.instagram.com/me/media?fields=id,caption,media_url,media_type,permalink,timestamp&access_token=${accessToken}&limit=${limit}`
          );
          const data = await response.json();
          setPosts(data.data || []);
        } catch (err) {
          setError('Failed to load Instagram posts');
          setPosts(samplePosts.slice(0, limit));
        }
      } else {
        // Use sample posts when no API credentials provided
        setPosts(samplePosts.slice(0, limit));
      }
      setLoading(false);
    };

    fetchInstagramPosts();
  }, [accessToken, userId, limit]);

  if (loading) {
    return (
      <div className={`${className}`}>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[...Array(limit)].map((_, index) => (
            <div key={index} className="aspect-square bg-gray-200 animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (error && posts.length === 0) {
    return (
      <div className={`${className}`}>
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <p className="text-gray-600">{error}</p>
          <p className="text-sm text-gray-500 mt-2">
            Follow us @acharadublin for the latest updates
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className}`}>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {posts.map((post) => (
          <a
            key={post.id}
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
          >
            <img
              src={post.media_url}
              alt={post.caption?.split('#')[0] || 'Instagram post'}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `data:image/svg+xml;base64,${btoa(
                  `<svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="400" height="400" fill="#FFF7ED"/>
                    <circle cx="200" cy="150" r="40" fill="#FFBF00"/>
                    <rect x="160" y="220" width="80" height="60" fill="#FFBF00"/>
                    <text x="200" y="320" text-anchor="middle" fill="#F59600" font-size="18" font-family="Arial">Achara Food</text>
                  </svg>`
                )}`;
              }}
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
              <svg 
                className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
          </a>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <a
          href="https://www.instagram.com/acharadublin/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-300"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
          Follow @acharadublin for more
        </a>
      </div>
    </div>
  );
}