import React from 'react'
import Netflixlogo from '../../assets/image/Netflix-logo.png';
import "./header.css";
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

const Header = () => {
  return (
    <div className='header_outer_container'>
        <div className='header_container'>
            <div className='header_left'>
                <ul>
                    {/* Logo */}
                    <li><img src={Netflixlogo} alt="Netflix Logo" width="100" /></li>
                    {/* Nav Links */}
                    <li>Home</li>
                    <li>TVShows</li>
                    <li>Movies</li>
                    <li>Latest</li>
                    <li>MyList</li>
                    <li>Browse by Language</li>
                </ul>
            </div>
            <div className='header_right'>
                <ul>
                    {/* Icons must be used as <Component /> */}
                    <li><SearchIcon /></li> 
                    <li><NotificationsIcon /></li>
                    <li><AccountBoxIcon /></li>
                    <li><ArrowDropDownIcon /></li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Header;