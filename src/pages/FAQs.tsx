import { Layout } from "@/components/Layout";

const FAQs = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-3xl font-semibold text-foreground mb-4">FAQs</h1>
        <p className="text-muted-foreground text-center">
          Frequently asked questions coming soon.
        </p>
      </div>
    </Layout>
  );
};

export default FAQs;
