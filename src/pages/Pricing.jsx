import { Fragment } from "react";
import { Check, Minus } from "lucide-react";
import Layout from "../components/Layout.jsx";
import PricingCard from "../components/PricingCard.jsx";
import useRequireAuth from "../hooks/useRequireAuth.js";
import { pricingPlans } from "../data/pricing.js";
import { pricingFeatureGroups } from "../data/pricingFeatures.js";
import "./Pricing.css";

function Cell({ value }) {
  if (value === true) return <Check size={16} className="fgai-pt-yes" />;
  if (value === false) return <Minus size={16} className="fgai-pt-no" />;
  return <span className="fgai-pt-text">{value}</span>;
}

export default function Pricing() {
  const requireAuth = useRequireAuth();
  const handleSelect = () => requireAuth(() => alert("Redirecting to checkout..."));

  return (
    <Layout>
      <section className="fgai-section">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Pricing</span>
            <h2 className="fgai-h2">Simple plans, built to fit your prep</h2>
            <p className="fgai-h2-sub">
              Start free, upgrade whenever you're ready for the full AI Teacher
              experience.
            </p>
          </div>

          <div className="fgai-grid fgai-grid-3 fgai-pricing-grid">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} onSelect={handleSelect} />
            ))}
          </div>
        </div>
      </section>

      <section className="fgai-section fgai-section--alt">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Compare Plans</span>
            <h2 className="fgai-h2">Every feature, side by side</h2>
          </div>

          <div className="fgai-pt-wrap">
            <table className="fgai-pt">
              <thead>
                <tr>
                  <th className="fgai-pt-label-col">Feature</th>
                  <th>Free</th>
                  <th className="fgai-pt-featured-col">Pro</th>
                  <th>Premium</th>
                </tr>
              </thead>
              <tbody>
                {pricingFeatureGroups.map((group) => (
                  <Fragment key={group.category}>
                    <tr className="fgai-pt-group">
                      <td colSpan={4}>{group.category}</td>
                    </tr>
                    {group.rows.map((row) => (
                      <tr key={row.label}>
                        <td className="fgai-pt-label-col">{row.label}</td>
                        <td>
                          <Cell value={row.free} />
                        </td>
                        <td className="fgai-pt-featured-col">
                          <Cell value={row.pro} />
                        </td>
                        <td>
                          <Cell value={row.premium} />
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </Layout>
  );
}
