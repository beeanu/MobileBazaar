import React from 'react'



// Sidebar Item Component
const SidebarItem = ({icon : Icon, label ,active , onClick}) => {
  <button 
    onClick={onclick}
    className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
      active 
      ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-500' : 'text-gray-600 hover:bg-gray-50 hover: text-gray-900'
    }`}
  >
    <Icon size={20}/> 
    <span className='ml-3 font-medium'>{label}</span>
  </button>
};

//Main Sidebar Component
const Sidebar = () => {
  
  const menuItems = [
    {icon : Home , label : 'Dashboard' },
    {icon : User , label : 'Team' },
    { icon: BarChart, label: 'Analytics' },
    { icon: FileText, label: 'Projects' },
    { icon: Calendar, label: 'Calendar' },
    { icon: Bell, label: 'Notifications' },
    { icon: Settings, label: 'Settings' },
    { icon: HelpCircle, label: 'Help' },
  ];
  
  return (
    <div>Sidebar</div>
  )
}

export default Sidebar