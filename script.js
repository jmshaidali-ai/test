function showPage(pageId) {

    // Hide all pages
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active-page");
    });

    // Show selected page
    document.getElementById(pageId).classList.add("active-page");

    // Update page title
    const titles = {
        dashboard: "Logistics Dashboard",
        bl: "Bill of Lading Management",
        shipments: "Shipment Tracking",
        vehicles: "Transport Management",
        customs: "Customs Clearance",
        delivery: "Delivery Management",
        invoices: "Invoice Management"
    };

    document.getElementById("pageTitle").innerText = titles[pageId];

    // Update active menu
    const menuLinks = document.querySelectorAll(".menu a");

    menuLinks.forEach(function(link) {
        link.classList.remove("active");
    });

    event.currentTarget.classList.add("active");
}


/* SEARCH TABLE */

function searchTable() {

    const input = document.getElementById("searchInput");

    const filter = input.value.toLowerCase();

    const table = document.getElementById("shipmentTable");

    const rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {

        const rowText = rows[i].innerText.toLowerCase();

        if (rowText.includes(filter)) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }

    }

}
