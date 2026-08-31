import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { PipelinePage } from "@/features/pipeline/PipelinePage";
import { DealsPage } from "@/features/deals/DealsPage";
import { LeadsPage } from "@/features/leads/LeadsPage";
import { ContactsPage } from "@/features/contacts/ContactsPage";
import { AccountsPage } from "@/features/accounts/AccountsPage";
import { ActivitiesPage } from "@/features/activities/ActivitiesPage";
import { ForecastsPage } from "@/features/forecasts/ForecastsPage";
import { ReportsPage } from "@/features/reports/ReportsPage";
import { SettingsPage } from "@/features/settings/SettingsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="pipeline" element={<PipelinePage />} />
        <Route path="deals" element={<DealsPage />} />
        <Route path="leads" element={<LeadsPage />} />
        <Route path="contacts" element={<ContactsPage />} />
        <Route path="accounts" element={<AccountsPage />} />
        <Route path="activities" element={<ActivitiesPage />} />
        <Route path="forecasts" element={<ForecastsPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
