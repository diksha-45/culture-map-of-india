import React from "react";

export const Sidebar = ({ children, className }) => (
  <aside className={className}>{children}</aside>
);

export const SidebarContent = ({ children, className }) => (
  <div className={className}>{children}</div>
);

export const SidebarGroup = ({ children, className }) => (
  <div className={className}>{children}</div>
);

export const SidebarGroupContent = ({ children, className }) => (
  <div className={className}>{children}</div>
);

export const SidebarGroupLabel = ({ children, className }) => (
  <h3 className={className}>{children}</h3>
);

export const SidebarMenu = ({ children, className }) => (
  <ul className={className}>{children}</ul>
);

export const SidebarMenuButton = ({ children, className, asChild }) => {
  if (asChild) {
    return <>{children}</>;
  }
  return <button className={className}>{children}</button>;
};

export const SidebarMenuItem = ({ children, className }) => (
  <li className={className}>{children}</li>
);

export const SidebarHeader = ({ children, className }) => (
  <div className={className}>{children}</div>
);

export const SidebarFooter = ({ children, className }) => (
  <div className={className}>{children}</div>
);

export const SidebarProvider = ({ children }) => <>{children}</>;

export const SidebarTrigger = ({ className, onClick }) => (
  <button className={className} onClick={onClick}>☰</button>
);
