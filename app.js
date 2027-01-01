const navItems = [
  ["dashboard","Dashboard","⌂"], ["bookings","Bookings","▣"], ["calendar","Calendar","□"],
  ["halls","Halls","♜"], ["pricing","Pricing","₹"], ["facilities","Facilities","⚙"],
  ["customers","Customers","♙"], ["payments","Payments","$"], ["reports","Reports","▥"],
  ["admins","Administrators","♚"], ["notifications","Notifications","♢"],
  ["website","Website","◉"], ["logs","Activity Logs","≡"], ["settings","Settings","⚙"]
];
const paymentStatuses = ["Unpaid","Advance Paid","Partially Paid","Fully Paid","Refund Pending","Refunded"];

const defaultState = {
  page: "dashboard",
  settings: {
    organisation:"St Isidore Church Nettithozhu",
    location:"Nettithozhu P.O., Udumbanchola taluk, Idukki, Kerala 685551 (Plus Code: P53R+4QG, 9.70279° N, 77.19193° E)",
    email:"office@stmarys.org",
    phone:"04868-285236",
    expiry:"48 hours",
    members:"Roy Kulangottu : 52115151111\nRoy Kulangottu : 52115151111\nRoy Kulangottu : 52115151111\nRoy Kulangottu : 52115151111"
  },
  websiteContent: {
    "Website content":"Welcome to St Isidore Church Nettithozhu. Book a hall for your special occasion.",
    "Hall gallery":"Manage hall photographs and descriptions.",
    "Booking controls":"Online booking is enabled.",
    "Terms & policy":"Standard booking terms and cancellation policy.",
    "Maintenance mode":"No maintenance announcement.",
    "Contact details":"Nettithozhu P.O., Udumbanchola taluk, Idukki, Kerala 685551 (Plus Code: P53R+4QG)\nChurch office: 04868-285236\nRoy Kulangottu : 52115151111\nRoy Kulangottu : 52115151111\nRoy Kulangottu : 52115151111\nRoy Kulangottu : 52115151111"
  },
  bookings: [
    {id:"BK-1048",customer:"Maria Thomas",mobile:"9876543210",hall:"Central Hall",date:"2027-01-05",time:"10:00 - 14:00",event:"Wedding",guests:240,membership:"Parish",status:"Pending",amount:48000,advance:10000,payment:"Unpaid"},
    {id:"BK-1047",customer:"Joseph Antony",mobile:"9847012345",hall:"Balcony",date:"2027-01-06",time:"18:00 - 22:00",event:"Birthday",guests:80,membership:"Non-Parish",status:"Confirmed",amount:22500,advance:22500,payment:"Fully Paid"},
    {id:"BK-1046",customer:"Anita Mathew",mobile:"9895011122",hall:"Mondalam",date:"2027-01-08",time:"09:00 - 13:00",event:"First Holy Communion",guests:120,membership:"Parish",status:"Approved",amount:30000,advance:12000,payment:"Advance Paid"},
    {id:"BK-1045",customer:"George Kurian",mobile:"9745128899",hall:"Central Hall",date:"2027-01-10",time:"16:00 - 20:00",event:"Family function",guests:180,membership:"Non-Parish",status:"Completed",amount:52000,advance:52000,payment:"Fully Paid"},
    {id:"BK-1044",customer:"Leena Xavier",mobile:"9447556633",hall:"Balcony",date:"2027-01-12",time:"11:00 - 15:00",event:"Engagement",guests:90,membership:"Parish",status:"Rejected",amount:18000,advance:0,payment:"Unpaid"}
  ],
  halls: [
    {name:"Balcony",capacity:120,member:12000,nonMember:18000,advancePercent:null,refundableDeposit:0,facilities:8,active:true,utilisation:68},
    {name:"Mondalam",capacity:220,member:18000,nonMember:25000,advancePercent:null,refundableDeposit:0,facilities:10,active:true,utilisation:54},
    {name:"Central Hall",capacity:400,member:32000,nonMember:48000,advancePercent:null,refundableDeposit:0,facilities:12,active:true,utilisation:81}
  ],
  facilities: [
    {name:"Generator",price:2500,quantity:"Available",hall:"All"},
    {name:"Sound system",price:3000,quantity:"2 units",hall:"All"},
    {name:"Air conditioning",price:5000,quantity:"Available",hall:"Central Hall"},
    {name:"Chairs",price:0,quantity:"400",hall:"All"},
    {name:"Projector",price:1500,quantity:"2 units",hall:"Mondalam"},
    {name:"Stage decoration",price:6500,quantity:"On request",hall:"All"}
  ],
  payments: [
    {id:"PY-8821",booking:"BK-1047",customer:"Joseph Antony",amount:22500,method:"UPI",status:"Fully Paid",date:"2027-01-01"},
    {id:"PY-8820",booking:"BK-1046",customer:"Anita Mathew",amount:12000,method:"Bank Transfer",status:"Advance Paid",date:"2027-01-01"},
    {id:"PY-8819",booking:"BK-1045",customer:"George Kurian",amount:52000,method:"Cash",status:"Fully Paid",date:"2026-12-29"},
    {id:"PY-8818",booking:"BK-1048",customer:"Maria Thomas",amount:10000,method:"UPI",status:"Advance Paid",date:"2027-01-01"}
  ],
  admins: [
    {name:"Thomas John",role:"Full Access",email:"thomas@stmarys.org",phone:"9876500001",active:true},
    {name:"Nisha Roy",role:"Full Access",email:"nisha@stmarys.org",phone:"9876500002",active:true},
    {name:"Rohan Paul",role:"Full Access",email:"rohan@stmarys.org",phone:"9876500003",active:true},
    {name:"Sara Jose",role:"Full Access",email:"sara@stmarys.org",phone:"9876500004",active:false}
  ],
  notifications: [
    ["New booking request","Maria Thomas requested Central Hall","5 min"],
    ["Payment received","₹12,000 received for BK-1046","32 min"],
    ["Maintenance reminder","Mondalam inspection due tomorrow","2 hr"]
  ],
  logs: [
    ["Thomas John","Approved BK-1046","2027-01-01 09:42"],
    ["Nisha Roy","Recorded payment ₹12,000","2027-01-01 09:18"],
    ["Rohan Paul","Blocked 2027-01-15 for Balcony","2026-12-31 16:20"],
    ["Thomas John","Updated Central Hall pricing","2026-12-30 12:10"]
  ]
};

