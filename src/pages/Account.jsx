import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RiShoppingBagLine, RiMapPin2Line, RiSettings3Line, RiLogoutBoxRLine } from '@remixicon/react';

const Account = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#f5f0e6] pt-28 md:pt-36 pb-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Header */}
        <div className="mb-10 text-center md:text-left border-b border-[#8b8070]/20 pb-6">
          <p className="text-[#8b8070] text-xs uppercase tracking-[0.3em] font-sans mb-2">Welcome Back</p>
          <h1 className="font-serif text-4xl font-light text-[#0b2b2f] tracking-wide">Blnk Member</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-16 items-start">

          {/* Sidebar Menu */}
          <div className="w-full md:w-64 flex-shrink-0 bg-[#faf8f5] border border-[#8b8070]/15 p-6">
            <ul className="space-y-2 text-sm font-sans uppercase tracking-widest">
              <li>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${activeTab === 'orders' ? 'bg-[#0b2b2f] text-white' : 'text-[#8b8070] hover:text-[#0b2b2f] hover:bg-[#8b8070]/5'
                    }`}
                >
                  <RiShoppingBagLine className="w-4 h-4" /> Order History
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('addresses')}
                  className={`w-full flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${activeTab === 'addresses' ? 'bg-[#0b2b2f] text-white' : 'text-[#8b8070] hover:text-[#0b2b2f] hover:bg-[#8b8070]/5'
                    }`}
                >
                  <RiMapPin2Line className="w-4 h-4" /> Addresses
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${activeTab === 'settings' ? 'bg-[#0b2b2f] text-white' : 'text-[#8b8070] hover:text-[#0b2b2f] hover:bg-[#8b8070]/5'
                    }`}
                >
                  <RiSettings3Line className="w-4 h-4" /> Account Settings
                </button>
              </li>
              <li className="pt-6 mt-6 border-t border-[#8b8070]/15">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-[#8b8070] hover:text-red-500 hover:bg-[#8b8070]/5 cursor-pointer transition-colors"
                >
                  <RiLogoutBoxRLine className="w-4 h-4" /> Sign Out
                </button>
              </li>
            </ul>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 w-full min-h-[400px]">
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h3 className="font-serif text-2xl tracking-wide text-[#0b2b2f] mb-6">Recent Orders</h3>

                {/* Dummy Order Card */}
                <div className="bg-[#faf8f5] border border-[#8b8070]/15 p-6 space-y-4">
                  <div className="flex justify-between items-center border-b border-[#8b8070]/15 pb-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest font-sans text-[#8b8070]">Order #MA-10924</p>
                      <p className="text-sm font-sans font-medium text-[#0b2b2f] mt-1">Placed on October 12, 2026</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-widest font-sans text-[#14b8a6] font-semibold">Delivered</p>
                      <p className="text-sm font-sans font-medium text-[#0b2b2f] mt-1">₹22,800.00</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-center pt-2">
                    <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=200&auto=format&fit=crop" alt="Oud Supreme" className="w-16 h-20 object-cover border border-[#8b8070]/20" />
                    <div>
                      <p className="font-serif text-[#0b2b2f]">Oud Supreme Extrait</p>
                      <p className="text-[10px] font-sans text-[#8b8070] uppercase tracking-widest mt-1">100ml • Qty: 1</p>
                    </div>
                  </div>
                  <div className="pt-4 text-right">
                    <button className="text-xs uppercase tracking-widest font-sans text-[#0b2b2f] hover:text-[#14b8a6] border-b border-[#0b2b2f] hover:border-[#14b8a6] pb-0.5 transition-colors cursor-pointer">
                      View Invoice
                    </button>
                  </div>
                </div>

              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-serif text-2xl tracking-wide text-[#0b2b2f]">Saved Addresses</h3>
                  <button className="text-xs uppercase tracking-widest font-sans text-[#0b2b2f] hover:text-[#14b8a6] transition-colors cursor-pointer border border-[#0b2b2f] hover:border-[#14b8a6] px-4 py-2">
                    Add New
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-[#faf8f5] border border-[#0b2b2f] p-6 relative">
                    <span className="absolute top-0 right-0 bg-[#0b2b2f] text-white text-[9px] uppercase tracking-widest px-2 py-1">Default</span>
                    <p className="font-sans font-semibold text-[#0b2b2f] text-sm mb-2">Prateek Sharma </p>
                    <p className="font-sans text-sm text-[#8b8070] leading-relaxed">
                      12, Linking Road<br />
                      Bandra West<br />
                      Mumbai, Maharashtra 400050<br />
                      India
                    </p>
                    <div className="flex gap-4 mt-6">
                      <button className="text-xs font-sans text-[#8b8070] hover:text-[#0b2b2f] uppercase tracking-widest cursor-pointer">Edit</button>
                      <button className="text-xs font-sans text-[#8b8070] hover:text-red-500 uppercase tracking-widest cursor-pointer">Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6 max-w-lg">
                <h3 className="font-serif text-2xl tracking-wide text-[#0b2b2f] mb-6">Account Settings</h3>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-sans text-[#8b8070] font-medium block">Full Name</label>
                    <input type="text" defaultValue="Prateek Sharma" className="w-full bg-[#faf8f5] border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-sans text-[#8b8070] font-medium block">Email Address</label>
                    <input type="email" defaultValue="prateeksharma@gmail.com" className="w-full bg-[#faf8f5] border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  </div>
                  <div className="space-y-2 pt-4 border-t border-[#8b8070]/15">
                    <label className="text-[10px] uppercase tracking-widest font-sans text-[#8b8070] font-medium block">New Password</label>
                    <input type="password" placeholder="Leave blank to keep current" className="w-full bg-[#faf8f5] border border-[#8b8070]/30 px-4 py-3 text-sm font-sans focus:outline-none focus:border-[#14b8a6]" />
                  </div>

                  <button className="mt-6 px-8 py-4 bg-[#0b2b2f] text-white hover:bg-[#14b8a6] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 cursor-pointer">
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Account;
