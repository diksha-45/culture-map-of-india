// src/utils/pageUtils.js
export const createPageUrl = (page) => {
  const routes = {
    'Home': '/',
    'Regions': '/regions',
    'Categories': '/about',
    'Discover': '/regions',
    'Contact': '/contact'
  };
  return routes[page] || '/';
};
