import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LiaInfoSolid } from "react-icons/lia";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import "./TeamRoleCards.css";

export const teamRoles = [
  {
    id: 1,
    title: "Brett",
    title2: "Chief Digger",
    path: "/brett",
    bullets: [
      "Calls the shots on how every site is built and where it's headed",
      "Rescues React, Vite, and Tailwind builds from messy, tangled code",
      "Keeps pages fast, sturdy, and easy to update later",
      "Sets the ground rules so everything stays clean",
      "Signs off on final launches and big tech calls",
      "Turns plain wishes into working websites",
    ],
  },
  {
    id: 2,
    title: "Amber",
    title2: "Layout Lifeguard",
    path: "/amber",
    bullets: [
      "Sketches rough plans, mockups, and clickable previews",
      "Stick-with-it problem solver who untangles awkward screens",
      "Matches colors, spacing, and buttons across the whole site",
      "Works side by side with builders so designs don't get lost",
      "Makes sure pages look right on phones, tablets, and desktops",
      "Keeps layouts clear, friendly, and easy to click",
    ],
  },
  {
    id: 3,
    title: "Blair",
    title2: "Spirit-Lifter",
    path: "/blair",
    bullets: [
      "Sets the look, mood, and visuals for the brand",
      "Draws custom art, loops, and eye-catching graphics",
      "Edits short videos, promos, and visual stories",
      "Gives pages, feeds, and products a lively spark",
      "Teams up with layout design so the whole vibe matches",
      "Keeps pictures and clips sharp on every screen",
    ],
  },
  {
    id: 4,
    title: "Bruce",
    title2: "Search & Address Keeper",
    path: "/bruce",
    bullets: [
      "Watches domain names, address routing, locks, and hosting health",
      "Helps Google find and list the right pages on their own",
      "Picks everyday search words and page summaries that fit",
      "Keeps load times brisk so visitors don't bounce",
      "Checks traffic clues and tweaks what isn't landing",
      "Handles old links, site maps, and search-engine rules",
    ],
  },
];

export const RoleCardOverlay = ({ roleIndex }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const role = teamRoles[roleIndex];

  if (!role) return null;

  // Blocks toggle / close events from propagating
  const stopAnchorNavigation = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleToggle = (e) => {
    stopAnchorNavigation(e);
    setIsOpen((prev) => !prev);
  };

  // Navigates to the team member's page when clicking the open modal/accordion
  const handleCardClick = (e) => {
    e.stopPropagation();
    if (role.path) {
      navigate(role.path);
    }
  };

  return (
    <div className={`roleCardOverlayContainer ${isOpen ? "is-open" : ""}`}>
      {/* Top-Left Headphone Icon Badge */}
      <div className="cardTopLeftBadge">
        <TfiHeadphoneAlt size={22} />
      </div>

      {/* Bottom-Right Info Icon Badge */}
      <div className="cardInfoIconBadge">
        <LiaInfoSolid size={26} />
      </div>

      {/* Title Bar */}
      <div 
        className="roleTitleBar"
        onClick={isOpen ? handleCardClick : undefined}
        style={{ cursor: isOpen ? "pointer" : "default" }}
      >
        <h3 className="roleTitle">
          <span className="titleClosed">{role.title}</span>
          <span className="titleOpen">{role.title2 || role.title}</span>
        </h3>
        <button
          type="button"
          onClick={handleToggle}
          onMouseDown={stopAnchorNavigation}
          className="roleToggleButton z-50"
          aria-expanded={isOpen}
          aria-label={`Toggle description for ${role.title}`}
        >
          {isOpen ? "Close" : "Details ▾"}
        </button>
      </div>

      {/* Accordion Content Box - Clickable when open */}
      <div
        className="roleAccordionBounce cursor-pointer"
        onClick={handleCardClick}
      >
        <div className="accordionHeader">
          <span className="accordionTitle">{role.title2 || role.title}</span>
          <button
            type="button"
            onClick={(e) => {
              stopAnchorNavigation(e);
              setIsOpen(false);
            }}
            onMouseDown={stopAnchorNavigation}
            className="accordionCloseBtn"
            aria-label="Close details"
          >
            ✕
          </button>
        </div>
        <ul className="roleBulletList">
          {role.bullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const TeamRoleCards = () => {
  return (
    <div className="teamRolesGrid">
      {teamRoles.map((role, index) => (
        <div key={role.id} className="teamRoleCardItem">
          <RoleCardOverlay roleIndex={index} />
        </div>
      ))}
    </div>
  );
};

export default TeamRoleCards;