let state;
let savedState;
try {
  savedState = JSON.parse(localStorage.getItem("hallAdminState") || "null");
  state = savedState ? {...defaultState, ...savedState} : structuredClone(defaultState);
} catch {
  state = structuredClone(defaultState);
}
state.settings = {...defaultState.settings, ...(state.settings||{})};
state.websiteContent = {...defaultState.websiteContent, ...(state.websiteContent||{})};
if (state.customerOnly) {
  const customerBookings=state.bookings||[];
  const customerNotifications=state.notifications||[];
  state.bookings=[...defaultState.bookings.filter(booking=>!customerBookings.some(item=>item.id===booking.id)),...customerBookings];
  state.notifications=[...customerNotifications,...defaultState.notifications];
  state.logs=defaultState.logs;
  delete state.customerOnly;
}
if (state.settings.organisation === "St. Mary's Parish Hall") {
  state.settings.organisation = defaultState.settings.organisation;
  state.settings.location = defaultState.settings.location;
  state.settings.phone = defaultState.settings.phone;
  state.settings.members = defaultState.settings.members;
}
if (state.websiteContent["Website content"] === "Welcome to St. Mary's Hall. Book a hall for your special occasion.") {
  state.websiteContent["Website content"] = defaultState.websiteContent["Website content"];
}

const currentAdmin = "Thomas John";
let deferredInstallPrompt = null;

function persistState() {
  localStorage.setItem("hallAdminState", JSON.stringify(state));
}

function recordChange(action) {
  const timestamp = new Date().toLocaleString("en-IN", {
    year:"numeric", month:"2-digit", day:"2-digit",
    hour:"2-digit", minute:"2-digit"
  });
  state.logs.unshift([currentAdmin, action, timestamp]);
  persistState();
}

function updateNotificationBadge() {
  const badge=document.getElementById("notificationCount");
  badge.textContent=String(state.notifications.length);
  badge.style.display=state.notifications.length?"grid":"none";
}

function showBrowserNotification(title,message) {
  if("Notification" in window && Notification.permission==="granted") {
    new Notification(title,{body:message,icon:"./icon.svg"});
  }
}

function notifyAdmins(title,message) {
  state.notifications.unshift([title,message,"Just now"]);
  state.notifications=state.notifications.slice(0,100);
  persistState();
  updateNotificationBadge();
  showBrowserNotification(title,message);
  if(state.page==="notifications") notifications();
}

const view = document.getElementById("view");
const nav = document.getElementById("mainNav");
const bottomNav = document.getElementById("bottomNav");
const modalBackdrop = document.getElementById("modalBackdrop");

function renderNav() {
  nav.innerHTML = navItems.map(([id,label,icon]) =>
    `<button class="nav-item ${state.page===id?"active":""}" data-page="${id}"><span class="nav-icon">${icon}</span><span>${label}</span></button>`
  ).join("");
  bottomNav.innerHTML = navItems.slice(0,5).map(([id,label,icon]) =>
    `<button class="nav-item ${state.page===id?"active":""}" data-page="${id}"><span class="nav-icon">${icon}</span><span>${label==="Pricing"?"Prices":label}</span></button>`
  ).join("");
}

function navigate(page) {
  state.page = page;
  const item = navItems.find(([id]) => id === page);
  document.getElementById("pageTitle").textContent = item ? item[1] : "Dashboard";
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
  renderNav();
  const renderers = {dashboard,bookings,calendar,halls,pricing,facilities,customers,payments,reports,admins,notifications,website,logs,settings};
  (renderers[page] || dashboard)();
  window.scrollTo({top:0,behavior:"smooth"});
}

