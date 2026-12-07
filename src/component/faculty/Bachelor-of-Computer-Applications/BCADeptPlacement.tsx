
"use client";

import React from "react";
import NavLinks from "./Navlinks";
import MenuList from "../Reusable-components/MenuList";
import { Table } from "react-bootstrap";
import Slider from "react-slick";

const BCADeptPlacement = () => {

  // Placement Slider Settings
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    speed: 4800,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: true,
    centerPadding: "0px",
    responsive: [
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  // Placement Company Logos
  const placementimages = [
    {
      imgSrc:
        "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/1.png",
    },
    {
      imgSrc:
        "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/2.png",
    },
    {
      imgSrc:
        "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/3.png",
    },
    {
      imgSrc:
        "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/4.png",
    },
    {
      imgSrc:
        "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/5.png",
    },
    {
      imgSrc:
        "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/6.png",
    },
  ];

  const companies2026 = [
  "Jyesta Corporate Entity",
  "RacksonsIT Developers Pvt Ltd",
  "VSV Group",
  "Cravita Technologies",
  "Aivalytics",
  "Shivam Creation",
  "Softron Technology",
  "NoviTech",
  "Stormsofts Technology",
  "Aavid Software",
  "neuronexus",
  "Infoyashonand Technologies",
  "Compcare IT Solutions",
  "Visha's IT Solution LLP",
  "Darsh Enterprises (Jetking)",
  "PIIDM",
  "priyalaxmi pvt.ltd",
  "Shree Engineering works",
  "M Shivnath",
  "Trechto Pvt. Ltd. (Yess Infotech)",
  "Archer Infotech & Technologies",
  "Info Real Solution",
  "Krishna Textile Corporate",
  "Kleverowl Solution Pvt. Ltd.",
  "ScaleFULL Technologies",
  "R N Software Pvt Ltd",
  "Oktacon",
  "Ajantha Trading Company",
  "FinIdeas",
  "Basav Co-op Cr. So. Ltd.",
  "Ssanskar Trading Academy",
  "Mind IT Services",
  "Lysten Global Pharma",
  "IYNS Reserach Foundation",
  "Aspire Technologies Pvt. Ltd.",
  "Libratherm Instuments Pvt.Ltd",
  "Orange ITech",
  "Weblogy Innovative Tech.",
  "UILA Tech LLP",
  "Qubiccore Technologies",
  "IGAP Technologies",
  "Qweez Technology",
  "DO IT Infosystems",
  "Pawar Technology Services"
];

  const companies2025 = [
    "Adinity Infotech",
    "Algoviz Solutions Pvt. Ltd",
    "Alsh Technologies Pvt. Ltd., Pune",
    "Atharav Solution",
    "Atharava Transformative",
    "Beyond Solutions",
    "Biyani Technologies, Kolhapur",
    "Code Quell",
    "Codeplux Technologies",
    "Comtrance Technologies",
    "CoReco Technologies",
    "Cyphersa® Softwares LLP",
    "DigiDynamic, Pune",
    "Edera Pvt. Ltd",
    "Ellicium Solutions",
    "Godlink Software Company",
    "Gremio Technologies Pvt. Ltd",
    "IndustillFarmtech Pvt. Ltd",
    "Innothoughts Systems Pvt. Ltd",
    "ITIAN Solutions",
    "Itpreneur",
    "Kiran Academy",
    "Kolhapur District Cooperative Society",
    "Kredpool Solutions Pvt. Ltd.",
    "Lakshay Studios",
    "Menstech Innovation Pvt. Ltd",
    "MySoftway Technology IT Consultancy",
    "Neuronexux Pvt. Ltd",
    "Next24 Tech",
    "One Star Software Solutions",
    "Pawar Technology Services",
    "Persistent Systems",
    "Platominds Services Pvt. Ltd.",
    "Pradip Patil Tax and Financial Consultant",
    "Prism Enterprises",
    "PTS - Pawar Technology Services",
    "QSpiders",
    "Qweez Technology",
    "Ramakant Pathare – Tax and Financial Consultant",
    "Rekonsile Com Tech Pvt. Ltd",
    "Revolution IT Solutions",
    "S.R. Infotech",
    "Scalefull Technologies LLP",
    "Shree Lakshmipati Granites, Ichalkaranji",
    "Simdaa Technologies",
    "Softmusk Info Pvt. Ltd.",
    "Softron IT Solution",
    "SoftTech Computer Training Institute",
    "Sparklab IT Solutions Pvt. Ltd",
    "StarCentuari Technologies Pvt. Ltd",
    "StormSoft Technology",
    "SUSHIV TECHNOLOGIES",
    "SVL Automation",
    "Technoworld Software",
    "Test Yantra Software Solutions Pvt. Ltd",
    "Unique System Skills Pvt. Ltd",
    "Walstar Technology",
    "Webisoftech",
    "WIN INFOTECH",
    "Wisdom Sprout",
    "Wolfox",
  ];

  // Internship Records
  const internshipData = [
    {
      year: "2025-26",
      students: 206,
      programs: [
        { name: "SY MCA", count: 49 },
        { name: "TY BCA", count: 157 },
      ],
      companies: companies2026,
    },
    {
      year: "2024-25",
      students: 176,
      programs: [],
      companies: companies2025,
    },
    {
      year: "2023-24",
      students: 104,
      programs: [],
      companies: [
        "Revolution IT Solutions, Kolhapur",
        "Sumago Infotech Pvt. Ltd, Pune",
        "Edera Pvt. Ltd, Pune",
        "Atharva Agronomics Pvt. Ltd., Kolhapur",
        "Soft-Tech Computer training Institute, Kolhapur",
        "Info Dynamic software solution Pvt. Ltd., Kolhapur",
        "ReapmindInovation Pvt. Ltd., Kolhapur",
        "Softmusk Pvt Ltd, Belgaum",
        "SevenMentor and traning Pvt Ltd, Pune",
        "Platominds Services Pvt Ltd, Kolhapur",
        "Secure up Company pvtltd, Pune",
        "Maxgen software company Pvt Ltd, Pune",
        "ScaleFullTechnologies, Pune",
        "AIS Solutions Pvt Ltd, Pune",
        "SushivTechnology, Pune",
        "CodexlabzTechnology, Sangli",
        "Code Alpha Pvt Ltd, Luknow",
        "T- Cognizant,Kolhapur",
        "GTL Software.PVT.LTD.,Pune",
      ],
    },
    {
      year: "2022-23",
      students: 59,
      programs: [],
      companies: [
        "Virtuebyte Pvt. Ltd. Pune",
        "SquareSoft Technology,Kolhapur",
        "ITAIN software, Jaysingpur",
        "Plarominds services pvt.Ltd, Kolhapur",
        "Maxgen Technologies Pvt. Ltd, Pune",
        "Softmusk Info Pvt. Ltd, Belgaum",
        "HiddenBrains Infotech Pvt.Ltd,Pune",
        "wolfox services Pvt.Ltd, Kolhapur",
        "Qspiders,Pune",
        "Platominds services pvt.Ltd, Kolhapur",
        "Aqmenz Automation Pvt Ltd ,Bengaluru",
        "Codexlabz Technology,Sangli",
        "Revolution IT Solution,kolhapur",
      ],
    },
  ];

  return (
    <section
      className="pt-100 pb-100"
      data-background="https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/tl-14/cta-bg.png"
    >
      <div className="container-fluid">

        <h2 className="tl-9-section-title mb-50">
          Internship & Placements
        </h2>

        <div className="row">

          {/* Department Menu */}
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

            {/* Placement Logo Slider */}
            <div className="row g-0 align-items-center">

              <div className="tl-11-section-heading">
                <h2 className="tl-11-section-title">
                  Placements
                </h2>
              </div>

              <div className="col-lg-12">

                <div className="tl-7-about-info-cards-new">

                  <Slider
                    className="tl-7-about-info-cards-col-new tl-7-about-info-cards-col-1 reverse-slider"
                    {...settings}
                  >

                    {placementimages.map((techitem, index) => (
                      <div className="slider-item" key={index}>

                        <div
                          className="tl-7-about-info-card-new"
                          style={{ padding: "10px" }}
                        >
                          <img
                            src={techitem.imgSrc}
                            alt={`Recruiter Company Logo ${index + 1}`}
                          />
                        </div>

                      </div>
                    ))}

                  </Slider>

                </div>
              </div>
            </div>

            {/* Placement Details */}
            <div className="row gx-0 tl-blog-details-row mt-50">

              <div className="tl-11-section-heading">
                <h2 className="tl-11-section-title">
                  Placements
                </h2>
              </div>

              <div className="col-lg-12">

                <Table bordered responsive className="governing-table">

                  <thead>
                    <tr>
                      <th>
                        <p className="text-[#4f70b6]">Year</p>
                      </th>

                      <th>
                        <p className="text-[#4f70b6]">Count</p>
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td><p>2024-2025</p></td>
                      <td><p>32</p></td>
                    </tr>
                  </tbody>

                </Table>

              </div>
            </div>

            {/* Internship Details */}
            <div className="row tl-event-details-row g-4 mt-50">

              <div className="tl-11-section-heading">
                <h2 className="tl-11-section-title">
                  Internships
                </h2>
              </div>

              {internshipData.map((item, index) => (

                <div className="col-lg-6" key={item.year}>

                  <div className="tl-event-details-left flex flex-col h-full">

                    <h3 className="tl-event-details-area-title">
                      Internship Details
                    </h3>

                    {/* Academic Year */}
                    <h5 className="dark-mode-white-color mb-3">
                      Academic Year {item.year}
                    </h5>

                    {/* Program Wise Students */}
                    {item.programs.length > 0 && (
                      <div className="mb-3">

                        {item.programs.map((program) => (
                          <h5
                            className="dark-mode-white-color mb-2"
                            key={program.name}
                          >
                            {program.name} : {program.count}
                          </h5>
                        ))}

                      </div>
                    )}

                    {/* Total Students */}
                    <h5 className="dark-mode-white-color mb-3">
                      No of Students : {item.students}
                    </h5>

                    {/* Company Names */}
                    <div className="tl-event-details-key-content tl-event-details-area">

                      <ul className="tl-event-details-key-content-list phd-container">

                        <h5 className="text-[#4f70b6]">
                          <strong>
                            Company Name ({item.companies.length})
                          </strong>
                        </h5>

                        {item.companies.map((company, companyIndex) => (

                          <li key={`${item.year}-${companyIndex}`}>
                            {company}
                          </li>

                        ))}

                      </ul>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default BCADeptPlacement;
