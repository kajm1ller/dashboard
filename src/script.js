// GridStack is loaded as a global by the UMD bundle included in index.html
let grid = null;

function userSearch() {
  console.log("userSearch triggered");
  const uid = document.getElementById('uid').value;
  logAction('User Search', `UID: ${uid}`);
}

// Function to get widget HTML content based on widget type
function getWidgetContent(widgetType) {
    switch (widgetType) {
        case "ac":
            return `
        <div class="widget-header">
          <h1>Account Info</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="ac">
          <p>Account Number: 6820200</p>
          <p>Name: SMITH AMBER</p>
          <p>Address: 39232 BOOTLEGGER TRL, Brady, MT</p>
          <p>Phone Number: 406-231-9538</p>
          <p>Email: </p>
          <p>Service Type: Fiber</p>
          <p>Account Status: Active</p>
        </div>
      `;
        case "cc":
            return `
        <div class="widget-header">
          <h1>Calix Cloud Profile</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="cc">
          <p>Online?: Yes</p>
          <p>Running Time: 4d 11h 56m 49s</p>
          <p>Router Model: RG-GS4227W</p>
          <p>MAC: 14:21:03:00:01:fb</p>
          <p>Public IP: 192.230.174.149</p>
          <button type="button" onclick="logAction('Reboot', 'Calix Cloud')">Reboot</button>
          <button type="button" onclick="logAction('Retrieve Data Logs', 'Calix Cloud')">Retrieve Data Logs</button>
        </div>
      `;
        case "os":
            return `
        <div class="widget-header">
          <h1>Online Status</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="os">
          <p>Current online status: </p>
          <p>Current MAC: </p>
          <p>Last login from history: </p>
          <button type="button" onclick="logAction('More past sessions', 'Online Status')">More past sessions</button>
          <button type="button" onclick="logAction('Refresh', 'Online Status')">Refresh</button>
        </div>
      `;
        case "cpni":
            return `
        <div class="widget-header">
          <h1>CPNI</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="cpni">
          <p>Opt-out? No</p>
          <p>Question 1: Where were you born? Bradley</p>
          <p>Question 2: Favorite Sports Team: Packers</p>
          <p>Pin: 1832</p>
          <p>CBR: 406-231-9538</p>
        </div>
      `;
        case "notes":
            return `
        <div class="widget-header">
          <h1>Notes</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="notes">
          <textarea id="noteArea" placeholder="Enter your notes here..."></textarea>
          <button type="button" onclick="copyToClipboard(); logAction('Copy to clipboard', 'Notes')">Copy to clipboard</button>
        </div>
      `;

      case "cableview":
            return `
        <div class="widget-header">
          <h1>Cableview</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="cableview">
          <p>Model: </p>
          <p>Uptime: </p>
          <p>Mac Address: </p>
          <p>IP Address: </p>
          <button type="button" onclick="logAction('Reboot', 'Cableview')">Reboot</button>
          <button type="button" onclick="logAction('Ping', 'Cableview')">Ping</button>
        </div>
      `;
      
      case "mail":
            return `
        <div class="widget-header">
          <h1>Mail Info</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="mail">
          <p>Username: </p>
          <p>Sending Limits: </p>
          <p>Space Used: </p>
          <p>Incoming Mail Server: </p>
          <p>Outgoing Mail Server: </p>
        </div>
      `;
      
      case "loginhistory":
            return `
        <div class="widget-header">
          <h1>Login History</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="loginhistory">
          <table class="login-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Timestamp</th>
                <th>Login Type</th>
                <th>Disconnect Reason</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colspan="4" class="no-data">No login history available</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
      
      case "shiftprep":
            return `
        <div class="widget-header">
          <h1>Shift Prep</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="shiftprep">
          <div id="shiftprep-content">
            <p class="shiftprep-placeholder">No shift reminders at this time.</p>
          </div>
        </div>
      `;
      
      case "urgents":
            return `
        <div class="widget-header">
          <h1>Urgents</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="urgents">
          <p><strong>Gateway:</strong> <span id="urgents-gateway"></span></p>
          <div id="urgents-content">
            <div class="urgent-message">
              <p class="urgent-date"><strong>December 9, 2025 9:34 AM</strong></p>
              <p class="urgent-text">Friday Trouble emergency escalations (when 3 Rivers is not closed for a holiday):</p>
              <p class="urgent-text">Voice, Data, Circuits</p>
              <p class="urgent-text">9:30am-1:30pm Call: 4064674028</p>
              <p class="urgent-text">1:30pm-7:00pm Call: 4064674325</p>
              <p class="urgent-text">After 7:00pm Call: 4064673748</p>
            </div>
          </div>
        </div>
      `;
      
      case "log":
            return `
        <div class="widget-header">
          <h1>Troubleshooting Log</h1>
        </div>
        <div id="log">
          <div id="log-entries"></div>
        </div>
        <div class="widget-footer">
          <button type="button" onclick="clearLog()">Clear</button>
          <button type="button" onclick="copyLog()">Copy Log</button>
        </div>
      `;
      
      case "urgent poster":
            return `
        <div class="widget-header">
          <h1>Urgent Poster</h1>
          <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
        <div id="urgent-poster">
          <div class="input-group">
            <label for="urgent-gateway">Choose a gateway:</label>
            <select id="urgent-gateway" name="urgentGateway">
              <option value="3rivers">3Rivers</option>
              <option value="bright.net">bright.net</option>
            </select>
          </div>
          <textarea id="urgentHtmlArea" placeholder="Enter HTML content here..."></textarea>
          <button type="button" onclick="sendUrgentPost()">Send</button>
        </div>
      `;

      case "friend":
            return `
        <div class="widget-header">
        <b><h1>Friend</h1></b>
        <button class="widget-close" onclick="removeWidget(this)">×</button>
        </div>
          <img src="casey.jpg" alt="mokey" width="470" height="454">
        
      `;
        default:
            return "<div>Invalid widget type</div>";
    }
}

window.test = function () {
    const widgetSelect = document.getElementById("widget");
    const selectedWidget = widgetSelect.value; // Gets the selected widget type (ac, cc, os, or cpni)

    // Create widget configuration
    const widgetConfig = {
        w: 3,
        h: 3,
        id: `widget-${selectedWidget}`,
        minW: 2,
        minH: 3,
    };

    if (!grid) {
      console.error('Grid not initialized yet.');
      return;
    }

    // Add the widget to the grid and get the element
    const el = grid.addWidget(widgetConfig);

    // Get the content div and set its HTML
    const content = el.querySelector(".grid-stack-item-content");
    content.innerHTML = getWidgetContent(selectedWidget);
    
    // If it's the urgents widget, populate the gateway name
    if (selectedWidget === 'urgents') {
        updateUrgentsGateway();
    }
};

// Dashboard loading function
window.loadDashboard = function(role) {
    // Hide role selection and show dashboard
    document.getElementById('role-selection').style.display = 'none';
    document.getElementById('dashboard-container').style.display = 'block';
    
    // Set the dashboard title based on role
    const dashboardTitle = document.getElementById('dashboard-title');
    dashboardTitle.textContent = role === 'tech' ? 'Tech Dashboard' : 'CS Dashboard';
    
    // Add static log widget
    if (grid) {
        const logConfig = {
            x: 0,
            y: 0,
            w: 3,
            h: 4,
            id: 'widget-log',
            minW: 2,
            minH: 3,
            locked: false
        };
        
        const logWidget = grid.addWidget(logConfig);
        const content = logWidget.querySelector(".grid-stack-item-content");
        content.innerHTML = getWidgetContent('log');
        
        // Add demo widgets
        setTimeout(() => {
            // Add Account Info widget
            const acConfig = {
                x: 3,
                y: 0,
                w: 3,
                h: 3,
                id: 'widget-ac-demo',
                minW: 2,
                minH: 3
            };
            const acWidget = grid.addWidget(acConfig);
            acWidget.querySelector(".grid-stack-item-content").innerHTML = getWidgetContent('ac');
            
            // Add Calix Cloud widget
            const ccConfig = {
                x: 6,
                y: 0,
                w: 3,
                h: 3,
                id: 'widget-cc-demo',
                minW: 2,
                minH: 3
            };
            const ccWidget = grid.addWidget(ccConfig);
            ccWidget.querySelector(".grid-stack-item-content").innerHTML = getWidgetContent('cc');
            
            // Add CPNI widget
            const cpniConfig = {
                x: 9,
                y: 0,
                w: 3,
                h: 3,
                id: 'widget-cpni-demo',
                minW: 2,
                minH: 3
            };
            const cpniWidget = grid.addWidget(cpniConfig);
            cpniWidget.querySelector(".grid-stack-item-content").innerHTML = getWidgetContent('cpni');
            
            // Add Urgents widget
            const urgentsConfig = {
                x: 0,
                y: 4,
                w: 3,
                h: 3,
                id: 'widget-urgents-demo',
                minW: 2,
                minH: 3
            };
            const urgentsWidget = grid.addWidget(urgentsConfig);
            urgentsWidget.querySelector(".grid-stack-item-content").innerHTML = getWidgetContent('urgents');
            updateUrgentsGateway();
            
            // Add log entries
            logAction('Account Info for SMITH AMBER loaded successfully');
            logAction('CC for SMITH AMBER loaded successfully');
            logAction('CPNI for SMITH AMBER loaded successfully');
        }, 100);
    }
}

// Function to go back to role selection
window.goBack = function() {
    // Remove all widgets from the grid
    grid.removeAll();
    
    // Hide dashboard and show role selection
    document.getElementById('dashboard-container').style.display = 'none';
    document.getElementById('role-selection').style.display = 'flex';
}

// INITIALIZE GRIDSTACK with fixed height for vertical resizing
document.addEventListener('DOMContentLoaded', () => {
  const GridStackLib = window.GridStack || (typeof GridStack !== 'undefined' && GridStack);
  if (!GridStackLib) {
    console.error('GridStack library not found on window. Make sure the UMD script is included before this module.');
    return;
  }

  grid = GridStackLib.init({
    float: true, // allow floating
    minRow: 1,
    margin: 5,
    resizable: {
      handles: "e, se, s, sw, w",
    },
  });
  
  // Add listener for gateway changes
  const gatewaySelect = document.getElementById('gateways');
  if (gatewaySelect) {
    gatewaySelect.addEventListener('change', updateUrgentsGateway);
  }
});

// No initial widgets - they will be added by user selection

// Function to remove a widget when the close button is clicked
window.removeWidget = function (closeButton) {
    const gridItem = closeButton.closest(".grid-stack-item");
    grid.removeWidget(gridItem);
};

window.copyToClipboard = function() {
    // Get the text field
    var copyText = document.getElementById("noteArea");

    // Select the text field
    copyText.select();
    copyText.setSelectionRange(0, 99999); // For mobile devices

    // Copy the text inside the text field
    navigator.clipboard.writeText(copyText.value);
}

window.sendUrgentPost = function() {
    const gateway = document.getElementById("urgent-gateway").value;
    const htmlContent = document.getElementById("urgentHtmlArea").value;
    
    console.log("Sending urgent post to gateway:", gateway);
    console.log("HTML Content:", htmlContent);
    
    logAction("Send Urgent Post", `Gateway: ${gateway}`);
    // Add your send logic here
    // For now, just logging to console
}

// Function to log actions
window.logAction = function(action, details = '') {
    const logEntries = document.getElementById('log-entries');
    if (!logEntries) return;
    
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    logEntry.innerHTML = `<span class="log-time">[${timestamp}]</span> <span class="log-action">${action}</span>${details ? `: ${details}` : ''}`;
    
    // Add to top of log
    logEntries.insertBefore(logEntry, logEntries.firstChild);
}

// Function to copy entire log
window.copyLog = function() {
    const logEntries = document.getElementById('log-entries');
    if (!logEntries) return;
    
    const entries = logEntries.querySelectorAll('.log-entry');
    let logText = '';
    
    // Iterate in reverse to get chronological order (oldest to newest)
    for (let i = entries.length - 1; i >= 0; i--) {
        logText += entries[i].textContent + '\n';
    }
    
    navigator.clipboard.writeText(logText).then(() => {
        logAction('Copy Log', 'Troubleshooting Log copied to clipboard');
    });
}

// Function to clear the log
window.clearLog = function() {
    const logEntries = document.getElementById('log-entries');
    if (!logEntries) return;
    
    logEntries.innerHTML = '';
}

// Function to update the gateway name in urgents widget
window.updateUrgentsGateway = function() {
    const gatewaySelect = document.getElementById('gateways');
    const urgentsGatewaySpan = document.getElementById('urgents-gateway');
    
    if (gatewaySelect && urgentsGatewaySpan) {
        const selectedOption = gatewaySelect.options[gatewaySelect.selectedIndex];
        urgentsGatewaySpan.textContent = selectedOption.text;
    }
}
