// Data from the application_data_json
const applicationData = {
  modelComparison: [
    { model: "Gradient Boosting", accuracy: 0.672, precision: 0.6841, recall: 0.672, f1Score: 0.6679 },
    { model: "Random Forest", accuracy: 0.648, precision: 0.6489, recall: 0.648, f1Score: 0.6223 },
    { model: "Decision Tree", accuracy: 0.624, precision: 0.6205, recall: 0.624, f1Score: 0.6133 },
    { model: "K-Nearest Neighbors", accuracy: 0.560, precision: 0.4874, recall: 0.560, f1Score: 0.5145 }
  ],
  
  featureImportance: [
    { feature: "Weather", importance: 0.1477 },
    { feature: "Speed_Limit", importance: 0.1456 },
    { feature: "Light_Condition", importance: 0.1138 },
    { feature: "Alcohol_Involved", importance: 0.0959 },
    { feature: "Road_Condition", importance: 0.0822 },
    { feature: "Driver_Age", importance: 0.0760 },
    { feature: "Driver_Experience", importance: 0.0726 },
    { feature: "Day", importance: 0.0557 },
    { feature: "Month", importance: 0.0543 },
    { feature: "Number_of_Vehicles", importance: 0.0476 }
  ],
  
  datasetStats: {
    totalRecords: 500,
    totalFeatures: 16,
    severityDistribution: {
      Minor: 259,
      Moderate: 176,
      Severe: 65
    },
    weatherDistribution: {
      Clear: 263,
      Rainy: 127,
      Foggy: 65,
      Snowy: 45
    },
    alcoholStats: {
      NoAlcohol: 440,
      WithAlcohol: 60
    }
  },
  
  edaInsights: {
    weatherImpact: {
      Clear: { total: 263, minor: 159, moderate: 82, severe: 22, severePercentage: 8.4 },
      Rainy: { total: 127, minor: 78, moderate: 36, severe: 13, severePercentage: 10.2 },
      Foggy: { total: 65, minor: 16, moderate: 37, severe: 12, severePercentage: 18.5 },
      Snowy: { total: 45, minor: 6, moderate: 21, severe: 18, severePercentage: 40.0 }
    },
    
    alcoholImpact: {
      withoutAlcohol: { total: 440, severePercentage: 8.2, severeCount: 36 },
      withAlcohol: { total: 60, severePercentage: 48.3, severeCount: 29 }
    },
    
    speedAnalysis: {
      Minor: 52.9,
      Moderate: 64.6,
      Severe: 80.6
    },
    
    timeAnalysis: {
      Morning: { total: 122, severe: 18, severePercentage: 14.8 },
      Afternoon: { total: 108, severe: 11, severePercentage: 10.2 },
      Evening: { total: 122, severe: 18, severePercentage: 14.8 },
      Night: { total: 148, severe: 18, severePercentage: 12.2 }
    }
  },
  
  confusionMatrix: {
    actualMinor: [52, 13, 0],
    actualModerate: [18, 25, 1],
    actualSevere: [1, 8, 7]
  }
};

