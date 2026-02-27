
let attendees = [];


const MAX_CAPACITY = 100;

/**

 * @param {string} name - Attendee's name
 * @param {string} email - Attendee's email
 * @param {string} ticketType - Ticket type (e.g., "General", "VIP", "Speaker")
 * @returns {boolean} - Returns true if attendee was added, false if capacity reached
 */
function addAttendee(name, email, ticketType) {
  if (attendees.length >= MAX_CAPACITY) {
    console.log(`Cannot add attendee: Conference is full (${MAX_CAPACITY} attendees)`);
    return false;
  }
  
  const attendee = {
    name: name,
    email: email,
    ticketType: ticketType
  };
  
  attendees.push(attendee);
  return true;
}

/**

 * @returns {boolean}
 */
function isFull() {
  return attendees.length >= MAX_CAPACITY;
}

/**

 */
function listAttendees() {
  if (attendees.length === 0) {
    console.log("No attendees registered yet.");
    return;
  }
  
  console.log(`\n=== Conference Attendees (${attendees.length}/${MAX_CAPACITY}) ===`);
  attendees.forEach((attendee, index) => {
    console.log(`${index + 1}. Name: ${attendee.name}`);
    console.log(`   Email: ${attendee.email}`);
    console.log(`   Ticket Type: ${attendee.ticketType}`);
    console.log("");
  });
}

/**

 * @param {string} type 
 * @returns {number}
 */
function countByTicketType(type) {
  return attendees.filter(attendee => attendee.ticketType === type).length;
}


console.log("Conference Attendee Management System");
console.log("=====================================\n");


addAttendee("Abdullah", "abc@gmail.com", "General");
addAttendee("Anhar", "xyz@email.com", "VIP");
addAttendee("Ahtisham", "adad@email.com", "Speaker");
addAttendee("usman", "hello@email.com", "General");
addAttendee("rayyan", "rayyan@email.com", "VIP");
addAttendee("Daniyal", "xyzemail.com", "General");


listAttendees();


console.log(`Is conference full? ${isFull()}`);


console.log(`\nTicket Type Counts:`);
console.log(`General: ${countByTicketType("General")}`);
console.log(`VIP: ${countByTicketType("VIP")}`);
console.log(`Speaker: ${countByTicketType("Speaker")}`);


console.log(`\n--- Testing capacity limit ---`);
console.log(`Current attendees: ${attendees.length}`);
console.log(`Adding 95 more attendees to test capacity...`);


for (let i = attendees.length; i < MAX_CAPACITY; i++) {
  addAttendee(`Attendee${i + 1}`, `attendee${i + 1}@email.com`, "General");
}

console.log(`Attendees after filling: ${attendees.length}`);
console.log(`Is conference full? ${isFull()}`);


console.log(`\nAttempting to add one more attendee...`);
addAttendee("Extra Person", "extra@email.com", "General");
