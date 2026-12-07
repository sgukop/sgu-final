
"use client";

import React, { useState } from "react";
import NavLinks from "./Navlinks";
import MenuList from "../Reusable-components/MenuList";
import { Table } from "react-bootstrap";
import Slider from "react-slick";

const BCADeptPlacement = () => {
  const [selectedInternship, setSelectedInternship] = useState<any>(null);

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
      imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/1.png",
    },
    {
      imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/2.png",
    },
    {
      imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/3.png",
    },
    {
      imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/4.png",
    },
    {
      imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/5.png",
    },
    {
      imgSrc: "https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/BCA-dept/placement/6.png",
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

            {/* Internship Year-wise Cards */}
            <div className="row tl-event-details-row g-4 mt-50">

              <div className="tl-11-section-heading">
                <h2 className="tl-11-section-title">
                  Internships
                </h2>
              </div>

              {internshipData.map((item) => (

                <div className="col-lg-6 col-md-6 col-sm-12" key={item.year}>

                  <div className="tl-event-details-left flex flex-col h-full">

                    <h3 className="tl-event-details-area-title">
                      Internship Details
                    </h3>

                    <h4 className="dark-mode-white-color mb-3">
                      Academic Year {item.year}
                    </h4>

                    <h5 className="dark-mode-white-color mb-3">
                      No of Students : {item.students}
                    </h5>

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

                    <h5 className="text-[#4f70b6] mb-3">
                      Company Name ({item.companies.length})
                    </h5>

                    <div className="mt-auto pt-3">

                      <button
                        type="button"
                        onClick={() => setSelectedInternship(item)}
                        className="btn btn-primary w-100"
                        style={{
                          backgroundColor: "#4f70b6",
                          border: "none",
                          padding: "12px 20px",
                          borderRadius: "6px",
                          fontWeight: "600",
                        }}
                      >
                        View Internship Details
                        <span className="ms-2">→</span>
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>
        </div>
      </div>

      {/* =====================================
          YEAR-WISE INTERNSHIP POPUP
      ===================================== */}

      {selectedInternship && (

        <div
          onClick={() => setSelectedInternship(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.75)",
            zIndex: 99999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "15px",
          }}
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="internship-popup-title"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              width: "100%",
              maxWidth: "750px",
              maxHeight: "90vh",
              overflowY: "auto",
              borderRadius: "12px",
              position: "relative",
              padding: "25px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            }}
          >

            {/* Popup Header */}
            <div
              className="d-flex justify-content-between align-items-center mb-4"
              style={{
                borderBottom: "2px solid #4f70b6",
                paddingBottom: "15px",
              }}
            >

              <div>
                <h3
                  id="internship-popup-title"
                  style={{
                    color: "#4f70b6",
                    fontWeight: "700",
                    marginBottom: "5px",
                  }}
                >
                  Internship Details
                </h3>

                <h5 style={{ color: "#555", marginBottom: 0 }}>
                  Academic Year {selectedInternship.year}
                </h5>
              </div>

              <button
                type="button"
                onClick={() => setSelectedInternship(null)}
                aria-label="Close popup"
                style={{
                  border: "none",
                  background: "#f1f1f1",
                  color: "#333",
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  fontSize: "24px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>

            </div>

            {/* Student Summary */}
            <div
              className="row g-3 mb-4"
            >

              <div className="col-md-6">
                <div
                  style={{
                    background: "#eef2fb",
                    padding: "18px",
                    borderRadius: "8px",
                    textAlign: "center",
                  }}
                >
                  <h6 style={{ color: "#555" }}>
                    Total Students
                  </h6>

                  <h2
                    style={{
                      color: "#4f70b6",
                      fontWeight: "700",
                      margin: 0,
                    }}
                  >
                    {selectedInternship.students}
                  </h2>
                </div>
              </div>

              <div className="col-md-6">
                <div
                  style={{
                    background: "#eef2fb",
                    padding: "18px",
                    borderRadius: "8px",
                    textAlign: "center",
                  }}
                >
                  <h6 style={{ color: "#555" }}>
                    Total Companies
                  </h6>

                  <h2
                    style={{
                      color: "#4f70b6",
                      fontWeight: "700",
                      margin: 0,
                    }}
                  >
                    {selectedInternship.companies.length}
                  </h2>
                </div>
              </div>

            </div>

            {/* Program-wise Details */}
            {selectedInternship.programs.length > 0 && (

              <div className="mb-4">

                <h5
                  style={{
                    color: "#4f70b6",
                    fontWeight: "700",
                    marginBottom: "15px",
                  }}
                >
                  Program-wise Internship Details
                </h5>

                <Table bordered responsive>
                  <thead>
                    <tr>
                      <th>Program</th>
                      <th>Students</th>
                    </tr>
                  </thead>

                  <tbody>
                    {selectedInternship.programs.map(
                      (program: any) => (
                        <tr key={program.name}>
                          <td>{program.name}</td>
                          <td>{program.count}</td>
                        </tr>
                      )
                    )}
                  </tbody>
                </Table>

              </div>

            )}

            {/* Company List */}
            <div>

              <h5
                style={{
                  color: "#4f70b6",
                  fontWeight: "700",
                  marginBottom: "15px",
                }}
              >
                Internship Companies
              </h5>

              <div
                style={{
                  maxHeight: "350px",
                  overflowY: "auto",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                }}
              >

                <Table striped bordered hover responsive className="mb-0">

                  <thead
                    style={{
                      position: "sticky",
                      top: 0,
                      background: "#4f70b6",
                      color: "#fff",
                      zIndex: 2,
                    }}
                  >
                    <tr>
                      <th style={{ width: "80px" }}>Sr. No.</th>
                      <th>Company Name</th>
                    </tr>
                  </thead>

                  <tbody>

                    {selectedInternship.companies.map(
                      (company: string, index: number) => (

                        <tr key={`${selectedInternship.year}-${index}`}>
                          <td>{index + 1}</td>
                          <td>{company}</td>
                        </tr>

                      )
                    )}

                  </tbody>

                </Table>

              </div>

            </div>

            {/* Popup Footer */}
            <div className="text-end mt-4">

              <button
                type="button"
                onClick={() => setSelectedInternship(null)}
                className="btn btn-primary"
                style={{
                  backgroundColor: "#4f70b6",
                  border: "none",
                  padding: "10px 30px",
                  borderRadius: "6px",
                }}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
};

export default BCADeptPlacement;