// Sample dataset for table display
const sampleData = [
  { id: "ACC001", date: "2024-01-15", time: "14:30", weather: "Clear", roadType: "Highway", speedLimit: 80, alcohol: "No", severity: "Minor" },
  { id: "ACC002", date: "2024-01-16", time: "22:15", weather: "Rainy", roadType: "City_Road", speedLimit: 50, alcohol: "Yes", severity: "Severe" },
  { id: "ACC003", date: "2024-01-17", time: "08:45", weather: "Foggy", roadType: "Rural_Road", speedLimit: 60, alcohol: "No", severity: "Moderate" },
  { id: "ACC004", date: "2024-01-18", time: "19:20", weather: "Snowy", roadType: "Highway", speedLimit: 100, alcohol: "Yes", severity: "Severe" },
  { id: "ACC005", date: "2024-01-19", time: "11:00", weather: "Clear", roadType: "City_Road", speedLimit: 40, alcohol: "No", severity: "Minor" },
  { id: "ACC006", date: "2024-01-20", time: "16:30", weather: "Rainy", roadType: "Rural_Road", speedLimit: 70, alcohol: "No", severity: "Moderate" },
  { id: "ACC007", date: "2024-01-21", time: "23:45", weather: "Clear", roadType: "Highway", speedLimit: 80, alcohol: "Yes", severity: "Moderate" },
  { id: "ACC008", date: "2024-01-22", time: "07:15", weather: "Foggy", roadType: "City_Road", speedLimit: 30, alcohol: "No", severity: "Minor" },
  { id: "ACC009", date: "2024-01-23", time: "20:00", weather: "Snowy", roadType: "Rural_Road", speedLimit: 60, alcohol: "No", severity: "Severe" },
  { id: "ACC010", date: "2024-01-24", time: "12:30", weather: "Clear", roadType: "Highway", speedLimit: 90, alcohol: "No", severity: "Minor" },
  { id: "ACC011", date: "2024-01-25", time: "18:45", weather: "Rainy", roadType: "City_Road", speedLimit: 50, alcohol: "Yes", severity: "Severe" },
  { id: "ACC012", date: "2024-01-26", time: "09:20", weather: "Clear", roadType: "Rural_Road", speedLimit: 80, alcohol: "No", severity: "Moderate" },
  { id: "ACC013", date: "2024-01-27", time: "21:15", weather: "Foggy", roadType: "Highway", speedLimit: 70, alcohol: "No", severity: "Moderate" },
  { id: "ACC014", date: "2024-01-28", time: "06:00", weather: "Snowy", roadType: "City_Road", speedLimit: 40, alcohol: "Yes", severity: "Severe" },
  { id: "ACC015", date: "2024-01-29", time: "15:30", weather: "Clear", roadType: "Rural_Road", speedLimit: 60, alcohol: "No", severity: "Minor" },
  { id: "ACC016", date: "2024-01-30", time: "17:45", weather: "Rainy", roadType: "Highway", speedLimit: 100, alcohol: "No", severity: "Moderate" },
  { id: "ACC017", date: "2024-01-31", time: "22:30", weather: "Clear", roadType: "City_Road", speedLimit: 50, alcohol: "Yes", severity: "Severe" },
  { id: "ACC018", date: "2024-02-01", time: "10:15", weather: "Foggy", roadType: "Rural_Road", speedLimit: 70, alcohol: "No", severity: "Minor" },
  { id: "ACC019", date: "2024-02-02", time: "19:00", weather: "Snowy", roadType: "Highway", speedLimit: 80, alcohol: "No", severity: "Severe" },
  { id: "ACC020", date: "2024-02-03", time: "13:45", weather: "Clear", roadType: "City_Road", speedLimit: 30, alcohol: "No", severity: "Minor" }
];

// Chart colors matching design system
const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

// Global variables to store chart instances
let charts = {};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  initializeNavigation();
  initializeDataTable();
  initializeModelsTable();
  initializePredictionForm();
  
  // Initialize charts after a short delay to ensure DOM is ready
  setTimeout(() => {
    initializeAllCharts();
  }, 100);
});

// Navigation functionality
function initializeNavigation() {
  const navButtons = document.querySelectorAll('.nav__btn');
  const tabs = document.querySelectorAll('.tab');
  
  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');
      
      // Remove active class from all buttons and tabs
      navButtons.forEach(btn => btn.classList.remove('nav__btn--active'));
      tabs.forEach(tab => tab.classList.remove('tab--active'));
      
      // Add active class to clicked button and corresponding tab
      button.classList.add('nav__btn--active');
      const activeTab = document.getElementById(`tab-${tabId}`);
      if (activeTab) {
        activeTab.classList.add('tab--active');
        
        // Initialize charts for the active tab
        initializeChartsForTab(tabId);
      }
    });
  });
}

