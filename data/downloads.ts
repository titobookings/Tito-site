import { 
  Smartphone, 
  Monitor, 
  Apple,
  PlayCircle,
  Store,
  Bus,
  Hotel,
  Users,
  User,
  Briefcase,
  LucideIcon
} from 'lucide-react';
import { PlatformIcon } from '@/components/shared/PlatformIcon';

// TODO: Replace this placeholder with the public custom domain connected to the R2 bucket.
const R2_DOWNLOAD_BASE_URL = 'https://downloads.titobookings.com';

export interface DownloadApp {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon| React.ComponentType<{ className?: string; width?: number; height?: number }>;
  color: string;
  gradient: string;
  audience: string;
  platforms: {
    name: string;
    url: string;
    icon: LucideIcon| React.ComponentType<{ className?: string; width?: number; height?: number }>;
  }[];
  downloads: {
    name: string;
    url: string;
    icon: LucideIcon| React.ComponentType<{ className?: string; width?: number; height?: number }>;
    size?: string;
  }[];
  features?: string[];
  qrCode?: string;
}

export const downloadApps: DownloadApp[] = [
  {
    id: 'marketplace',
    name: 'TiTO Marketplace',
    description: 'The public-facing hub — discover and book all TiTO services.',
    icon: Store,
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600',
    audience: 'General Public / Customers',
    platforms: [
      { name: 'App Store', url: 'https://apps.apple.com/search?term=TiTO%20Bookings', icon: Apple },
      { name: 'Google Play', url: 'https://play.google.com/store/search?q=TiTO%20Bookings&c=apps', icon: PlayCircle },
    ],
    downloads: [
      { name: 'iOS App', url: 'https://apps.apple.com/search?term=TiTO%20Bookings', icon: Apple, size: '45 MB' },
      { name: 'Android APK', url: 'https://play.google.com/store/apps/details?id=com.titobookings.consumer', icon: Smartphone, size: '32 MB' },
    ],
    features: ['Discover Services', 'Book Bookings', 'Manage Reservations', 'View History'],
  },
  {
    id: 'orga',
    name: 'TiTO Orga',
    description: 'Operational management platform for service partners.',
    icon: Briefcase,
    color: 'purple',
    gradient: 'from-purple-500 to-purple-600',
    audience: 'Event Organizers / Partners',
    platforms: [
      { name: 'App Store', url: 'https://apps.apple.com/search?term=TiTO%20Orga', icon: Apple },
      { name: 'Google Play', url: 'https://play.google.com/store/search?q=TiTO%20Orga&c=apps', icon: PlayCircle },
    ],
    downloads: [
      { name: 'iOS App', url: 'https://apps.apple.com/search?term=TiTO%20Orga', icon: Apple, size: '52 MB' },
      { name: 'Android APK', url: 'https://play.google.com/store/apps/details?id=com.titobookings.organizer', icon: Smartphone, size: '38 MB' },
    ],
    features: ['Event Management', 'Partner Dashboard', 'Analytics', 'Revenue Tracking'],
  },
  {
    id: 'bus-operator',
    name: 'Bus Operator Dashboard',
    description: 'Full transport business management — fleet, trips, revenue.',
    icon: Bus,
    color: 'green',
    gradient: 'from-green-500 to-green-600',
    audience: 'Bus Companies',
    platforms: [
      { name: 'App Store', url: 'https://apps.apple.com/search?term=TiTO%20Bus%20Operator', icon: Apple },
      { name: 'Google Play', url: 'https://play.google.com/store/search?q=TiTO%20Bus%20Operator&c=apps', icon: PlayCircle },
    ],
    downloads: [
      // TODO: Replace the object key below with the exact key used in R2.
      { name: 'Desktop App (Windows)', url: `${R2_DOWNLOAD_BASE_URL}/Tito%20Operator%20Panel%208%20Setup.exe`, icon: Monitor, size: '254 MB' },
    ],
    features: ['Fleet Management', 'Trip Planning', 'Revenue Analytics', 'Driver Scheduling'],
  },
  {
    id: 'driver-app',
    name: 'Driver App',
    description: 'Trip management, passenger manifests, live status updates.',
    icon: User,
    color: 'orange',
    gradient: 'from-orange-500 to-orange-600',
    audience: 'Bus Drivers',
    platforms: [
      { name: 'App Store', url: 'https://apps.apple.com/search?term=TiTO%20Driver', icon: Apple },
      { name: 'Google Play', url: 'https://play.google.com/store/search?q=TiTO%20Driver&c=apps', icon: PlayCircle },
    ],
    downloads: [
      { name: 'iOS App', url: 'https://apps.apple.com/search?term=TiTO%20Driver', icon: Apple, size: '28 MB' },
      { name: 'Android APK', url: 'https://play.google.com/store/search?q=TiTO%20Driver&c=apps', icon: Smartphone, size: '22 MB' },
    ],
    features: ['Trip Management', 'Passenger Manifests', 'Live Updates', 'Route Navigation'],
  },
  {
    id: 'agent-app',
    name: 'Agent App',
    description: 'Sell and issue tickets and reservations across TiTO services.',
    icon: Users,
    color: 'cyan',
    gradient: 'from-cyan-500 to-cyan-600',
    audience: 'Ticketing Agents',
    platforms: [
      { name: 'App Store', url: 'https://apps.apple.com/search?term=TiTO%20Agent', icon: Apple },
      { name: 'Google Play', url: 'https://play.google.com/store/search?q=TiTO%20Agent&c=apps', icon: PlayCircle },
    ],
    downloads: [
      { name: 'iOS App', url: 'https://apps.apple.com/search?term=TiTO%20Agent', icon: Apple, size: '32 MB' },
      { name: 'Android APK', url: 'https://play.google.com/store/search?q=TiTO%20Agent&c=apps', icon: Smartphone, size: '26 MB' },
    ],
    features: ['Sell Tickets', 'Issue Reservations', 'Customer Management', 'Payment Processing'],
  },
  {
    id: 'hotel-system',
    name: 'Hotel Management System',
    description: 'Full hospitality management — rooms, guests, menus, revenue.',
    icon: Hotel,
    color: 'rose',
    gradient: 'from-rose-500 to-rose-600',
    audience: 'Hotel & Lodge Owners',
    platforms: [
      { name: 'App Store', url: 'https://apps.apple.com/search?term=TiTO%20Hotel', icon: Apple },
      { name: 'Google Play', url: 'https://play.google.com/store/search?q=TiTO%20Hotel&c=apps', icon: PlayCircle },
    ],
    downloads: [
      // TODO: Replace the object key below with the exact key used in R2.
      { name: 'Desktop App (Windows)', url: `${R2_DOWNLOAD_BASE_URL}/Tito%20Hotel%20Partner%20Portal%20Setup.exe`, icon: Monitor, size: '72 MB' },
    ],
    features: ['Room Management', 'Guest Profiles', 'Menu Management', 'Revenue Analytics'],
  },
];
