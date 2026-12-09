import Link from 'next/link';
import React from 'react';
import Table from "react-bootstrap/Table";

const BscSyllabus = () => {
  return (
    <div>
        <Table responsive className="governing-table">
          <thead>
              <tr>
              
              </tr>
          </thead>
          <tbody>
               <tr>
                  <td><p>B.Sc (R24)</p></td>
                  <td><a rel="noopener noreferrer" className="tl-def-btn-2" target="_blank" href="https://manage-api.sguk.ac.in/api/assets/69298d2321f871c0dce9ae19">Curriculum  Structure and Syllabus (R24)<i className="fa-regular fa-arrow-right-long"></i></a></td>
             </tr>
                  <tr>
                  <td><p>B.Sc (R25)</p></td>
                  <td><a rel="noopener noreferrer" className="tl-def-btn-2" target="_blank" href="https://manage-api.sguk.ac.in/api/assets/6b1944f3793f5d3301debe12">Curriculum  Structure and Syllabus (R25)<i className="fa-regular fa-arrow-right-long"></i></a></td>
             </tr>
             <tr>
                  <td><p>B.Sc (R26)</p></td>
                  <td><a rel="noopener noreferrer" className="tl-def-btn-2" target="_blank" href="https://manage-api.sguk.ac.in/api/assets/6b194503793f5d3301debe17">Curriculum  Structure and Syllabus (R26)<i className="fa-regular fa-arrow-right-long"></i></a></td>
              </tr>
          </tbody>
      </Table>

    </div>
  )
}

export default BscSyllabus