// Initialize data table
function initializeDataTable() {
  const tbody = document.getElementById('sampleDataBody');
  if (!tbody) return;
  
  sampleData.forEach(record => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${record.id}</td>
      <td>${record.date}</td>
      <td>${record.time}</td>
      <td>${record.weather}</td>
      <td>${record.roadType}</td>
      <td>${record.speedLimit}</td>
      <td>${record.alcohol}</td>
      <td><span class="status status--${getSeverityClass(record.severity)}">${record.severity}</span></td>
    `;
    tbody.appendChild(row);
  });
}

// Initialize models comparison table
function initializeModelsTable() {
  const tbody = document.getElementById('modelsTableBody');
  if (!tbody) return;
  
  applicationData.modelComparison.forEach((model, index) => {
    const row = document.createElement('tr');
    if (index === 0) { // Best model (Gradient Boosting)
      row.classList.add('best-model');
    }
    
    row.innerHTML = `
      <td>${model.model}${index === 0 ? ' 🏆' : ''}</td>
      <td>${(model.accuracy * 100).toFixed(1)}%</td>
      <td>${(model.precision * 100).toFixed(1)}%</td>
      <td>${(model.recall * 100).toFixed(1)}%</td>
      <td>${(model.f1Score * 100).toFixed(1)}%</td>
    `;
    tbody.appendChild(row);
  });
}

// Initialize prediction form
function initializePredictionForm() {
  const form = document.getElementById('predictionForm');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(form);
    const inputData = {};
    for (let [key, value] of formData.entries()) {
      inputData[key] = value;
    }
    
    // Predict severity
    const prediction = predictSeverity(inputData);
    
    // Display result
    displayPredictionResult(prediction);
  });
}

// Simplified prediction logic based on feature importance
function predictSeverity(inputData) {
  let riskScore = 0;
  let riskFactors = [];
  
  // Weather impact (highest importance: 14.77%)
  switch(inputData.weather) {
    case 'Snowy':
      riskScore += 40;
      riskFactors.push('Snowy weather conditions significantly increase risk');
      break;
    case 'Foggy':
      riskScore += 25;
      riskFactors.push('Foggy conditions reduce visibility');
      break;
    case 'Rainy':
      riskScore += 15;
      riskFactors.push('Wet road conditions');
      break;
    case 'Clear':
      riskScore += 5;
      break;
  }
  
  // Speed limit impact (second highest: 14.56%)
  const speedLimit = parseInt(inputData.speedLimit);
  if (speedLimit >= 80) {
    riskScore += 25;
    riskFactors.push('High speed limit increases accident severity');
  } else if (speedLimit >= 60) {
    riskScore += 15;
  } else if (speedLimit >= 40) {
    riskScore += 8;
  }
  
  // Light condition impact (11.38%)
  switch(inputData.lightCondition) {
    case 'Dark':
      riskScore += 15;
      riskFactors.push('Dark conditions reduce visibility');
      break;
    case 'Dawn_Dusk':
      riskScore += 10;
      riskFactors.push('Dawn/Dusk lighting conditions');
      break;
    case 'Daylight':
      riskScore += 2;
      break;
  }
  
  // Alcohol impact (9.59%)
  if (inputData.alcohol === 'Yes') {
    riskScore += 30;
    riskFactors.push('Alcohol involvement dramatically increases severe accident risk (6x higher)');
  }
  
  // Road condition impact (8.22%)
  switch(inputData.roadCondition) {
    case 'Icy':
      riskScore += 20;
      riskFactors.push('Icy road conditions are extremely dangerous');
      break;
    case 'Wet':
      riskScore += 10;
      riskFactors.push('Wet road surfaces reduce traction');
      break;
    case 'Dry':
      riskScore += 2;
      break;
  }
  
  // Driver age impact (7.60%)
  const age = parseInt(inputData.driverAge);
  if (age < 25 || age > 65) {
    riskScore += 8;
    riskFactors.push('Driver age group shows higher risk patterns');
  }
  
  // Time of day impact
  if (inputData.time === 'Evening' || inputData.time === 'Night') {
    riskScore += 8;
    riskFactors.push('Evening/Night hours show higher severe accident rates');
  }
  
  // Vehicle type impact
  if (inputData.vehicleType === 'Motorcycle') {
    riskScore += 15;
    riskFactors.push('Motorcycles have higher injury severity in accidents');
  } else if (inputData.vehicleType === 'Truck') {
    riskScore += 10;
    riskFactors.push('Truck accidents tend to be more severe');
  }
  
  // Number of vehicles
  const numVehicles = parseInt(inputData.numVehicles);
  if (numVehicles > 2) {
    riskScore += 8;
    riskFactors.push('Multi-vehicle accidents often result in higher severity');
  }
  
  // Determine severity based on risk score
  let severity, confidence;
  if (riskScore >= 60) {
    severity = 'Severe';
    confidence = Math.min(85 + (riskScore - 60) * 0.3, 95);
  } else if (riskScore >= 30) {
    severity = 'Moderate';
    confidence = 70 + (riskScore - 30) * 0.5;
  } else {
    severity = 'Minor';
    confidence = 60 + (30 - riskScore) * 0.8;
  }
  
  return {
    severity,
    confidence: Math.round(confidence),
    riskFactors
  };
}

// Display prediction result
function displayPredictionResult(prediction) {
  const resultDiv = document.getElementById('predictionResult');
  const severityBadge = document.getElementById('severityBadge');
  const confidenceScore = document.getElementById('confidenceScore');
  const riskFactors = document.getElementById('riskFactors');
  
  if (!resultDiv || !severityBadge || !confidenceScore || !riskFactors) return;
  
  // Show result
  resultDiv.style.display = 'block';
  
  // Set severity badge
  severityBadge.className = `severity-badge severity-${prediction.severity.toLowerCase()}`;
  severityBadge.textContent = `${prediction.severity} Accident`;
  
  // Set confidence score
  confidenceScore.textContent = `Confidence: ${prediction.confidence}%`;
  
  // Set risk factors
  let factorsHTML = '<h4>Key Contributing Factors:</h4><ul>';
  prediction.riskFactors.forEach(factor => {
    factorsHTML += `<li>${factor}</li>`;
  });
  factorsHTML += '</ul>';
  riskFactors.innerHTML = factorsHTML;
  
  // Scroll to result
  resultDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Get severity CSS class
function getSeverityClass(severity) {
  switch(severity.toLowerCase()) {
    case 'minor': return 'success';
    case 'moderate': return 'warning';
    case 'severe': return 'error';
    default: return 'info';
  }
}

// Initialize all charts
function initializeAllCharts() {
  // Initialize charts that are immediately visible (overview tab)
  initializeChartsForTab('overview');
}

// Initialize charts for specific tab
function initializeChartsForTab(tabId) {
  switch(tabId) {
    case 'dataset':
      initializeSeverityChart();
      break;
    case 'eda':
      initializeWeatherChart();
      initializeAlcoholChart();
      initializeSpeedChart();
      initializeTimeChart();
      break;
    case 'models':
      initializeConfusionMatrixChart();
      initializeFeatureImportanceChart();
      break;
  }
}

// Severity Distribution Pie Chart
function initializeSeverityChart() {
  const canvas = document.getElementById('severityChart');
  if (!canvas) return;
  
  // Destroy existing chart if it exists
  if (charts.severityChart) {
    charts.severityChart.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  const data = applicationData.datasetStats.severityDistribution;
  
  charts.severityChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Minor (51.8%)', 'Moderate (35.2%)', 'Severe (13.0%)'],
      datasets: [{
        data: [data.Minor, data.Moderate, data.Severe],
        backgroundColor: [chartColors[0], chartColors[1], chartColors[2]],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            font: {
              size: 12
            }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((context.raw / total) * 100).toFixed(1);
              return `${context.label}: ${context.raw} (${percentage}%)`;
            }
          }
        }
      }
    }
  });
}

// Weather Impact Chart
function initializeWeatherChart() {
  const canvas = document.getElementById('weatherChart');
  if (!canvas) return;
  
  if (charts.weatherChart) {
    charts.weatherChart.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  const data = applicationData.edaInsights.weatherImpact;
  
  charts.weatherChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Clear', 'Rainy', 'Foggy', 'Snowy'],
      datasets: [{
        label: 'Severe Accident Rate (%)',
        data: [data.Clear.severePercentage, data.Rainy.severePercentage, 
               data.Foggy.severePercentage, data.Snowy.severePercentage],
        backgroundColor: [chartColors[0], chartColors[1], chartColors[2], chartColors[3]],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `Severe Rate: ${context.raw}%`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 45,
          title: {
            display: true,
            text: 'Severe Accident Rate (%)'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Weather Condition'
          }
        }
      }
    }
  });
}

// Alcohol Impact Chart
function initializeAlcoholChart() {
  const canvas = document.getElementById('alcoholChart');
  if (!canvas) return;
  
  if (charts.alcoholChart) {
    charts.alcoholChart.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  const data = applicationData.edaInsights.alcoholImpact;
  
  charts.alcoholChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Without Alcohol', 'With Alcohol'],
      datasets: [{
        label: 'Severe Accident Rate (%)',
        data: [data.withoutAlcohol.severePercentage, data.withAlcohol.severePercentage],
        backgroundColor: [chartColors[0], chartColors[2]], // Green for safe, red for dangerous
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const multiplier = context.dataIndex === 1 ? '6x higher risk' : '';
              return `Severe Rate: ${context.raw}% ${multiplier}`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 55,
          title: {
            display: true,
            text: 'Severe Accident Rate (%)'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Alcohol Involvement'
          }
        }
      }
    }
  });
}

// Speed Analysis Chart
function initializeSpeedChart() {
  const canvas = document.getElementById('speedChart');
  if (!canvas) return;
  
  if (charts.speedChart) {
    charts.speedChart.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  const data = applicationData.edaInsights.speedAnalysis;
  
  charts.speedChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Minor Accidents', 'Moderate Accidents', 'Severe Accidents'],
      datasets: [{
        label: 'Average Speed Limit (km/h)',
        data: [data.Minor, data.Moderate, data.Severe],
        backgroundColor: [chartColors[0], chartColors[1], chartColors[2]],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `Avg Speed Limit: ${context.raw} km/h`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 90,
          title: {
            display: true,
            text: 'Average Speed Limit (km/h)'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Accident Severity'
          }
        }
      }
    }
  });
}

// Time Analysis Chart
function initializeTimeChart() {
  const canvas = document.getElementById('timeChart');
  if (!canvas) return;
  
  if (charts.timeChart) {
    charts.timeChart.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  const data = applicationData.edaInsights.timeAnalysis;
  
  charts.timeChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Morning', 'Afternoon', 'Evening', 'Night'],
      datasets: [{
        label: 'Severe Accident Rate (%)',
        data: [data.Morning.severePercentage, data.Afternoon.severePercentage,
               data.Evening.severePercentage, data.Night.severePercentage],
        backgroundColor: [chartColors[4], chartColors[5], chartColors[6], chartColors[7]],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `Severe Rate: ${context.raw}%`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 16,
          title: {
            display: true,
            text: 'Severe Accident Rate (%)'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Time of Day'
          }
        }
      }
    }
  });
}

// Confusion Matrix Chart
function initializeConfusionMatrixChart() {
  const canvas = document.getElementById('confusionMatrixChart');
  if (!canvas) return;
  
  if (charts.confusionMatrixChart) {
    charts.confusionMatrixChart.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  const data = applicationData.confusionMatrix;
  
  charts.confusionMatrixChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Predicted Minor', 'Predicted Moderate', 'Predicted Severe'],
      datasets: [
        {
          label: 'Actual Minor',
          data: data.actualMinor,
          backgroundColor: chartColors[0]
        },
        {
          label: 'Actual Moderate',
          data: data.actualModerate,
          backgroundColor: chartColors[1]
        },
        {
          label: 'Actual Severe',
          data: data.actualSevere,
          backgroundColor: chartColors[2]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top'
        },
        title: {
          display: true,
          text: 'Confusion Matrix - Gradient Boosting Model'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Number of Cases'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Predicted Class'
          }
        }
      }
    }
  });
}

// Feature Importance Chart
function initializeFeatureImportanceChart() {
  const canvas = document.getElementById('featureImportanceChart');
  if (!canvas) return;
  
  if (charts.featureImportanceChart) {
    charts.featureImportanceChart.destroy();
  }
  
  const ctx = canvas.getContext('2d');
  const data = applicationData.featureImportance;
  
  charts.featureImportanceChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(item => item.feature.replace('_', ' ')),
      datasets: [{
        label: 'Feature Importance (%)',
        data: data.map(item => (item.importance * 100)),
        backgroundColor: chartColors.slice(0, data.length),
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y', // Horizontal bar chart
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `Importance: ${context.raw.toFixed(1)}%`;
            }
          }
        }
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 16,
          title: {
            display: true,
            text: 'Feature Importance (%)'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Features'
          }
        }
      }
    }
  });
}

// Utility function to format numbers
function formatNumber(num, decimals = 1) {
  return parseFloat(num).toFixed(decimals);
}

// Utility function to capitalize first letter
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Export functions for potential use
window.roadAccidentAnalysis = {
  initializeNavigation,
  initializeAllCharts,
  predictSeverity,
  displayPredictionResult
};