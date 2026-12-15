import { Link } from "react-router-dom";
const About = () => (
  <main className="min-h-screen bg-[#0a0f1e] text-white px-6 py-24">
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-4xl md:text-5xl font-black">About Nawaz Builds</h1>
      <p className="text-white/70 text-lg">Nawaz Builds is a Shopify design and development studio founded by Nawaz Ahmad. We design, build, migrate and maintain Shopify stores for brands that want a store which loads fast and converts.</p>
      <p className="text-white/70">Our work covers full store design, custom Liquid development, theme customization, migration from Magento, WooCommerce, BigCommerce and Wix, speed optimization and monthly maintenance. SEO is handled by our sister studio <a href="https://www.rankvelt.com/shopify-seo-services" className="text-[#f9a825]">RankVelt</a>.</p>
      <p className="text-white/70">Pricing is published: full store design is $299 one time and maintenance is $99 per month. See the <Link to="/pricing" className="text-[#f9a825]">pricing page</Link> or <Link to="/strategy-call" className="text-[#f9a825]">book a strategy call</Link>.</p>
    </div>
  </main>
);
export default About;
