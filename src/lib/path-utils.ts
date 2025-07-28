/**
 * Get the correct asset path for both local development and GitHub Pages
 */
export function getAssetPath(path: string): string {
  // Remove leading slash if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  
  // In production (GitHub Pages), use the basePath
  if (process.env.NODE_ENV === 'production') {
    return `/website/${cleanPath}`;
  }
  
  // In development, use the path as is
  return `/${cleanPath}`;
}
