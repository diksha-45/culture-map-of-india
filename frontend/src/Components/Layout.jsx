import React, { useState } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { createPageUrl } from "../utils/pageUtils";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

// Simple icon components
const Map = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>;
const Search = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const Compass = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const Home = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const BookOpen = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const Contact = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;

const navigationItems = [
  {
    title: "Culture Map",
    url: createPageUrl("Home"),
    icon: Home,
  },
  {
    title: "Explore Regions",
    url: createPageUrl("Regions"),
    icon: Map,
  },
  {
    title: "Cultural Categories",
    url: createPageUrl("Categories"),
    icon: BookOpen,
  },
  {
    title: "Discover",
    url: createPageUrl("Discover"),
    icon: Search,
  },
  {
    title: "Contact",
    url: createPageUrl("Contact"),
    icon: Contact,
  },
];

export default function Layout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div style={{
      '--primary-saffron': '#FF6B35',
      '--primary-blue': '#005F8C', 
      '--primary-green': '#2D5A27',
      '--accent-gold': '#DAA520',
      '--warm-cream': '#FEF9E7',
      '--deep-burgundy': '#8B0000'
    }}>
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-gradient-to-br from-amber-50 via-white to-orange-50">
          {sidebarOpen && (
            <div 
              className="fixed inset-0 bg-black/30 z-30 md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}
          <Sidebar className={`border-r border-orange-200/50 bg-white/95 backdrop-blur-sm transition-all duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed md:fixed h-screen z-40 w-64 shadow-lg flex flex-col`}>
            <SidebarHeader className="border-b border-orange-100 p-6 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#FF6B35] to-[#DAA520] rounded-xl flex items-center justify-center shadow-lg animate-pulse">
                    <Compass />
                  </div>
                  <div>
                    <h2 className="font-bold text-lg text-gray-900">Culture Map</h2>
                    <p className="text-xs text-[#FF6B35] font-medium">Incredible India</p>
                  </div>
                </div>
                <button 
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSidebarOpen(prev => !prev);
                  }}
                  className="p-2 hover:bg-orange-100 rounded-lg transition-colors duration-200 text-gray-600 hover:text-[#FF6B35] cursor-pointer"
                  title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
                >
                  {sidebarOpen ? '←' : '→'}
                </button>
              </div>
            </SidebarHeader>
            
            <SidebarContent className="p-3 flex-1 overflow-y-auto">
              <SidebarGroup>
                <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-3">
                  Navigate
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {navigationItems.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton 
                          asChild 
                          className={`hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50 hover:text-[#FF6B35] hover:shadow-md hover:scale-[1.02] transition-all duration-300 rounded-xl mb-2 ${
                            location.pathname === item.url ? 'bg-gradient-to-r from-[#FF6B35]/10 to-[#DAA520]/10 text-[#FF6B35] border-l-4 border-[#FF6B35] shadow-sm' : ''
                          }`}
                        >
                          <Link 
                            to={item.url} 
                            className="flex items-center gap-3 px-4 py-3"
                            onClick={() => {
                              // Close sidebar on mobile when link is clicked
                              if (window.innerWidth < 768) {
                                setSidebarOpen(false);
                              }
                            }}
                          >
                            <item.icon />
                            <span className="font-medium">{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
              <SidebarGroup className="mt-6">
                <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-3">
                  Quick Facts
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <div className="px-4 py-3 space-y-3">
                    <div className="bg-gradient-to-r from-[#FF6B35]/10 to-[#DAA520]/10 rounded-lg p-3 hover:shadow-md transition-shadow duration-200">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">States & UTs</span>
                        <span className="font-bold text-[#FF6B35]">36</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-[#FF6B35]/10 to-[#DAA520]/10 rounded-lg p-3 hover:shadow-md transition-shadow duration-200">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Languages</span>
                        <span className="font-bold text-[#FF6B35]">700+</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-[#DAA520]/10 to-[#FF6B35]/10 rounded-lg p-3 hover:shadow-md transition-shadow duration-200">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Art Forms</span>
                        <span className="font-bold text-[#FF6B35]">200+</span>
                      </div>
                    </div>
                  </div>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="border-t border-orange-100 p-4 flex-shrink-0">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B35] to-[#DAA520] rounded-full mx-auto mb-2 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">🇮🇳</span>
                </div>
                <p className="text-xs text-gray-500">Celebrating Unity</p>
                <p className="text-xs text-gray-500">in Diversity</p>
              </div>
            </SidebarFooter>
          </Sidebar>

          <main className={`flex-1 flex flex-col transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-0'}`}>
            <header className="bg-white/80 backdrop-blur-sm border-b border-orange-200/50 px-6 py-4 flex-shrink-0">
              <div className="flex items-center gap-4">
                <button 
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSidebarOpen(prev => !prev);
                  }}
                  className="hover:bg-orange-100 p-2 rounded-xl transition-all duration-200 text-gray-600 hover:text-[#FF6B35] hover:scale-110 cursor-pointer"
                >
                  {sidebarOpen ? '←' : '→'}
                </button>
                <h1 className="text-xl font-bold bg-gradient-to-r from-[#FF6B35] to-[#DAA520] bg-clip-text text-transparent">
                  Culture Map of India
                </h1>
              </div>
            </header>
            <div className="flex-1 overflow-auto p-6">
              <Outlet />
            </div>
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}

