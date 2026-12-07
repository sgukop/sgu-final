
"use client";

import Link from "next/link";
import React from "react";
import Table from "react-bootstrap/Table";
import NavLinks from "./Navlinks";
import MenuList from "../Reusable-components/MenuList";

const BCADeptUpcomingEvents = () => {
  const events = [
    {
      id: 1,
      eventName: "Event Planning A.Y.2026-27 ODD SEM",
      
      url: "https://manage-api.sguk.ac.in/api/assets/6b164040a108c86cccea6047",
    },
    
  ];

  return (
    <div className="tl-staff-profile pt-100 pb-100">
      <div className="container-fluid">
        <h2 className="tl-9-section-title mb-50">
          Upcoming Events
        </h2>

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
            <div className="tl-event-details-left mt-30">
              <div className="row tl-event-details-row g-0">
                <div className="col-lg-12 col-md-12 col-12">
                  <Table bordered responsive className="governing-table">
                    <thead>
                      <tr>
                        <th>Sr. No.</th>
                        <th>Event Name</th>
                        
                        <th>Event Details</th>
                      </tr>
                    </thead>

                    <tbody>
                      {events.map((event, index) => (
                        <tr key={event.id}>
                          <td>{index + 1}</td>
                          <td>{event.eventName}</td>
                          
                          <td>
                            <Link
                              href={event.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary fw-bold"
                            >
                              View Details
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BCADeptUpcomingEvents;
