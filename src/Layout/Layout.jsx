import React, { useState } from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { Link } from 'react-router-dom';
import { GrDashboard } from "react-icons/gr";
import { FaUserGraduate } from "react-icons/fa";
import { MdShoppingCartCheckout } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { RiArrowDropDownLine } from "react-icons/ri"
import { CiMaximize2 } from "react-icons/ci"
import { FaRegEnvelope } from "react-icons/fa";
import { FaRegBell } from "react-icons/fa6";
import { AiOutlinePoweroff } from "react-icons/ai";
import { CgToolbarRight } from "react-icons/cg";
import { RiLogoutBoxLine } from "react-icons/ri";

const Layout = ({ children }) => {
    const [open, setOpen] = useState(true)
    const data = [
        {
            label: "Dashboard",
            icon: <GrDashboard style={{fontSize: "25px"}} />,
            url: "/dashboard"
        },
        {
            label: "Users",
            icon: <FaUserGraduate style={{fontSize: "25px"}} />,
            url: "/user"
        },
        {
            label: "Table",
            icon: <MdShoppingCartCheckout style={{fontSize: "25px"}} />,
            url: "/table"
        },
        {
            label: "Logout",
            icon: <RiLogoutBoxLine style={{fontSize: "25px"}} />,
            url: "/"
        }
    ]
    

  return (
    <>
    <div className="container-fluid">
        <div className="row">
            <div className={`${open ? "col-sm-2" : "col-sm-1"} min-vh-100 bg-light text-dark`}>
            <ul className="mt-5 list-unstyled">
               {data?.map((item, index)=>{
                return (
                    <Link key={index} className='text-dark text-decoration-none' to={item?.url}>
                        <li className='p-3'>
                            {item?.icon}
                            {open && ( 
                                <span className='ms-2 fw-bold'>{item?.label}</span>
                            )}
                        </li>
                    </Link>
                )
               })}
            </ul>
            </div>
            <div className={`${open ? "col-sm-10" : "col-sm-11"}`}>
                <div className="row">
                    <div className="col-sm-5 clr my-4">
                        <RxHamburgerMenu onClick={()=> setOpen(!open)} className='fs-3 me-5' />
                            <IoIosSearch className='fs-5' />
                        <input type="search" className='ms-2'  placeholder='Search projects' />
                    </div>
                    <div className='col-sm-1 clr'>
                            <img src="./face1.jpg" className='face' alt="" />
                    </div>
                    <div className='col-sm-2 clr pt-4'>David Gremaax<RiArrowDropDownLine className='fs-2'/></div>
                    <div className="col-sm-4 clr mt-4 fs-5">
                        <CiMaximize2 className='me-5' />
                        <FaRegEnvelope className='me-5'/>
                        <FaRegBell className='me-5'/>
                        <AiOutlinePoweroff className='me-5'/>
                        <CgToolbarRight/>
                    </div>
                </div>
                <hr />
                <div>{ children }</div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Layout