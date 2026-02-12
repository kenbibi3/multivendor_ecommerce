import { cn } from "@/lib/utils";
import { FC } from "react";

interface Spec {
  name: string;
  value: string;
}

interface Props {
  specs: {
    product: Spec[];
    variant: Spec[];
  };
}

const ProductSpecs: FC<Props> = ({ specs }) => {
  const { product, variant } = specs;

  return (
    <section className="mt-10 space-y-8">
      <h2 className="text-2xl font-bold tracking-tight text-main-primary">
        Technical Specifications
      </h2>

      <TechSpecCard title="Product Specs" data={product} />
      <TechSpecCard title="Variant Specs" data={variant} />
    </section>
  );
};

export default ProductSpecs;

/* -------------------------------- */

const TechSpecCard = ({
  title,
  data,
}: {
  title: string;
  data: Spec[];
}) => {
  return (
    <div className="rounded-2xl border border-border bg-white/70 backdrop-blur-md shadow-sm">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="font-semibold text-lg text-main-primary">
          {title}
        </h3>
      </div>

      <ul className="divide-y">
        {data.map((spec, i) => (
          <li
            key={i}
            className="group grid grid-cols-2 gap-4 px-6 py-4 text-sm transition-all
              hover:bg-muted/40"
          >
            <span className="text-muted-foreground font-medium">
              {spec.name}
            </span>

            <span className="text-foreground font-semibold text-right">
              {spec.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
