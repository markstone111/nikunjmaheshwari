import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteMeta {
  title: string;
  favicon: string;
}

const DEFAULT_META: RouteMeta = {
  title: 'Nikunj Maheshwari | Software Engineer & AI Systems',
  favicon: '/favicons/brutalist-n-node.svg',
};

const ROUTE_META_MAP: Array<{ match: (path: string) => boolean; meta: RouteMeta }> = [
  {
    match: (p) => p === '/tars',
    meta: {
      title: 'T.A.R.S / C.A.S.E // Nikunj Maheshwari',
      favicon: '/favicons/tars-monolith.svg',
    },
  },
  {
    match: (p) => p === '/terminal',
    meta: {
      title: 'Terminal CLI // Nikunj Maheshwari',
      favicon: '/favicons/terminal-agent.svg',
    },
  },
  {
    match: (p) => p === '/projects',
    meta: {
      title: 'Projects & Architecture // Nikunj Maheshwari',
      favicon: '/favicons/multi-agent-loop.svg',
    },
  },
  {
    match: (p) => p.startsWith('/blogs'),
    meta: {
      title: 'Engineering Lab & Blogs // Nikunj Maheshwari',
      favicon: '/favicons/multi-agent-loop.svg',
    },
  },
  {
    match: (p) => p === '/experience',
    meta: {
      title: 'Experience Dossier // Nikunj Maheshwari',
      favicon: '/favicons/agent-core.svg',
    },
  },
  {
    match: (p) => p === '/resume',
    meta: {
      title: 'Resume // Nikunj Maheshwari',
      favicon: '/favicons/agent-core.svg',
    },
  },
  {
    match: (p) => p === '/developers' || p === '/docs',
    meta: {
      title: 'Developer API & Docs // Nikunj Maheshwari',
      favicon: '/favicons/mcp-connector.svg',
    },
  },
  {
    match: (p) => p === '/obsessions',
    meta: {
      title: 'Obsessions // Nikunj Maheshwari',
      favicon: '/favicons/mcp-connector.svg',
    },
  },
  {
    match: (p) => p === '/certifications',
    meta: {
      title: 'Certifications // Nikunj Maheshwari',
      favicon: '/favicons/mcp-connector.svg',
    },
  },
  {
    match: (p) => p === '/beyond_ide',
    meta: {
      title: 'Beyond IDE // Nikunj Maheshwari',
      favicon: '/favicons/brutalist-n-node.svg',
    },
  },
  {
    match: (p) => p === '/about',
    meta: {
      title: 'About // Nikunj Maheshwari',
      favicon: '/favicons/brutalist-n-node.svg',
    },
  },
  {
    match: (p) => p === '/contact',
    meta: {
      title: 'Contact // Nikunj Maheshwari',
      favicon: '/favicons/brutalist-n-node.svg',
    },
  },
  {
    match: (p) => p === '/privacy',
    meta: {
      title: 'Privacy Policy // Nikunj Maheshwari',
      favicon: '/favicons/brutalist-n-node.svg',
    },
  },
];

export function resolveRouteMeta(pathname: string): RouteMeta {
  const found = ROUTE_META_MAP.find((entry) => entry.match(pathname));
  return found ? found.meta : DEFAULT_META;
}

export function useRouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = resolveRouteMeta(pathname);
    document.title = meta.title;

    let iconLink = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!iconLink) {
      iconLink = document.createElement('link');
      iconLink.rel = 'icon';
      iconLink.type = 'image/svg+xml';
      document.head.appendChild(iconLink);
    }
    iconLink.href = meta.favicon;
  }, [pathname]);
}
