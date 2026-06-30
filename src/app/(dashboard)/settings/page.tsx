"use client";

import { PageWrapper } from "@/components/shared/PageWrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RestaurantProfileForm } from "@/components/settings/RestaurantProfileForm";
import { TaxSettings } from "@/components/settings/TaxSettings";
import { TableManagement } from "@/components/settings/TableManagement";
import { NotificationSettings } from "@/components/settings/NotificationSettings";

export default function SettingsPage() {
  return (
    <PageWrapper>
      <div className="space-y-6 pb-12 max-w-5xl">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your restaurant preferences and system configurations.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[600px]">
          <Tabs defaultValue="profile" className="flex flex-col md:flex-row min-h-[600px] w-full">
            <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-100 bg-gray-50/30 p-4 shrink-0">
              <TabsList className="flex md:flex-col h-auto !h-auto w-full bg-transparent p-0 space-y-0 space-x-2 md:space-x-0 md:space-y-1 justify-start overflow-x-auto md:overflow-visible">
                <TabsTrigger 
                  value="profile" 
                  className="justify-start px-4 py-2.5 !h-auto rounded-xl text-left w-full data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary"
                >
                  Restaurant Profile
                </TabsTrigger>
                <TabsTrigger 
                  value="tax" 
                  className="justify-start px-4 py-2.5 !h-auto rounded-xl text-left w-full data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary"
                >
                  Tax & Pricing
                </TabsTrigger>
                <TabsTrigger 
                  value="tables" 
                  className="justify-start px-4 py-2.5 !h-auto rounded-xl text-left w-full data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary"
                >
                  Table Management
                </TabsTrigger>
                <TabsTrigger 
                  value="notifications" 
                  className="justify-start px-4 py-2.5 !h-auto rounded-xl text-left w-full data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary"
                >
                  Notifications
                </TabsTrigger>
              </TabsList>
            </div>
            
            <div className="flex-1 p-6 md:p-8 overflow-y-auto">
              <TabsContent value="profile" className="m-0 focus-visible:outline-none">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-foreground">Restaurant Profile</h2>
                  <p className="text-sm text-muted-foreground">Update your business details and branding.</p>
                </div>
                <RestaurantProfileForm />
              </TabsContent>
              
              <TabsContent value="tax" className="m-0 focus-visible:outline-none">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-foreground">Tax & Pricing</h2>
                  <p className="text-sm text-muted-foreground">Configure global tax rates, service charges, and discounts.</p>
                </div>
                <TaxSettings />
              </TabsContent>
              
              <TabsContent value="tables" className="m-0 focus-visible:outline-none">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-foreground">Table Management</h2>
                  <p className="text-sm text-muted-foreground">Add, remove, and reorder tables for the POS layout.</p>
                </div>
                <TableManagement />
              </TabsContent>
              
              <TabsContent value="notifications" className="m-0 focus-visible:outline-none">
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-foreground">Notification Preferences</h2>
                  <p className="text-sm text-muted-foreground">Control how and when you receive system alerts.</p>
                </div>
                <NotificationSettings />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </PageWrapper>
  );
}
