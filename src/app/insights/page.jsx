import '../../css/Insights.css';
import InsightsBlogGrid from '../../components/InsightsBlogGrid.jsx';

export const metadata = {
  alternates: {
    canonical: "/insights",
  },
  title: "SAP Access Management Insights & Resources",
  description: "Explore s4access’s insights on SAP access governance, compliance trends,\nsecurity best practices and expert resources to empower your enterprise strategy.",
};


function Insights() {
  return (
    <div>
      

      <section className="insights-hero-section">
        <h1 className="big-heading-text-black" style={{ marginBottom: "40px" }}>
          Blogs
        </h1>

        <InsightsBlogGrid />
      </section>

          </div>
  );
}

export default Insights;
