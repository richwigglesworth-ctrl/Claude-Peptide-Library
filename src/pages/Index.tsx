import { Layout } from "@/components/Layout";

const Index = () => {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-3xl font-semibold text-foreground mb-4">Calculator</h1>
        <p className="text-muted-foreground text-center">
          Peptide dosage calculator coming soon.
        </p>
      </div>
    </Layout>
  );
};

export default Index;
