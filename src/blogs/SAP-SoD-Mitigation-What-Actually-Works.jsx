import Image from "next/image";
import BlogArticleLayout from "../components/blog/BlogArticleLayout.jsx";
import React from "react";
import "./Internal-Blog.css";
import cta from "../blogs/blogs-images/Group.png";
import Link from "next/link";

export const metadata = {
  title: "SAP SoD Mitigation: What Actually Works",
  description:
    "A conflict report doesn't tell you whether to remove access, redesign a role, or mitigate. Here's what makes a mitigating control hold up in an audit — and when mitigation is the wrong answer.",
};

const sections = [
  { id: "why-sod-mitigating-controls-fail-in-prac", title: "Why SoD mitigating controls fail in practice" },
  { id: "what-makes-a-mitigating-control-hold-up", title: "What makes a mitigating control hold up in an audit" },
  { id: "fewer-better-controls-beat-more-controls", title: "Fewer, better controls beat more controls" },
  { id: "where-this-leaves-risk-owners", title: "Where this leaves risk owners" },
];

export default function SAPSoDMitigationWhatActuallyWorks() {
  return (
    <>
      <BlogArticleLayout sections={sections} title={metadata.title}>
          <section id="overview">
            <p>
              Finding Segregation of Duties conflicts is rarely the hardest
              part. SAP Access Control and other access governance tools can
              identify users with conflicting access, but a conflict report
              does not tell the business what the right response should be.
            </p>
            <p>
              The real decision comes afterwards. Should the access be
              removed? Should the roles or the underlying business process be
              redesigned? Or is the conflicting access genuinely required,
              making a mitigating control the most practical way to manage
              the risk?
            </p>
            <p>
              Too often, mitigation becomes the default response. A control
              is documented, an owner is assigned and a mitigating control is
              assigned to the identified access risk. The access remains
              unchanged and the organisation moves on.
            </p>
            <p>
              This is where many SoD mitigation programmes quietly stop
              working.
            </p>
          </section>

          <section id="why-sod-mitigating-controls-fail-in-prac">
            <h2>Why SoD mitigating controls fail in practice</h2>
            <p>
              A mitigating control does not remove an SoD conflict. The user
              still has the technical ability to perform both sides of a
              sensitive process. The control is intended to reduce the risk
              to an acceptable level, with the residual risk formally
              accepted by the appropriate risk owner.
            </p>
            <p>
              A mitigating control usually starts well. Someone identifies
              the conflict, defines a control, such as a monthly review, an
              independent review or dual approval, and assigns
              responsibility for it. It looks complete in the documentation.
            </p>
            <p>
              Six months later, the control may still exist in the risk
              register, but whether anyone is actually performing it is a
              different question. The review happens irregularly, the
              sign-off becomes a formality, or the person responsible changes
              roles and nobody takes over responsibility for the control. The
              conflict is still there. Only the paperwork has changed.
            </p>
            <p>
              Auditors will normally ask for evidence that the control was
              performed, that someone reviewed the results and that any
              exceptions identified were investigated. A control that cannot
              be evidenced cannot be demonstrated to be operating
              effectively.
            </p>
          </section>

          <section id="what-makes-a-mitigating-control-hold-up">
            <h2>What makes a mitigating control hold up in an audit</h2>
            <ul>
              <li>
                <strong>The control matches the access risk.</strong> A
                generic statement such as &ldquo;the manager reviews
                activity&rdquo; does not explain what is reviewed, which data
                is used or what triggers escalation. A practical control
                defines the relevant transactions, scope, frequency,
                exceptions and follow-up actions.
              </li>
              <li>
                <strong>The control monitor is sufficiently independent.</strong>{" "}
                The person performing the required monitoring activities
                should not be reviewing their own activity. The control
                monitor also needs enough business knowledge and authority to
                identify, challenge and escalate exceptions.
              </li>
              <li>
                <strong>Accountability is clear.</strong> The control should
                have a clearly assigned mitigation control owner and a named
                control monitor responsible for performing the required
                monitoring activities. This provides continuity when people
                change roles while making it clear who is responsible at any
                given time.
              </li>
              <li>
                <strong>Evidence is captured as part of the process.</strong>{" "}
                Controls that generate a report, workflow record, log or
                documented approval are more reliable than controls that
                depend on someone remembering to take screenshots and save
                them separately.
              </li>
              <li>
                <strong>Exceptions lead to action.</strong> The control
                should define what happens when an exception is identified,
                who investigates it and how corrective actions are tracked.
              </li>
              <li>
                <strong>Someone reviews the mitigating control itself.</strong>{" "}
                Mitigating controls need periodic review. The business should
                confirm that the conflicting access is still required, the
                control remains relevant and the available evidence shows
                that it is operating as designed.
              </li>
            </ul>
          </section>

          <section id="fewer-better-controls-beat-more-controls">
            <h2>Fewer, better controls beat more controls</h2>
            <p>
              It is tempting to mitigate every access risk in the same way,
              particularly under audit pressure. In practice, a shorter list
              of controls that are genuinely performed and evidenced is
              worth more than a long list that exists mainly in a
              spreadsheet.
            </p>
            <p>
              Prioritisation should be based on the actual business risk in
              the relevant context, not only on the severity assigned to a
              rule in the SoD rule set. Relevant factors include what the
              user can actually do, the organisational scope of the access,
              transaction values and volumes, whether the access has been
              used, and what other controls are already in place.
            </p>
            <p>
              It also helps to separate SoD conflicts that genuinely require
              a mitigating control from conflicts that should not exist in
              the first place. Some conflicts result from roles that are too
              broad, access retained from a previous position or temporary
              project roles that were never removed. Fixing the access or
              refining the role removes the conflict, eliminating the need
              for a mitigating control.
            </p>
          </section>

          <section id="where-this-leaves-risk-owners">
            <h2>Where this leaves risk owners</h2>
            <p>
              Mitigation should be the exception, not the default response to
              every access risk identified during risk analysis. Before
              assigning a mitigating control, the business should ask
              whether the access can be removed, restricted or addressed
              through role redesign.
            </p>
            <p>
              When conflicting access is genuinely required, the mitigating
              control must address the specific access risk. It should have
              a clearly assigned mitigation control owner, a sufficiently
              independent control monitor, defined escalation procedures and
              reliable evidence.
            </p>
            <p>
              The residual risk should be formally accepted by the
              appropriate risk owner, with the business process owner
              involved where required by the organisation&rsquo;s governance
              model.
            </p>
          </section>
        </BlogArticleLayout>

      <section className="blog-container">
        <div className="blog-contact-us-section">
          <div className="blog-left-image only-windows">
            <Image src={cta} alt="Contact s4access" />
          </div>
          <div className="blog-right-content">
            <div className="blog-right-text">
              <p className="text-white" style={{ fontWeight: 600 }}>
                Not every SoD conflict needs a mitigating control.
              </p>
            </div>
            <div className="blog-right-button">
              <Link href="/contact" className="button-green">
                <span>Get Started</span>
                <span>
                  <i className="bi bi-arrow-up"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
