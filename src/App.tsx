import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SeoManager from "./components/SeoManager";

// Pages
import Home from "./pages/Home";

const StrategyCallForm = lazy(() => import("./pages/StrategyCall"));
const ThankYouDone = lazy(() => import("./components/ThankYouDone"));

const NotFound = lazy(() => import("./pages/NotFound"));
const Pricing = lazy(() => import("./pages/Pricing"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const ShopifyUsa = lazy(() => import("./pages/ShopifyUsa"));
const ShopifyUk = lazy(() => import("./pages/ShopifyUk"));
const ShopifyAustralia = lazy(() => import("./pages/ShopifyAustralia"));
const ShopifyCanada = lazy(() => import("./pages/ShopifyCanada"));
const BlogPage = lazy(() => import("./pages/BlogPage"));

const BlogPostDetail = lazy(() => import("./pages/BlogPostDetail"));
const ToolsPage = lazy(() => import("./pages/Tools"));

const AuditPopup = lazy(() => import("./components/AuditPopup"));
const WhatsAppButton = lazy(() => import("./components/WhatsAppButton"));

const CaseStudyDetail = lazy(() => import("./pages/CaseStudyDetail"));

const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy"));

const ShopifyLiquidService = lazy(() => import("./pages/services/ShopifyLiquidService"));

const MobileFirstUxService = lazy(() => import("./pages/services/mobile-first-ux"));
const VisualStorytellingService = lazy(() => import("./pages/services/visual-storytelling"));
const AppApiSyncService = lazy(() => import("./pages/services/app-api-sync"));
const CheckoutFlowService = lazy(() => import("./pages/services/checkout-flow"));
const ShopifyMaintenanceServices = lazy(() => import("./pages/services/shopify-maintenance-services"));
const ShopifyStoreAudit = lazy(() => import("./pages/services/shopify-store-audit"));
const ShopifyMigrationServices = lazy(() => import("./pages/services/shopify-migration-services"));
const ShopifyThemeCustomizationServices = lazy(() => import("./pages/services/shopify-theme-customization-services"));
const ShopifyConsultingServices = lazy(() => import("./pages/services/shopify-consulting-services"));
const ShopifySpeedOptimizationServices = lazy(() => import("./pages/services/shopify-speed-optimization-services"));
const ShopifyStoreManagementServices = lazy(() => import("./pages/services/shopify-store-management-services"));
const ShopifyDevelopmentServices = lazy(() => import("./pages/services/shopify-development-services"));
const HireShopifyDeveloper = lazy(() => import("./pages/services/hire-shopify-developer"));
const ShopifyAppDevelopmentServices = lazy(() => import("./pages/services/shopify-app-development-services"));
const ShopifyPlusDevelopmentServices = lazy(() => import("./pages/services/shopify-plus-development-services"));
const ShopifyDevelopmentServicesDubai = lazy(() => import("./pages/services/shopify-development-services-dubai"));
const BeautyShopifyAgencyDubai = lazy(() => import("./pages/services/beauty-shopify-agency-dubai"));
const FashionShopifyAgencyDubai = lazy(() => import("./pages/services/fashion-shopify-agency-dubai"));
const BeautyShopifyAgencyUae = lazy(() => import("./pages/services/beauty-shopify-agency-uae"));
const FashionShopifyAgencyUae = lazy(() => import("./pages/services/fashion-shopify-agency-uae"));
const MagentoToShopifyMigration = lazy(() => import("./pages/services/magento-to-shopify-migration"));
const WooCommerceToShopifyMigration = lazy(() => import("./pages/services/woocommerce-to-shopify-migration"));
const BigCommerceToShopifyMigration = lazy(() => import("./pages/services/bigcommerce-to-shopify-migration"));
const WixSquarespaceToShopifyMigration = lazy(() => import("./pages/services/wix-squarespace-to-shopify-migration"));
const ShopifyDevelopmentPartnerForAgencies = lazy(() => import("./pages/services/shopify-development-partner-for-agencies"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SeoManager />
        <ScrollToTop />
        <Header />
        <Suspense fallback={null}>
        <Routes>
          {/* Homepage */}
          <Route path="/" element={<Home />} />
          <Route path="/funnel/step1" element={<Home />} />

          {/* Strategy Call Form */}
          <Route path="/strategy-call" element={<StrategyCallForm />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services/shopify-development-services-usa" element={<ShopifyUsa />} />
          <Route path="/services/shopify-development-services-uk" element={<ShopifyUk />} />
          <Route path="/services/shopify-development-services-australia" element={<ShopifyAustralia />} />
          <Route path="/services/shopify-development-services-canada" element={<ShopifyCanada />} />

          {/* Conversion thank you page */}
          <Route path="/thank-you" element={<ThankYouDone />} />

          {/* Blog */}
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogPostDetail />} />

          {/* Tools */}
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/tools/:toolName" element={<ToolsPage />} />

          {/* Case Studies */}
          <Route path="/case-studies" element={<CaseStudyDetail />} />
          <Route path="/case-studies/:projectId" element={<CaseStudyDetail />} />

          {/* Legal */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />

          {/* Services */}
          <Route path="/services/custom-liquid-development" element={<ShopifyLiquidService />} />
          <Route path="/services/mobile-first-ux" element={<MobileFirstUxService />} />
          <Route path="/services/visual-storytelling" element={<VisualStorytellingService />} />
          <Route path="/services/app-api-sync" element={<AppApiSyncService />} />
          <Route path="/services/checkout-flow" element={<CheckoutFlowService />} />
          <Route path="/services/shopify-maintenance-services" element={<ShopifyMaintenanceServices />} />
          <Route path="/services/shopify-store-audit" element={<ShopifyStoreAudit />} />
          <Route path="/services/shopify-migration-services" element={<ShopifyMigrationServices />} />
          <Route path="/services/shopify-theme-customization-services" element={<ShopifyThemeCustomizationServices />} />
          <Route path="/services/shopify-consulting-services" element={<ShopifyConsultingServices />} />
          <Route path="/services/shopify-speed-optimization-services" element={<ShopifySpeedOptimizationServices />} />
          <Route path="/services/shopify-store-management-services" element={<ShopifyStoreManagementServices />} />
          <Route path="/services/shopify-development-services" element={<ShopifyDevelopmentServices />} />
          <Route path="/services/hire-shopify-developer" element={<HireShopifyDeveloper />} />
          <Route path="/services/shopify-app-development-services" element={<ShopifyAppDevelopmentServices />} />
          <Route path="/services/shopify-plus-development-services" element={<ShopifyPlusDevelopmentServices />} />
          <Route path="/services/shopify-development-services-dubai" element={<ShopifyDevelopmentServicesDubai />} />
          <Route path="/services/beauty-shopify-agency-dubai" element={<BeautyShopifyAgencyDubai />} />
          <Route path="/services/fashion-shopify-agency-dubai" element={<FashionShopifyAgencyDubai />} />
          <Route path="/services/beauty-shopify-agency-uae" element={<BeautyShopifyAgencyUae />} />
          <Route path="/services/fashion-shopify-agency-uae" element={<FashionShopifyAgencyUae />} />
          <Route path="/services/magento-to-shopify-migration" element={<MagentoToShopifyMigration />} />
          <Route path="/services/woocommerce-to-shopify-migration" element={<WooCommerceToShopifyMigration />} />
          <Route path="/services/bigcommerce-to-shopify-migration" element={<BigCommerceToShopifyMigration />} />
          <Route path="/services/wix-squarespace-to-shopify-migration" element={<WixSquarespaceToShopifyMigration />} />
          <Route path="/services/shopify-development-partner-for-agencies" element={<ShopifyDevelopmentPartnerForAgencies />} />

          {/* 404 - Always keep this at the very bottom */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        <Footer />

        <AuditPopup />
        <WhatsAppButton />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