function initials(name) { return name.split(" ").map(word => word[0]).join("").slice(0,2).toUpperCase(); }
function statusHtml(status) { return `<span class="status ${status.replaceAll(" ","-")}">${status}</span>`; }
function money(value) { return `₹${Number(value).toLocaleString("en-IN")}`; }
function escapeHtml(value) {
  return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

function cardHeader(title, action="") {
  return `<div class="card-header"><h3>${title}</h3>${action}</div>`;
}

function dashboard() {
  view.innerHTML = `
    <div class="stats-grid">
      ${statCard("▣","24","Today's bookings","+12%")}
      ${statCard("◷","5","Pending requests","+3")}
      ${statCard("✓","18","Upcoming events","This week")}
      ${statCard("$","₹1.84L","Monthly revenue","+18%")}
    </div>
    <div class="grid-2">
      <section class="card">
        ${cardHeader("Recent booking requests",`<button class="table-action" data-nav="bookings">View all</button>`)}
        <div class="table-wrap">${bookingTable(state.bookings.slice(0,4), false)}</div>
      </section>
      <section class="card">
        ${cardHeader("Hall utilisation",`<button class="table-action" data-nav="halls">Manage</button>`)}
        <div class="card-body">
          <div class="hall-list">${state.halls.map(hall => `
            <div class="hall-row"><div class="hall-thumb"></div><div><strong>${hall.name}</strong><span>${hall.capacity} seats</span></div><div class="progress"><i style="width:${hall.utilisation}%"></i></div></div>
          `).join("")}</div>
        </div>
      </section>
    </div>
    <div class="grid-2" style="margin-top:18px">
      <section class="card">${cardHeader("Monthly revenue")}
        <div class="card-body"><div class="chart">${[42,58,50,74,68,86,72,91,64,78,96,83].map((n,i)=>`<div class="bar-group"><i class="bar" style="height:${n}%"></i><span class="bar-label">${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</span></div>`).join("")}</div></div>
      </section>
      <section class="card">${cardHeader("Recent payments",`<button class="table-action" data-nav="payments">View all</button>`)}
        <div class="table-wrap">${paymentTable(state.payments.slice(0,4))}</div>
      </section>
    </div>`;
  bindViewActions();
}

function statCard(icon,value,label,trend) {
  return `<article class="stat-card"><div class="stat-top"><div class="stat-icon">${icon}</div><span class="trend">${trend}</span></div><div class="stat-value">${value}</div><div class="stat-label">${label}</div></article>`;
}

function localMonthValue(date=new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}`;
}

function reportMonthLabel(month) {
  const date=new Date(`${month}-01T00:00:00`);
  return Number.isNaN(date.getTime())?"":date.toLocaleDateString("en-IN",{month:"long",year:"numeric"});
}

function printMonthlyReport() {
  const previousTitle=document.title;
  document.title=`${state.settings.organisation||"Church"} - ${reportMonthLabel(document.getElementById("reportMonth").value)} Report`;
  window.addEventListener("afterprint",()=>{document.title=previousTitle;},{once:true});
  window.print();
}

function monthlyReportRows(month,hall) {
  return state.bookings.filter(booking=>{
    const date=String(booking.date||booking.booking_date||"");
    const bookingHall=booking.hall||booking.hall_name||"";
    return date.startsWith(month)&&(hall==="All halls"||bookingHall===hall);
  }).map(booking=>{
    const amount=Number(booking.amount??booking.total_amount??0);
    const advance=Number(booking.advance??booking.advance_paid??0);
    return {
      id:String(booking.id||booking.reference||""),
      date:String(booking.date||booking.booking_date||""),
      customer:String(booking.customer||booking.customer_name||""),
      hall:String(booking.hall||booking.hall_name||""),
      event:String(booking.event||booking.event_type||booking.event_name||""),
      amount:Number.isFinite(amount)?amount:0,
      advance:Number.isFinite(advance)?advance:0,
      balance:Math.max(0,(Number.isFinite(amount)?amount:0)-(Number.isFinite(advance)?advance:0)),
      status:String(booking.status||"Pending"),
      payment:String(booking.payment||booking.payment_status||"Unpaid")
    };
  }).sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));
}

function bookingTable(rows, full=true) {
  return `<table><thead><tr><th>Booking</th><th>Customer</th><th>Hall</th><th>Date</th><th>Status</th>${full?"<th>Amount</th><th>Actions</th>":""}</tr></thead><tbody>${rows.map(b=>`
    <tr><td><strong>${b.id}</strong></td><td><div class="customer-cell"><div class="mini-avatar">${initials(b.customer)}</div><div><strong>${b.customer}</strong><br><span style="color:var(--muted)">${b.mobile}</span></div></div></td><td>${b.hall}</td><td>${formatDate(b.date)}<br><span style="color:var(--muted)">${b.time||""}</span></td><td>${statusHtml(b.status)}</td>${full?`<td>${money(b.amount)}</td><td><button class="table-action" data-booking="${b.id}">Edit</button> <button class="table-action danger-button" data-delete-booking="${b.id}">Delete</button></td>`:""}</tr>
  `).join("")}</tbody></table>`;
}

function bookings() {
  view.innerHTML = `
    <div class="toolbar">
      <div class="search"><input class="control" id="bookingSearch" placeholder="Search customer or booking ID"></div>
      <select class="control filter-select" id="bookingFilter"><option value="">All statuses</option><option>Pending</option><option>Approved</option><option>Confirmed</option><option>Completed</option><option>Rejected</option><option>Cancelled</option></select>
      <button class="action-button" id="addBooking">+ Add booking</button>
    </div>
    <section class="card"><div class="table-wrap" id="bookingTable">${bookingTable(state.bookings)}</div></section>`;
  document.getElementById("bookingSearch").addEventListener("input",filterBookings);
  document.getElementById("bookingFilter").addEventListener("change",filterBookings);
  document.getElementById("addBooking").addEventListener("click",()=>openBookingModal());
  bindViewActions();
}

function filterBookings() {
  const query=document.getElementById("bookingSearch").value.toLowerCase();
  const status=document.getElementById("bookingFilter").value;
  const filtered=state.bookings.filter(b=>(b.customer.toLowerCase().includes(query)||b.id.toLowerCase().includes(query))&&(!status||b.status===status));
  document.getElementById("bookingTable").innerHTML=bookingTable(filtered);
  bindViewActions();
}

function calendar() {
  const days=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  view.innerHTML = `<div class="page-heading"><div><span class="eyebrow">January 2027</span></div><div><select class="control filter-select"><option>All halls</option><option>Balcony</option><option>Mondalam</option><option>Central Hall</option></select></div></div><section class="card card-body">
    <div class="calendar-head">${days.map(d=>`<div>${d}</div>`).join("")}</div>
    <div class="calendar-grid">
      ${["28","29","30","31","1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","1","2"].map((day,i)=>`<div class="calendar-day ${i<4||i>34?"muted":""}">${day}${i===4?`<span class="calendar-event">Maria T.<br>Central Hall</span>`:""}${i===5?`<span class="calendar-event">Joseph A.<br>Balcony</span>`:""}${i===7?`<span class="calendar-event">Anita M.<br>Mondalam</span>`:""}</div>`).join("")}
    </div></section>`;
}

function halls() {
  view.innerHTML = `<div class="page-heading"><h2>Hall management</h2><button class="action-button" id="addHall">+ Add hall</button></div><div class="setting-grid">${state.halls.map(h=>`
    <article class="setting-card"><div class="setting-icon">♜</div><h3>${h.name}</h3><p><strong>${h.capacity}</strong> seats · ${h.facilities} facilities<br>Member ${money(h.member)} · Non-member ${money(h.nonMember)}</p><button class="secondary-button" data-edit-hall="${h.name}">Edit hall</button> <button class="secondary-button danger-button" data-delete-hall="${h.name}">Delete</button></article>
  `).join("")}</div>`;
  document.getElementById("addHall").addEventListener("click",()=>openHallModal());
  document.querySelectorAll("[data-edit-hall]").forEach(button=>button.addEventListener("click",()=>openHallModal(button.dataset.editHall)));
  document.querySelectorAll("[data-delete-hall]").forEach(button=>button.addEventListener("click",()=>{
    if(!confirm(`Delete ${button.dataset.deleteHall}?`)) return;
    state.halls=state.halls.filter(h=>h.name!==button.dataset.deleteHall);
    recordChange(`Deleted hall ${button.dataset.deleteHall}`);
    persistState(); halls();
  }));
}

function pricing() {
  view.innerHTML = `<section class="card">${cardHeader("Hall pricing")}<div class="table-wrap"><table><thead><tr><th>Hall</th><th>Parish member</th><th>Non-member</th><th>Advance</th><th>Refundable deposit</th><th>Status</th><th></th></tr></thead><tbody>${state.halls.map(h=>`<tr><td><strong>${h.name}</strong></td><td>${money(h.member)}</td><td>${money(h.nonMember)}</td><td>${h.advancePercent?`${h.advancePercent}%`:"Not set"}</td><td>${money(h.refundableDeposit||0)}</td><td>${statusHtml("Active")}</td><td><button class="table-action" data-price="${h.name}">Edit</button></td>`).join("")}</tbody></table></div></section>`;
  document.querySelectorAll("[data-price]").forEach(button=>button.addEventListener("click",()=>openPriceModal(button.dataset.price)));
}

function facilities() {
  view.innerHTML = `<div class="page-heading"><h2>Facilities</h2><button class="action-button" id="addFacility">+ Add facility</button></div><section class="card"><div class="table-wrap"><table><thead><tr><th>Facility</th><th>Charge</th><th>Quantity</th><th>Available for</th><th>Status</th><th>Actions</th></tr></thead><tbody>${state.facilities.map((f,i)=>`<tr><td><strong>${f.name}</strong></td><td>${f.price?money(f.price):"Free"}</td><td>${f.quantity}</td><td>${f.hall}</td><td>${statusHtml("Active")}</td><td><button class="table-action" data-edit-facility="${i}">Edit</button> <button class="table-action danger-button" data-delete-facility="${i}">Delete</button></td>`).join("")}</tbody></table></div></section>`;
  document.getElementById("addFacility").addEventListener("click",()=>openFacilityModal());
  document.querySelectorAll("[data-edit-facility]").forEach(button=>button.addEventListener("click",()=>openFacilityModal(Number(button.dataset.editFacility))));
  document.querySelectorAll("[data-delete-facility]").forEach(button=>button.addEventListener("click",()=>{
    const index=Number(button.dataset.deleteFacility);
    if(!confirm(`Delete ${state.facilities[index].name}?`)) return;
    const name=state.facilities[index].name;
    state.facilities.splice(index,1);
    recordChange(`Deleted facility ${name}`);
    persistState(); facilities();
  }));
}

function customers() {
  const customers=[...new Set(state.bookings.map(b=>b.customer))].map(name=>{
    const b=state.bookings.find(x=>x.customer===name);
    return {name,mobile:b.mobile,membership:b.membership,bookings:state.bookings.filter(x=>x.customer===name).length};
  });
  view.innerHTML = `<div class="toolbar"><div class="search"><input class="control" placeholder="Search name, mobile or booking ID"></div><button class="action-button">+ Add customer</button></div><section class="card"><div class="table-wrap"><table><thead><tr><th>Customer</th><th>Mobile</th><th>Membership</th><th>Bookings</th><th>Balance</th><th></th></tr></thead><tbody>${customers.map(c=>`<tr><td><strong>${c.name}</strong></td><td>${c.mobile}</td><td>${c.membership}</td><td>${c.bookings}</td><td>${money(c.name==="Maria Thomas"?38000:c.name==="Anita Mathew"?18000:0)}</td><td><button class="table-action">View</button></td>`).join("")}</tbody></table></div></section>`;
}

function paymentTable(rows) {
  return `<table><thead><tr><th>Payment</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead><tbody>${rows.map(p=>`<tr><td><strong>${p.id}</strong></td><td>${p.customer}</td><td>${money(p.amount)}</td><td>${statusHtml(p.status)}</td>`).join("")}</tbody></table>`;
}

function payments() {
  view.innerHTML = `<div class="toolbar"><div class="search"><input class="control" placeholder="Search payment or customer"></div><select class="control filter-select"><option>All methods</option><option>Cash</option><option>UPI</option><option>Bank transfer</option><option>Cheque</option></select><button class="action-button" id="recordPayment">+ Record payment</button></div><section class="card"><div class="table-wrap"><table><thead><tr><th>Receipt</th><th>Booking</th><th>Customer</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead><tbody>${state.payments.map((p,i)=>`<tr><td><strong>${p.id}</strong></td><td>${p.booking}</td><td>${p.customer}</td><td>${money(p.amount)}</td><td>${p.method}</td><td><select class="status payment-status ${p.status.replaceAll(" ","-")}" data-payment-status="${i}" aria-label="Payment status for ${p.id}">${paymentStatuses.map(status=>`<option${status===p.status?" selected":""}>${status}</option>`).join("")}</select></td><td>${formatDate(p.date)}</td><td><button class="table-action" data-edit-payment="${i}">Edit</button> <button class="table-action danger-button" data-delete-payment="${i}">Delete</button></td></tr>`).join("")}</tbody></table></div></section>`;
  document.getElementById("recordPayment").addEventListener("click",openPaymentModal);
  document.querySelectorAll("[data-payment-status]").forEach(select=>select.addEventListener("change",()=>{
    const payment=state.payments[Number(select.dataset.paymentStatus)];
    updatePaymentStatus(payment,select.value);
    select.className=`status payment-status ${select.value.replaceAll(" ","-")}`;
  }));
  document.querySelectorAll("[data-edit-payment]").forEach(button=>button.addEventListener("click",()=>openPaymentModal(Number(button.dataset.editPayment))));
  document.querySelectorAll("[data-delete-payment]").forEach(button=>button.addEventListener("click",()=>{
    const index=Number(button.dataset.deletePayment);
    if(!confirm(`Delete payment ${state.payments[index].id}?`)) return;
    const id=state.payments[index].id;
    state.payments.splice(index,1);
    recordChange(`Deleted payment ${id}`);
    persistState(); payments();
  }));
}

function updatePaymentStatus(payment,status) {
  payment.status=status;
  const booking=state.bookings.find(item=>item.id===payment.booking);
  if(booking) booking.payment=status;
  recordChange(`Changed payment ${payment.id} status to ${status}`);
  persistState();
  toast(`Payment status updated to ${status}`);
}

function reports() {
  const month=document.getElementById("reportMonth")?.value||localMonthValue();
  const hall=document.getElementById("reportHall")?.value||"All halls";
  const rows=monthlyReportRows(month,hall);
  const total=rows.reduce((sum,row)=>sum+row.amount,0);
  const advance=rows.reduce((sum,row)=>sum+row.advance,0);
  const outstanding=rows.reduce((sum,row)=>sum+row.balance,0);
  const completed=rows.filter(row=>row.status==="Completed").length;
  const tableRows=rows.length?rows.map(row=>`<tr>
    <td><strong>${escapeHtml(row.id)}</strong></td>
    <td>${escapeHtml(formatDate(row.date))}</td>
    <td>${escapeHtml(row.customer)}</td>
    <td>${escapeHtml(row.hall)}</td>
    <td>${escapeHtml(row.event)}</td>
    <td>${money(row.amount)}</td>
    <td>${money(row.advance)}</td>
    <td>${money(row.balance)}</td>
    <td>${escapeHtml(row.status)}</td>
    <td>${escapeHtml(row.payment)}</td>
  </tr>`).join(""):`<tr><td class="report-empty" colspan="10">No bookings for this month and hall.</td></tr>`;

  view.innerHTML = `
    <div class="toolbar reports-toolbar">
      <label class="report-filter">Month<input class="control" id="reportMonth" type="month" value="${escapeHtml(month)}"></label>
      <label class="report-filter">Hall<select class="control" id="reportHall">
        <option value="All halls"${hall==="All halls"?" selected":""}>All halls</option>
        ${state.halls.map(item=>`<option value="${escapeHtml(item.name)}"${item.name===hall?" selected":""}>${escapeHtml(item.name)}</option>`).join("")}
      </select></label>
      <button class="secondary-button" id="exportReportPdf" type="button" title="Use the print dialog to save this report as a PDF">Export PDF</button>
      <button class="action-button" id="exportReportExcel" type="button" title="Download a CSV file that opens in Excel">Export Excel</button>
      <span class="report-export-note">Excel-compatible CSV</span>
    </div>
    <div class="stats-grid report-stats">
      ${statCard("▣",String(rows.length),"Bookings this month","")}
      ${statCard("$",money(total),"Booking total","")}
      ${statCard("$",money(advance),"Advance received","")}
      ${statCard("✓",String(completed),"Completed bookings","")}
    </div>
    <section class="card monthly-report" id="monthlyReport">
      <div class="card-header report-heading">
        <div><span class="eyebrow">Monthly booking report</span><h2>${escapeHtml(reportMonthLabel(month))}</h2></div>
        <span class="report-context">${escapeHtml(hall)}</span>
      </div>
      <div class="report-balance">Outstanding balance: <strong>${money(outstanding)}</strong></div>
      <div class="table-wrap"><table class="report-table">
        <thead><tr><th>Booking</th><th>Date</th><th>Customer</th><th>Hall</th><th>Event</th><th>Total</th><th>Advance</th><th>Balance</th><th>Booking status</th><th>Payment status</th></tr></thead>
        <tbody>${tableRows}</tbody>
      </table></div>
    </section>`;

  document.getElementById("reportMonth").addEventListener("change",reports);
  document.getElementById("reportHall").addEventListener("change",reports);
  document.getElementById("exportReportPdf").addEventListener("click",printMonthlyReport);
  document.getElementById("exportReportExcel").addEventListener("click",exportMonthlyReportCsv);
}

function exportMonthlyReportCsv() {
  const month=document.getElementById("reportMonth").value;
  const hall=document.getElementById("reportHall").value;
  const rows=monthlyReportRows(month,hall);
  const total=rows.reduce((sum,row)=>sum+row.amount,0);
  const advance=rows.reduce((sum,row)=>sum+row.advance,0);
  const outstanding=rows.reduce((sum,row)=>sum+row.balance,0);
  const csvCell=value=>{
    let text=String(value??"");
    if(/^[=+\-@]/.test(text)) text=`'${text}`;
    return `"${text.replace(/"/g,'""')}"`;
  };
  const table=[
    ["St Isidore Church Nettithozhu — Monthly booking report"],
    ["Month",reportMonthLabel(month)],
    ["Hall",hall],
    ["Bookings",rows.length],
    ["Booking total",total],
    ["Advance received",advance],
    ["Outstanding balance",outstanding],
    [],
    ["Booking","Date","Customer","Hall","Event","Total","Advance","Balance","Booking status","Payment status"],
    ...rows.map(row=>[row.id,row.date,row.customer,row.hall,row.event,row.amount,row.advance,row.balance,row.status,row.payment])
  ];
  const csv="\uFEFF"+table.map(row=>row.map(csvCell).join(",")).join("\r\n");
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});
  const url=URL.createObjectURL(blob);
  const link=document.createElement("a");
  const hallFile=hall.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  link.href=url;
  link.download=`st-isidore-${month}-${hallFile||"all-halls"}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function admins() {
  view.innerHTML = `<div class="page-heading"><h2>Administrator accounts</h2><button class="action-button" id="addAdmin">+ Add admin</button></div><section class="card"><div class="table-wrap"><table><thead><tr><th>Administrator</th><th>Email</th><th>Phone</th><th>Access</th><th>Status</th><th>Actions</th></tr></thead><tbody>${state.admins.map((a,i)=>`<tr><td><div class="customer-cell"><div class="mini-avatar">${initials(a.name)}</div><strong>${a.name}</strong></div></td><td>${a.email}</td><td>${a.phone||"-"}</td><td><strong>Full Access</strong></td><td>${statusHtml(a.active?"Active":"Inactive")}</td><td><button class="table-action" data-edit-admin="${i}">Edit</button> <button class="table-action danger-button" data-delete-admin="${i}">Delete</button></td>`).join("")}</tbody></table></div></section>`;
  document.getElementById("addAdmin").addEventListener("click",openAdminModal);
  document.querySelectorAll("[data-edit-admin]").forEach(button=>button.addEventListener("click",()=>openAdminModal(Number(button.dataset.editAdmin))));
  document.querySelectorAll("[data-delete-admin]").forEach(button=>button.addEventListener("click",()=>{
    const index=Number(button.dataset.deleteAdmin);
    if(!confirm(`Delete ${state.admins[index].name}?`)) return;
    const name=state.admins[index].name;
    state.admins.splice(index,1);
    recordChange(`Deleted administrator ${name}`);
    persistState(); admins();
  }));
}

function notifications() {
  view.innerHTML = `<div class="page-heading"><h2>Notification history</h2><div><button class="secondary-button" id="enableNotifications">Enable device alerts</button> <button class="secondary-button" id="markRead">Mark all read</button></div></div><section class="card"><div>${state.notifications.map((n,i)=>`<div style="display:flex;gap:12px;padding:16px;border-bottom:1px solid var(--line)"><div class="mini-avatar">${i===0?"▣":i===1?"$":"⚠"}</div><div style="flex:1"><strong>${n[0]}</strong><p style="margin:4px 0;color:var(--muted);font-size:12px">${n[1]}</p></div><span style="color:var(--muted);font-size:10px">${n[2]}</span></div>`).join("")}</div></section>`;
  document.getElementById("enableNotifications").addEventListener("click",async()=>{
    if(!("Notification" in window)) { toast("This browser does not support device notifications"); return; }
    const permission=await Notification.requestPermission();
    toast(permission==="granted"?"Device alerts enabled":`Device alerts ${permission}`);
  });
  document.getElementById("markRead").addEventListener("click",()=>{document.getElementById("notificationCount").style.display="none";toast("Notifications marked as read");});
}

function website() {
  const settings=[
    ["Website content","Name, banner, announcements and contact details"],
    ["Hall gallery","Photographs, descriptions and capacities"],
    ["Booking controls","Enable or disable online booking"],
    ["Terms & policy","Booking terms and cancellation policy"],
    ["Maintenance mode","Publish maintenance announcements"],
    ["Contact details","Phone, email and address"]
  ];
  view.innerHTML=`<div class="page-heading"><h2>Public website</h2><a class="view-website-link" href="/customer/" target="_blank" rel="noopener noreferrer">View Website <span aria-hidden="true">↗</span></a></div><div class="setting-grid">${settings.map((s,i)=>`<article class="setting-card"><div class="setting-icon">${["◉","▣","✓","≡","⚠","☎"][i]}</div><h3>${s[0]}</h3><p>${s[1]}</p><button class="secondary-button" data-setting="${s[0]}">Manage</button></article>`).join("")}</div>`;
  document.querySelectorAll("[data-setting]").forEach(b=>b.addEventListener("click",()=>openWebsiteModal(b.dataset.setting)));
}

function logs() {
  view.innerHTML=`<div class="page-heading"><h2>Activity history</h2><button class="secondary-button" id="clearLogs">Clear log</button></div><div class="toolbar"><div class="search"><input class="control" id="logSearch" placeholder="Search admin or action"></div><select class="control filter-select" id="logAdminFilter"><option value="">All admins</option>${state.admins.map(a=>`<option>${a.name}</option>`).join("")}</select></div><section class="card"><div class="table-wrap" id="logTable">${logTable(state.logs)}</div></section>`;
  document.getElementById("logSearch").addEventListener("input",filterLogs);
  document.getElementById("logAdminFilter").addEventListener("change",filterLogs);
  document.getElementById("clearLogs").addEventListener("click",()=>{
    if(!confirm("Clear all activity history?")) return;
    state.logs=[];
    recordChange("Cleared activity history");
    persistState(); logs();
  });
}

function logTable(rows) {
  return `<table><thead><tr><th>Admin</th><th>Change made</th><th>Date & time</th></tr></thead><tbody>${rows.map(l=>`<tr><td><strong>${l[0]}</strong></td><td>${l[1]}</td><td>${l[2]}</td>`).join("")}</tbody></table>`;
}

function filterLogs() {
  const query=document.getElementById("logSearch").value.toLowerCase();
  const admin=document.getElementById("logAdminFilter").value;
  const rows=state.logs.filter(l=>(l[0].toLowerCase().includes(query)||l[1].toLowerCase().includes(query))&&(!admin||l[0]===admin));
  document.getElementById("logTable").innerHTML=logTable(rows);
}

function settings() {
  view.innerHTML=`<section class="card"><div class="card-header"><h3>System settings</h3></div><div class="card-body"><div class="form-grid">
    ${formField("Organisation name",state.settings.organisation)}
    ${formField("Contact email",state.settings.email)}
    ${formField("Phone number",state.settings.phone)}
    ${formField("Pending request expiry",state.settings.expiry)}
    <div class="form-field full"><label>Church address</label><textarea class="control" id="settingsLocation" rows="2">${state.settings.location}</textarea></div>
    <div class="form-field full"><label>Member names and phone numbers (one per line)</label><textarea class="control" id="settingsMembers" rows="4">${state.settings.members}</textarea></div>
  </div><div class="modal-actions"><button class="action-button" id="saveSettings">Save changes</button></div></div></section>`;
  document.getElementById("saveSettings").addEventListener("click",()=>{
    const fields=document.querySelectorAll("#view input");
    state.settings={...state.settings,organisation:fields[0].value,email:fields[1].value,phone:fields[2].value,expiry:fields[3].value,location:document.getElementById("settingsLocation").value,members:document.getElementById("settingsMembers").value};
    recordChange("Updated system settings");
    persistState(); toast("Settings saved");
  });
}

function formField(label,value,type="text") {
  return `<div class="form-field"><label>${label}</label><input class="control" type="${type}" value="${value}"></div>`;
}
function formatDate(date) {
  const d=new Date(`${date}T00:00:00`);
  return d.toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
}

function openModal(title,content) {
  document.getElementById("modalTitle").textContent=title;
  document.getElementById("modalContent").innerHTML=content;
  modalBackdrop.classList.add("open");
}
function closeModal() { modalBackdrop.classList.remove("open"); }

function openBookingModal(id) {
  const b=id?state.bookings.find(x=>x.id===id):null;
  openModal(id?"Booking details":"Add booking",`
    ${b?`<div class="stats-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:14px">${statCard("▣",b.id,"Booking reference","")}${statCard("$",money(b.amount),"Total amount",b.payment)}</div>`:""}
    <div class="form-grid">
      ${formField("Customer name",b?.customer||"")}
      ${formField("Mobile number",b?.mobile||"","tel")}
      ${formField("Hall",b?.hall||"Central Hall")}
      ${formField("Booking date",b?.date||"2027-01-15","date")}
      ${formField("Starting time",b?.time?.split(" - ")[0]||"10:00","time")}
      ${formField("Ending time",b?.time?.split(" - ")[1]||"14:00","time")}
      ${formField("Event type",b?.event||"Wedding")}
      ${formField("Guests",b?.guests||"100","number")}
      ${formField("Amount",b?.amount||"0","number")}
      ${formField("Status",b?.status||"Pending")}
      ${formField("Payment status",b?.payment||"Unpaid")}
      <div class="form-field full"><label>Admin remarks</label><textarea class="control" rows="3" placeholder="Add instructions or remarks"></textarea></div>
    </div>
    <div class="modal-actions">${b?`<button class="secondary-button danger-button" id="rejectBooking">Reject</button><button class="action-button" id="approveBooking">${b.status==="Pending"?"Approve booking":"Update booking"}</button>`:`<button class="secondary-button" id="cancelModal">Cancel</button><button class="action-button" id="saveBooking">Create booking</button>`}</div>`);
  document.getElementById("cancelModal")?.addEventListener("click",closeModal);
  document.getElementById("saveBooking")?.addEventListener("click",()=>{
    const fields=[...document.querySelectorAll("#modalContent input")];
    const newBooking={id:`BK-${1049+state.bookings.length}`,customer:fields[0].value,mobile:fields[1].value,hall:fields[2].value,date:fields[3].value,time:`${fields[4].value} - ${fields[5].value}`,event:fields[6].value,guests:Number(fields[7].value),amount:Number(fields[8].value),status:fields[9].value,payment:fields[10].value,advance:0,membership:"Parish"};
    state.bookings.unshift(newBooking);
    recordChange(`Created booking ${newBooking.id}`);
    notifyAdmins("New booking added",`${newBooking.customer} · ${newBooking.hall} · ${formatDate(newBooking.date)}`);
    persistState(); closeModal(); navigate("bookings");
  });
  document.getElementById("approveBooking")?.addEventListener("click",()=>updateBooking(id,"Approved"));
  document.getElementById("rejectBooking")?.addEventListener("click",()=>updateBooking(id,"Rejected"));
  if(id) {
    document.getElementById("approveBooking")?.addEventListener("click",()=>{
      const fields=[...document.querySelectorAll("#modalContent input")];
      b.customer=fields[0].value;b.mobile=fields[1].value;b.hall=fields[2].value;b.date=fields[3].value;b.time=`${fields[4].value} - ${fields[5].value}`;b.event=fields[6].value;b.guests=Number(fields[7].value);b.amount=Number(fields[8].value);b.status=fields[9].value;b.payment=fields[10].value;
      recordChange(`Edited booking ${b.id}`);
      persistState();
    });
  }
}
function updateBooking(id,status) {
  const b=state.bookings.find(x=>x.id===id);
  b.status=status;
  closeModal();
  toast(`${id} ${status.toLowerCase()}`);
  navigate("bookings");
}

function openHallModal(name) {
  const h=name?state.halls.find(x=>x.name===name):null;
  openModal(h?"Edit hall":"Add hall",`<div class="form-grid">${formField("Hall name",h?.name||"")}${formField("Seating capacity",h?.capacity||"","number")}${formField("Member rate",h?.member||"","number")}${formField("Non-member rate",h?.nonMember||"","number")}${formField("Facilities count",h?.facilities||"","number")}<div class="form-field full"><label>Description</label><textarea class="control" rows="3">${h?"Spacious hall with modern facilities.":""}</textarea></div></div><div class="modal-actions"><button class="secondary-button" id="cancelModal">Cancel</button><button class="action-button" id="saveHall">Save hall</button></div>`);
  document.getElementById("cancelModal").addEventListener("click",closeModal);
  document.getElementById("saveHall").addEventListener("click",()=>{
    const fields=[...document.querySelectorAll("#modalContent input")];
    const value={name:fields[0].value,capacity:Number(fields[1].value),member:Number(fields[2].value),nonMember:Number(fields[3].value),facilities:Number(fields[4].value),active:true,utilisation:h?.utilisation||50};
    if(h) Object.assign(h,value); else state.halls.push(value);
    recordChange(`${h?"Edited":"Added"} hall ${value.name}`);
    persistState(); closeModal(); halls();
  });
}
function openPriceModal(name) {
  const h=state.halls.find(x=>x.name===name);
  openModal("Edit pricing",`<div class="form-grid">${formField("Hall",h.name)}${formField("Parish member rate",h.member,"number")}${formField("Non-member rate",h.nonMember,"number")}${formField("Required advance (%)",h.advancePercent??"","number")}${formField("Refundable deposit",h.refundableDeposit||0,"number")}</div><div class="modal-actions"><button class="secondary-button" id="cancelModal">Cancel</button><button class="action-button" id="savePrice">Save pricing</button></div>`);
  const pricingFields=document.querySelectorAll("#modalContent input");
  pricingFields[3].min="1"; pricingFields[3].max="100"; pricingFields[3].step="1";
  pricingFields[4].min="0"; pricingFields[4].step="1";
  document.getElementById("cancelModal").addEventListener("click",closeModal);
  document.getElementById("savePrice").addEventListener("click",()=>{
    const fields=[...document.querySelectorAll("#modalContent input")];
    const advancePercent=fields[3].value===""?null:Number(fields[3].value);
    if(advancePercent!==null&&(!Number.isInteger(advancePercent)||advancePercent<1||advancePercent>100)) {
      toast("Advance must be a whole percentage from 1 to 100");
      return;
    }
    h.member=Number(fields[1].value);
    h.nonMember=Number(fields[2].value);
    h.advancePercent=advancePercent;
    h.refundableDeposit=Number(fields[4].value);
    recordChange(`Updated pricing for ${h.name}`);
    persistState(); closeModal(); pricing();
  });
}
function openFacilityModal(index) {
  const f=Number.isInteger(index)?state.facilities[index]:null;
  openModal(f?"Edit facility":"Add facility",`<div class="form-grid">${formField("Facility name",f?.name||"")}${formField("Facility charge",f?.price||"0","number")}${formField("Quantity",f?.quantity||"")}${formField("Available hall",f?.hall||"All")}<div class="form-field full"><label>Description</label><textarea class="control" rows="3"></textarea></div></div><div class="modal-actions"><button class="secondary-button" id="cancelModal">Cancel</button><button class="action-button" id="saveFacility">Save facility</button></div>`);
  document.getElementById("cancelModal").addEventListener("click",closeModal);
  document.getElementById("saveFacility").addEventListener("click",()=>{
    const fields=[...document.querySelectorAll("#modalContent input")];
    const value={name:fields[0].value,price:Number(fields[1].value),quantity:fields[2].value,hall:fields[3].value};
    if(f) Object.assign(f,value); else state.facilities.push(value);
    recordChange(`${f?"Edited":"Added"} facility ${value.name}`);
    persistState(); closeModal(); facilities();
  });
}
function openPaymentModal(index) {
  const p=Number.isInteger(index)?state.payments[index]:null;
  openModal(p?"Edit payment":"Record payment",`<div class="form-grid">${formField("Receipt ID",p?.id||`PY-${8822+state.payments.length}`)}${formField("Booking ID",p?.booking||"BK-1048")}${formField("Customer",p?.customer||"")}${formField("Amount",p?.amount||"10000","number")}${formField("Payment method",p?.method||"UPI")}<div class="form-field"><label>Payment status</label><select class="control" id="paymentStatus">${paymentStatuses.map(status=>`<option${status===(p?.status||"Advance Paid")?" selected":""}>${status}</option>`).join("")}</select></div>${formField("Payment date",p?.date||"2027-01-01","date")}</div><div class="modal-actions"><button class="secondary-button" id="cancelModal">Cancel</button><button class="action-button" id="savePayment">Save payment</button></div>`);
  document.getElementById("cancelModal").addEventListener("click",closeModal);
  document.getElementById("savePayment").addEventListener("click",()=>{
    const fields=[...document.querySelectorAll("#modalContent input")];
    const value={id:fields[0].value,booking:fields[1].value,customer:fields[2].value,amount:Number(fields[3].value),method:fields[4].value,status:document.getElementById("paymentStatus").value,date:fields[5].value};
    if(p) {
      Object.assign(p,value);
      const booking=state.bookings.find(item=>item.id===p.booking);
      if(booking) booking.payment=p.status;
    } else state.payments.unshift(value);
    recordChange(`${p?"Edited":"Recorded"} payment ${value.id}${p?` status to ${value.status}`:""}`);
    persistState(); closeModal(); payments();
  });
}
function openAdminModal(index) {
  const a=Number.isInteger(index)?state.admins[index]:null;
  openModal(a?"Edit administrator":"Add administrator",`<div class="form-grid">${formField("Name",a?.name||"")}${formField("Email",a?.email||"")}${formField("Phone",a?.phone||"")}${formField("Access","Full Access")}${formField("Status",a? (a.active?"Active":"Inactive"):"Active")}</div><div class="modal-actions"><button class="secondary-button" id="cancelModal">Cancel</button><button class="action-button" id="saveAdmin">${a?"Save changes":"Add admin"}</button></div>`);
  document.getElementById("cancelModal").addEventListener("click",closeModal);
  document.getElementById("saveAdmin").addEventListener("click",()=>{
    const fields=[...document.querySelectorAll("#modalContent input")];
    const value={name:fields[0].value,email:fields[1].value,phone:fields[2].value,role:"Full Access",active:fields[4].value.toLowerCase()!=="inactive"};
    if(a) Object.assign(a,value); else state.admins.push(value);
    recordChange(`${a?"Edited":"Added"} administrator ${value.name} (Full Access)`);
    persistState(); closeModal(); admins();
  });
}
function openWebsiteModal(name) {
  openModal(name,`<div class="form-field"><label>${name}</label><textarea class="control" rows="6">${state.websiteContent[name]||""}</textarea></div><div class="modal-actions"><button class="secondary-button" id="cancelModal">Cancel</button><button class="action-button" id="saveWebsite">Publish changes</button></div>`);
  document.getElementById("cancelModal").addEventListener("click",closeModal);
  document.getElementById("saveWebsite").addEventListener("click",()=>{
    state.websiteContent[name]=document.querySelector("#modalContent textarea").value;
    recordChange(`Updated website: ${name}`);
    persistState(); closeModal(); website();
  });
}

function bindViewActions() {
  document.querySelectorAll("[data-nav]").forEach(button=>button.addEventListener("click",()=>navigate(button.dataset.nav)));
  document.querySelectorAll("[data-booking]").forEach(button=>button.addEventListener("click",()=>openBookingModal(button.dataset.booking)));
  document.querySelectorAll("[data-delete-booking]").forEach(button=>button.addEventListener("click",()=>{
    const id=button.dataset.deleteBooking;
    if(!confirm(`Delete booking ${id}?`)) return;
    state.bookings=state.bookings.filter(b=>b.id!==id);
    recordChange(`Deleted booking ${id}`);
    persistState(); navigate("bookings");
  }));
}

function toast(message) {
  const el=document.getElementById("toast");
  el.textContent=message;
  el.classList.add("show");
  setTimeout(()=>el.classList.remove("show"),2200);
}

document.querySelectorAll("[data-page]").forEach(()=>{});
document.addEventListener("click",event=>{
  const navButton=event.target.closest("[data-page]");
  if(navButton) navigate(navButton.dataset.page);
});
document.getElementById("menuButton").addEventListener("click",()=>{document.getElementById("sidebar").classList.add("open");document.getElementById("overlay").classList.add("open");});
document.getElementById("overlay").addEventListener("click",()=>{document.getElementById("sidebar").classList.remove("open");document.getElementById("overlay").classList.remove("open");});
document.getElementById("closeModal").addEventListener("click",closeModal);
modalBackdrop.addEventListener("click",event=>{if(event.target===modalBackdrop)closeModal();});
document.getElementById("notificationButton").addEventListener("click",()=>navigate("notifications"));
document.getElementById("installApp").addEventListener("click",async()=>{
  if(deferredInstallPrompt) {
    await deferredInstallPrompt.prompt();
    const choice=await deferredInstallPrompt.userChoice;
    toast(choice.outcome==="accepted"?"Admin app installed":"Installation cancelled");
    deferredInstallPrompt=null;
  } else if(window.matchMedia("(display-mode: standalone)").matches) {
    toast("Admin app is already installed");
  } else {
    toast("Use your browser menu and choose Install app or Add to Home Screen");
  }
});

window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault();
  deferredInstallPrompt=event;
});
window.addEventListener("appinstalled",()=>toast("Admin app installed"));
window.addEventListener("storage",event=>{
  if(event.key!=="hallAdminState"||!event.newValue) return;
  let updated;
  try {
    updated=JSON.parse(event.newValue);
  } catch(error) {
    console.error("Could not read updated admin data.",error);
    return;
  }
  const previous=state.notifications||[];
  const latest=updated.notifications||[];
  const unseen=[];
  for(const item of latest) {
    if(previous.some(old=>old[0]===item[0]&&old[1]===item[1]&&old[2]===item[2])) break;
    unseen.push(item);
  }
  if(updated.customerOnly) {
    const incomingBookings=updated.bookings||[];
    state.bookings=[...incomingBookings,...state.bookings.filter(booking=>!incomingBookings.some(item=>item.id===booking.id))];
    state.notifications=[...latest,...previous.filter(old=>!latest.some(item=>item[0]===old[0]&&item[1]===old[1]&&item[2]===old[2]))];
  } else {
    state={...state,...updated};
  }
  updateNotificationBadge();
  if(unseen.length) {
    const newest=unseen[0];
    toast(`${newest[0]}: ${newest[1]}`);
    showBrowserNotification(newest[0],newest[1]);
  }
  if(!modalBackdrop.classList.contains("open")) navigate(state.page);
});

if("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(()=>{});
renderNav();
updateNotificationBadge();
navigate("dashboard");
