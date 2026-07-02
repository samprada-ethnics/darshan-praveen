import React from "react";
import {
  Video,
  Sparkles,
  Palette,
  Compass,
  Layers,
  Image,
  FileText,
  Monitor,
  Search,
  Megaphone,
  TrendingUp,
  Share2,
  Tv,
  Cpu,
  MessageSquare,
  Phone,
  Mail,
  Instagram,
  Linkedin,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  ExternalLink,
  Lock,
  User,
  Plus,
  Check,
  Loader2,
  Download,
  UserCheck,
  MapPin,
  Clock,
  Settings,
  Award,
  Sliders,
  Calendar,
  DollarSign,
  CheckCircle,
  Briefcase
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<any>> = {
  Video,
  Sparkles,
  Palette,
  Compass,
  Layers,
  Image,
  FileText,
  Monitor,
  Search,
  Megaphone,
  TrendingUp,
  Share2,
  Tv,
  Cpu,
  MessageSquare,
  Phone,
  Mail,
  Instagram,
  Linkedin,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  ExternalLink,
  Lock,
  User,
  Plus,
  Check,
  Loader2,
  Download,
  UserCheck,
  MapPin,
  Clock,
  Settings,
  Award,
  Sliders,
  Calendar,
  DollarSign,
  CheckCircle,
  Briefcase
};

interface LucideIconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = "", size = 20, ...props }: LucideIconProps) {
  // Try to find the icon, default to HelpCircle or Sparkles if not found
  const IconComponent = iconMap[name] || Sparkles;
  return <IconComponent className={className} size={size} {...props} />;
}
