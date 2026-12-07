import React from "react";
import NavLinks from "./Navlinks";
import MenuList from "../Reusable-components/MenuList";

const BCADeptActivities = () => {
  const Casa = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/guest-lecture-orangeIT/7.png" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/guest-lecture-orangeIT/8.png" },
  ];

  const Techno = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/guest-lecture-orangeIT/5.png" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/guest-lecture-orangeIT/6.png" },
  ];

  const guestlectureorangeit = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/guest-lecture-orangeIT/image1.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/guest-lecture-orangeIT/image2.jpeg" },
  ];

  const OrangeITech = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/25.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/26.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/27.jpg" },
  ];

  const PanhalaTourImages = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/28.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/30.jpg" },
  ];

  const BalodyanOrphanageImages = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/31.jpg" },
  ];

  const FireFlinkPvt = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/1.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/3.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/2.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/4.jpg" },
  ];

  const Yantra = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/5.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/6.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/7.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/8.jpg" },
  ];

  const QSpiders = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/9.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/10.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/11.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/12.jpg" },
  ];

  const Virtual = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/13.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/14.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/15.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/16.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/17.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/18.jpg" },
  ];

  const Mysore = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/19.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/20.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/21.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/22.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/23.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/Industrial Visits/24.jpg" },
  ];

  const guestlecturesandipsutar = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/guest-lecture-sandip-sutar/image1.jpeg" },
  ];

  const expertsessioncybersicurity = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/expert-session-abhishek-hawale/image1.jpeg" },
  ];

  const convocation = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/convocation-ceremony/1.JPG" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/convocation-ceremony/2.JPG" },
  ];

  const codeCrackers = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/code-cracker/1.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/code-cracker/2.png" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/code-cracker/3.jpg" },
  ];

  const artofliving = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/art-of-writing/activity-image1.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/art-of-writing/image2.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/art-of-writing/image3.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/art-of-writing/image4.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/art-of-writing/image5.jpeg" },
  ];

  const harnessing = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/harnessing/image1.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/harnessing/image2.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/harnessing/image3.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/harnessing/image4.jpeg" },
  ];

  const inductionprogram = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/induction-program/image1.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/induction-program/image2.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/induction-program/image3.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/induction-program/image4.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/induction-program/image5.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/induction-program/image7.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/induction-program/image8.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/induction-program/image9.jpg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/induction-program/image6.jpg" },
  ];

  const kickstart = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/kick-start-springboot/1.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/kick-start-springboot/2.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/kick-start-springboot/3.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/kick-start-springboot/4.jpeg" },
  ];

  const nationallevel = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/national-level-hackathon/image1.JPG" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/national-level-hackathon/image2.JPG" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/national-level-hackathon/image3.JPG" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/national-level-hackathon/image4.JPG" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/national-level-hackathon/image5.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/national-level-hackathon/image6.jpeg" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/national-level-hackathon/image7.png" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/national-level-hackathon/image8.jpg" },
  ];

  const parentmeet = [
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/parent-meet/1.png" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/parent-meet/2.png" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/parent-meet/3.png" },
    { imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/activities/parent-meet/4.png" },
  ];

  return (
    <>
      <section className="pt-100 pb-100">
        <div className="container-fluid">

          <div className="tl-4-innovs-heading">
            <h2 className="tl-9-section-title mb-50">Activities</h2>
          </div>

          <div className="row">
            <MenuList
              dept="Bachelor of Computer Applications"
              subMenu={NavLinks}
            />

            <div
              data-spy="scroll"
              className="scrollspy-example z-depth-1 mt-4 p-3 mb-4 col-lg-9 col-md-6 col-sm-12 dept-content"
              data-target="#menu-navbar"
              data-offset="0"
            >

              {/* CASA */}
              <div className="tl-11-section-heading">
                <h2 className="tl-11-section-title">
                  Inauguration Ceremony of Department Student Association
                  (CASA) and TechBridge Community
                </h2>
              </div>

              <div className="row tl-7-classes-row">
                {Casa.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* TECHNO BLAST */}
              <div className="tl-11-section-heading">
                <h2 className="tl-11-section-title">
                  TECHNO BLAST 2.0 Date: 28th September 2026
                </h2>
              </div>

              <div className="row tl-7-classes-row">
                {Techno.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CONVOCATION */}
              <div className="tl-11-section-heading">
                <h2 className="tl-11-section-title">
                  Departmental Convocation Ceremony
                </h2>
              </div>

              <div className="row tl-7-classes-row">
                {convocation.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* INDUSTRIAL VISITS */}
              <div className="tl-11-section-heading">
                <h2 className="tl-11-section-title">Industrial Visits</h2>
              </div>

              {/* BALODYAN ORPHANAGE */}
              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  Balodyan Orphanage, Abdul Lat Ichalkaranji, Maharashtra
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Organized By: Department of Computer Applications<br />
                      • Date: 31st January 2026<br />
                      • Objective: To inculcate social responsibility among
                      students and support underprivileged children through
                      community service.<br />
                      • Activity Details: Visit conducted with 4 faculty members
                      and 25 students. Donated essential items like jowar, dal,
                      wheat, rice, atta, pencils, pens, biscuits, and snacks
                      benefiting around 100 children.<br />
                      • Faculty Guidance: Conducted under the guidance of
                      Dr. Chetan S. Arage along with Mrs. Usha Bubane,
                      Ms. Swati Patil, Mr. Shailesh Sokashe, and
                      Ms. Ishwari Bhosale.<br />
                      • Student Interaction: Students engaged with children,
                      shared experiences, and motivated them through friendly
                      interaction.<br />
                      • Outcome: Developed empathy, social responsibility,
                      and strengthened community bonding.<br />
                      • Conclusion: A meaningful initiative promoting compassion,
                      service, and social awareness among students.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="row tl-7-classes-row mt-10">
                {BalodyanOrphanageImages.map((activityItem, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px] mb-20" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItem.imgSrc} alt="Social Activity Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ORANGE ITECH */}
              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  Orange ITech Services Pvt. Ltd., Pune
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Industry Type: IT Consulting and Software Development
                      Services.<br />
                      • Focus Area: Software development, cloud integration,
                      digital transformation, and enterprise solutions.<br />
                      • Guidance to Students: Explained real-time implementation
                      of SDLC, demonstrated live projects, and introduced modern
                      frameworks and deployment practices.<br />
                      • Benefit to Students: Gained practical exposure to
                      industry workflows, understood client communication,
                      project management tools, and explored career paths in
                      software development.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="row tl-7-classes-row mt-10">
                {OrangeITech.map((activityItem, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px] mb-20" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItem.imgSrc} alt="Industry Visit Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* PANHALA TOUR */}
              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  Educational Tour Report – Panhala Fort
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Date of Tour: 26 July 2025<br />
                      • Organized By: Department of Computer Applications<br />
                      • Accompanied By: Mr. Balasaheb Chavan & Mrs. Usha Bubane<br />
                      • Participants: FYMCA (18), FYBCA (36), TYBCA Volunteers
                      (10), Staff (10)<br />
                      • Destination: Panhala Fort, Kolhapur<br />
                      • Theme: Learning Beyond the Classroom
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12 mt-8">
                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      <strong>Purpose of the Tour:</strong><br />
                      The educational tour aimed to enhance academic learning
                      through real-world exposure. By visiting Panhala Fort,
                      students explored historical, cultural, and environmental
                      aspects, encouraging curiosity, teamwork, and critical
                      thinking.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12 mt-8">
                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      <strong>Highlights & Educational Impact:</strong><br />
                      • Explored 11th-century fort architecture and historical
                      significance<br />
                      • Interactive sessions with guides and experts<br />
                      • Improved observation, analytical, and teamwork skills<br />
                      • Inspired awareness toward heritage conservation<br />
                      • Encouraged collaborative and experiential learning
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12 mt-8">
                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      <strong>Student Reflections:</strong><br />
                      “Seeing the fort in person made me realize how much
                      history is hidden in plain sight.”
                      – Ms. Diya More (FYMCA)<br /><br />
                      “I loved the group activities—it made learning fun and
                      memorable.”
                      – Ms. Pratiksha Patil (FYMCA)
                    </h4>
                  </div>
                </div>
              </div>

              <div className="row tl-7-classes-row mt-10">
                {PanhalaTourImages.map((item, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px] mb-20" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={item.imgSrc} alt="Panhala Fort Tour" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* FIRE FLINK */}
              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">Fire FlinkPvt. Ltd.</h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Industry Type: Software Testing and QA Services<br />
                      • Focus Area: End-to-end testing solutions, automation
                      frameworks, quality assurance strategies, functional,
                      performance, and security testing.<br />
                      • Guidance to Students: Demonstrated real-time testing
                      processes and automation tools; explained challenges in
                      enterprise-level testing and AI-based approaches.<br />
                      • Benefit to Students: Understood the importance of QA
                      in software development and explored career opportunities,
                      advanced testing domains, and professional practices.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="row tl-7-classes-row mt-10">
                {FireFlinkPvt.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px] mb-20" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* TEST YANTRA */}
              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  Test Yantra Software Solutions Pvt. Ltd.
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Industry Type: IT Services & Consulting<br />
                      • Focus Area: Workforce solutions, development, and
                      testing services.<br />
                      • Guidance to Students: Introduced corporate culture
                      and client-based project management.<br />
                      • Benefit to Students: Understood the transition from
                      academic learning to industry deployment.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="row tl-7-classes-row mt-10">
                {Yantra.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px] mb-20" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* QSPIDERS */}
              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">QSpiders.</h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Industry Type: Training & Placement Organization<br />
                      • Focus Area: Technical training in development and
                      testing (Java, Python, Web, Manual & Automation Testing).<br />
                      • Guidance to Students: Shared current industry skill
                      requirements and career roadmaps.<br />
                      • Benefit to Students: Motivated to upskill and enhance
                      employability.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="row tl-7-classes-row mt-10">
                {QSpiders.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px] mb-20" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* VIRTUAL FOREST */}
              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">Virtual Forest Pvt Ltd.</h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Industry Type: Clean Tech / IoT Solutions<br />
                      • Focus Area: Motor control systems, IoT-enabled devices,
                      energy-efficient technology.<br />
                      • Guidance to Students: Showcased hardware-software
                      integrated solutions and sustainable technologies.<br />
                      • Benefit to Students: Gained exposure to interdisciplinary
                      fields like AI, IoT, and green technology.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="row tl-7-classes-row mt-10">
                {Virtual.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px] mb-20" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CULTURAL & HERITAGE VISITS */}
              <div className="tl-11-section-heading">
                <h2 className="tl-11-section-title">
                  Cultural & Heritage Visits (Bangalore & Mysore)
                </h2>
              </div>

              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  1. ISKCON Temple (Bangalore)
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Students experienced the grandeur of one of the world’s
                      largest ISKCON temples, gaining insights into spirituality,
                      architecture, and rich cultural values.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">2. MG Road (Bangalore)</h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Students experienced the grandeur of one of the world’s
                      largest ISKCON temples, gaining insights into spirituality,
                      architecture, and rich cultural values.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  3. Lalbagh Botanical Garden (Bangalore)
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Exposure to a wide variety of flora, glasshouse
                      exhibitions, and landscape architecture enhanced awareness
                      of biodiversity and environmental conservation.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  4. Snow World (Bangalore)
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Students enjoyed a unique snow-themed experience with
                      fun activities like snow slides, ice games, and simulated
                      snowfall, which added an element of excitement and
                      refreshment to the trip.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  5. Mysore Palace (Mysore)
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Students admired the Indo-Saracenic architecture,
                      historical importance, and royal heritage of Karnataka.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">6. Mysore Zoo</h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • A visit to one of India’s oldest zoos offered insights
                      into wildlife conservation and biodiversity.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  7. Brindavan Gardens (Mysore)
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • The famous musical fountain and garden architecture
                      provided a blend of engineering and natural beauty.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  8. Chamundeshwari Temple (Mysore)
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • A spiritually enriching visit atop Chamundi Hills where
                      students explored religious traditions and panoramic
                      views of Mysore city.
                    </h4>
                  </div>
                </div>
              </div>

              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  9. VenuGopal Swami Temple & Backwaters
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Students witnessed the serene beauty of the temple
                      surroundings and scenic backwaters, offering peace and
                      cultural connection.
                    </h4>
                  </div>
                </div>
              </div>

              {/* MYSORE IMAGE GRID */}
              <div className="row tl-7-classes-row mt-10">
                {Mysore.map((item, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px] mb-20" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={item.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* OVERALL BENEFITS */}
              <div className="col-xl-12 col-lg-12">
                <h2 className="tl-11-section-title">
                  Overall Benefits of the Visit
                </h2>

                <div className="tl-8-course flex flex-col rounded-[20px] h-full">
                  <div className="tl-8-course-txt">
                    <h4 className="achievements-title leading-relaxed text-[16px]">
                      • Academic Exposure: Students gained practical knowledge
                      of software testing, IT consulting, training, and IoT
                      solutions from leading Bangalore industries.<br />
                      • Skill Development: Interaction with professionals
                      highlighted industry expectations, employability skills,
                      and career opportunities.<br />
                      • Cultural Learning: Visits to temples, gardens, and
                      heritage sites enriched students’ cultural awareness,
                      teamwork, and appreciation of history and environment.<br />
                      • Recreational Enjoyment: Fun-filled activities at Snow
                      World and sightseeing tours gave students relaxation and
                      bonding moments.<br />
                      • Personal Growth: The blend of technical, cultural, and
                      recreational experiences fostered holistic development,
                      confidence, and memorable learning beyond classrooms.
                    </h4>
                  </div>
                </div>
              </div>

              {/* GUEST LECTURE ORANGE IT */}
              <div className="tl-11-section-heading mt-50">
                <h2 className="tl-11-section-title">
                  Guest lecture by OrangeIT Pune on "Career opportunities in IT"
                </h2>
              </div>

              <div className="row tl-7-classes-row">
                {guestlectureorangeit.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* GUEST LECTURE SANDIP SUTAR */}
              <div className="tl-11-section-heading mt-50">
                <h2 className="tl-11-section-title">
                  Guest lecture by Dr.Sandip Sutar, Director IQAC, Associate
                  professor (DY Patil Prathisthan's college of Engineering)
                  on Internet of Things (IoT) on 12th March 2025
                </h2>
              </div>

              <div className="row tl-7-classes-row">
                {guestlecturesandipsutar.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CYBER SECURITY SESSION */}
              <div className="tl-11-section-heading mt-50">
                <h2 className="tl-11-section-title">
                  Expert session by Mr.Abhishek Hawale on "Awareness of Cyber
                  Security and the career opportunities in it" on 9th April 2025
                </h2>
              </div>

              <div className="row tl-7-classes-row">
                {expertsessioncybersicurity.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CODE CRACKERS */}
              <div className="tl-11-section-heading mt-50">
                <h2 className="tl-11-section-title">
                  Code Crackers Inauguration
                </h2>

                <a
                  className="tl-11-latest-articles-heading-btn"
                  href="https://manage-api.sguk.ac.in/api/assets/67d3bde94f56d3a0bcfb9b35"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Report
                </a>
              </div>

              <div className="row tl-7-classes-row">
                {codeCrackers.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ART OF WRITING */}
              <div className="tl-11-section-heading mt-50">
                <h2 className="tl-11-section-title">
                  Art of writing Research Paper
                </h2>

                <a
                  className="tl-11-latest-articles-heading-btn"
                  href="https://manage-api.sguk.ac.in/api/assets/67529e214b17e19d8f362025"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Report
                </a>
              </div>

              <div className="row tl-7-classes-row">
                {artofliving.map((activityItems1, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItems1.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* POWER BI */}
              <div className="tl-11-section-heading mt-50">
                <h2 className="tl-11-section-title">
                  Harnessing the Power of Data with Power BI
                </h2>

                <a
                  className="tl-11-latest-articles-heading-btn"
                  href="https://manage-api.sguk.ac.in/api/assets/67529e494b17e19d8f36202a"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Report
                </a>
              </div>

              <div className="row tl-7-classes-row">
                {harnessing.map((activityItem2, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activityItem2.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* INDUCTION PROGRAM */}
              <div className="tl-11-section-heading mt-50">
                <h2 className="tl-11-section-title">Induction Program</h2>

                <a
                  className="tl-11-latest-articles-heading-btn"
                  href="https://manage-api.sguk.ac.in/api/assets/67529e5d4b17e19d8f36202f"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Report
                </a>
              </div>

              <div className="row tl-7-classes-row">
                {inductionprogram.map((activitiesItem3, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activitiesItem3.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* KICK START SPRINGBOOT */}
              <div className="tl-11-section-heading mt-50">
                <h2 className="tl-11-section-title">
                  Kick Start with SpringBoot
                </h2>

                <a
                  className="tl-11-latest-articles-heading-btn"
                  href="https://manage-api.sguk.ac.in/api/assets/67529e744b17e19d8f362034"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Report
                </a>
              </div>

              <div className="row tl-7-classes-row">
                {kickstart.map((activitiestItem4, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activitiestItem4.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* NATIONAL LEVEL HACKATHON */}
              <div className="tl-11-section-heading mt-50">
                <h2 className="tl-11-section-title">
                  National Level Hackathon HackEra
                </h2>

                <a
                  className="tl-11-latest-articles-heading-btn"
                  href="https://manage-api.sguk.ac.in/api/assets/67529ea04b17e19d8f362039"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Report
                </a>
              </div>

              <div className="row tl-7-classes-row">
                {nationallevel.map((activitiesItem5, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activitiesItem5.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* PARENT MEET */}
              <div className="tl-11-section-heading mt-50">
                <h2 className="tl-11-section-title">Parent Meet</h2>

                <a
                  className="tl-11-latest-articles-heading-btn"
                  href="https://manage-api.sguk.ac.in/api/assets/6752a4a84b17e19d8f362048"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Report
                </a>
              </div>

              <div className="row tl-7-classes-row">
                {parentmeet.map((activitiesItem6, index) => (
                  <div className="col-lg-4 col-sm-6 rounded-[20px]" key={index}>
                    <div className="tl-7-class">
                      <div className="tl-7-class-img">
                        <img src={activitiesItem6.imgSrc} alt="Activities Images" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BCADeptActivities;