import React, { useState } from "react";

function Ticket() {
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = [
    {
      title: "Account Opening",
      links: [
        "Resident Individual",
        "Minor",
        "Non Resident Indian (NRI)",
        "Company, Partnership, HUF and LLP",
      ],
    },
    {
      title: "Your Zerodha Account",
      links: [
        "Your Profile",
        "Account Modification",
        "Nomination",
        "Transfer and Conversion of Securities",
      ],
    },
    {
      title: "Kite",
      links: ["IPO", "Trading FAQs", "Charts and Orders", "General"],
    },
    {
      title: "Funds",
      links: ["Add Money", "Withdraw Money", "Add Bank Accounts", "eMandates"],
    },
    {
      title: "Console",
      links: ["Portfolio", "Corporate Actions", "Funds Statement", "Reports"],
    },
    {
      title: "Coin",
      links: [
        "Mutual Funds",
        "National Pension Scheme",
        "Fixed Deposit",
        "General",
      ],
    },
  ];

  const handleClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="container mt-5">
      {categories.map((item, index) => (
        
        <div className="support-item" key={index}>
          <div className="support-title" onClick={() => handleClick(index)}>
            <h5>{item.title}</h5>

            <i
              className={`fa-solid ${
                activeIndex === index ? "fa-chevron-up" : "fa-chevron-down"
              }`}
            ></i>
          </div>

          {activeIndex === index && (
            <div className="support-links">
              {item.links.map((link, i) => (
                <a href="#" key={i}>
                  {link}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Ticket;
