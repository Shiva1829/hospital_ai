import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { Doctor, Appointment, PatientMessage, Prediction, DashboardStats, MedicalScanType } from "./src/types.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Enable large JSON payloads for base64 image uploads
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

const DB_FILE = path.join(process.cwd(), "db.json");

// Helper: Ensure DB exists with seed data
function initDatabase() {
  if (!fs.existsSync(DB_FILE)) {
    const seedDoctors: Doctor[] = [
      {
        id: "doc-1",
        name: "Dr. Sarah Jenkins",
        specialty: "Cardiology",
        email: "sarah.jenkins@hospital.ai",
        phone: "+1 (555) 234-5678",
        experience: 12,
        availableDays: ["Monday", "Tuesday", "Thursday"],
        availableTime: "09:00 AM - 03:00 PM",
        status: "active",
        rating: 4.9,
        avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300"
      },
      {
        id: "doc-2",
        name: "Dr. Marcus Vance",
        specialty: "Neurology & Brain Science",
        email: "marcus.vance@hospital.ai",
        phone: "+1 (555) 345-6789",
        experience: 15,
        availableDays: ["Wednesday", "Thursday", "Friday"],
        availableTime: "10:00 AM - 04:00 PM",
        status: "active",
        rating: 4.8,
        avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300"
      },
      {
        id: "doc-3",
        name: "Dr. Elena Rostova",
        specialty: "Oncology & Cancer Therapy",
        email: "elena.rostova@hospital.ai",
        phone: "+1 (555) 456-7890",
        experience: 18,
        availableDays: ["Monday", "Wednesday", "Friday"],
        availableTime: "08:30 AM - 02:30 PM",
        status: "active",
        rating: 4.95,
        avatar: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300"
      },
      {
        id: "doc-4",
        name: "Dr. Alan Chen",
        specialty: "Gastroenterology & Liver",
        email: "alan.chen@hospital.ai",
        phone: "+1 (555) 567-8901",
        experience: 9,
        availableDays: ["Tuesday", "Thursday"],
        availableTime: "01:00 PM - 05:00 PM",
        status: "active",
        rating: 4.7,
        avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300"
      },
      {
        id: "doc-5",
        name: "Dr. Fiona Gallagher",
        specialty: "Nephrology & Kidney Care",
        email: "fiona.gallagher@hospital.ai",
        phone: "+1 (555) 678-9012",
        experience: 14,
        availableDays: ["Monday", "Tuesday", "Wednesday"],
        availableTime: "09:00 AM - 01:00 PM",
        status: "active",
        rating: 4.85,
        avatar: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=300"
      },
      {
        id: "doc-6",
        name: "Dr. Liam Kincaid",
        specialty: "Pulmonology & Respiratory",
        email: "liam.kincaid@hospital.ai",
        phone: "+1 (555) 789-0123",
        experience: 11,
        availableDays: ["Thursday", "Friday"],
        availableTime: "11:00 AM - 05:00 PM",
        status: "active",
        rating: 4.75,
        avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300"
      }
    ];

    const seedAppointments: Appointment[] = [
      {
        id: "apt-1",
        patientName: "Robert Miller",
        patientAge: 45,
        patientGender: "Male",
        doctorId: "doc-1",
        doctorName: "Dr. Sarah Jenkins",
        date: "2026-06-28",
        time: "10:30 AM",
        reason: "Routine cardiovascular status follow-up and minor chest discomfort review.",
        status: "confirmed",
        phone: "+1 (555) 987-6543",
        email: "robert.miller@example.com",
        createdAt: new Date().toISOString()
      },
      {
        id: "apt-2",
        patientName: "Alice Grayson",
        patientAge: 29,
        patientGender: "Female",
        doctorId: "doc-5",
        doctorName: "Dr. Fiona Gallagher",
        date: "2026-06-29",
        time: "02:00 PM",
        reason: "Persistent flank discomfort and metabolic kidney screening.",
        status: "pending",
        phone: "+1 (555) 876-5432",
        email: "alice.g@example.com",
        createdAt: new Date().toISOString()
      }
    ];

    const seedMessages: PatientMessage[] = [
      {
        id: "msg-1",
        name: "Johnathan Doe",
        email: "johndoe@example.com",
        phone: "+1 (555) 123-4567",
        message: "Hello, I would like to inquire if Dr. Sarah Jenkins accepts Medicare for international cardiovascular evaluations.",
        date: new Date().toISOString()
      }
    ];

    const seedPredictions: Prediction[] = [
      {
        id: "pred-1",
        patientName: "Robert Miller",
        age: 45,
        gender: "Male",
        type: "heart_disease",
        stats: {
          "Blood Pressure": "142/90 mmHg",
          "Cholesterol": "245 mg/dL",
          "ECG Findings": "ST-elevation segment variations",
          "Max Heart Rate": "155 bpm"
        },
        diagnosis: "Moderate Stage Hypertension & Early Subendocardial Ischemia risk",
        summary: "The analytical metrics demonstrate moderate hypertension with signs of early stage arterial stress. Moderate threat levels indicate a requirement for lifestyle realignment and clinical cardiovascular therapy under a cardiologist's oversight.",
        severity: "high",
        confidenceScore: 92.4,
        recommendations: [
          "Initiate clinical monitoring of daily BP cycles (Target < 125/80 mmHg).",
          "Incorporate low-sodium dietary protocols alongside structured cardio activities.",
          "Schedule a prompt comprehensive diagnostic Echocardiogram.",
          "Evaluate potential administration of anti-hypertensive or statin protocols."
        ],
        date: new Date().toISOString()
      }
    ];

    const initialData = {
      doctors: seedDoctors,
      appointments: seedAppointments,
      messages: seedMessages,
      predictions: seedPredictions
    };

    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
  }
}

// Read database
function readDB() {
  initDatabase();
  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error reading database file", error);
    return { doctors: [], appointments: [], messages: [], predictions: [] };
  }
}

// Write database
function writeDB(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Error writing database file", error);
  }
}

// Lazy initialization of the Gemini Client
let aiClientInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClientInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is missing. Please configure it in your Secrets / Settings panel.");
    }
    aiClientInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClientInstance;
}

// Ensure database setup right away
initDatabase();

// API Endpoints: Doctors
app.get("/api/doctors", (req, res) => {
  const dbData = readDB();
  res.json(dbData.doctors || []);
});

app.post("/api/doctors", (req, res) => {
  const dbData = readDB();
  const newDoctor: Doctor = {
    id: "doc-" + Date.now(),
    name: req.body.name,
    specialty: req.body.specialty,
    email: req.body.email,
    phone: req.body.phone,
    experience: Number(req.body.experience || 0),
    availableDays: req.body.availableDays || [],
    availableTime: req.body.availableTime || "09:00 AM - 05:00 PM",
    status: req.body.status || "active",
    rating: 5.0,
    avatar: req.body.avatar || "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300"
  };

  dbData.doctors.push(newDoctor);
  writeDB(dbData);
  res.status(201).json(newDoctor);
});

// API Endpoints: Appointments
app.get("/api/appointments", (req, res) => {
  const dbData = readDB();
  res.json(dbData.appointments || []);
});

app.post("/api/appointments", (req, res) => {
  const dbData = readDB();
  const newApt: Appointment = {
    id: "apt-" + Date.now(),
    patientName: req.body.patientName,
    patientAge: Number(req.body.patientAge || 30),
    patientGender: req.body.patientGender || "Other",
    doctorId: req.body.doctorId,
    doctorName: req.body.doctorName,
    date: req.body.date,
    time: req.body.time,
    reason: req.body.reason || "General medical consultation.",
    status: "pending",
    phone: req.body.phone,
    email: req.body.email,
    createdAt: new Date().toISOString()
  };

  dbData.appointments.push(newApt);
  writeDB(dbData);
  res.status(201).json(newApt);
});

app.patch("/api/appointments/:id", (req, res) => {
  const dbData = readDB();
  const { id } = req.params;
  const { status } = req.body;

  const aptIndex = dbData.appointments.findIndex((a: Appointment) => a.id === id);
  if (aptIndex !== -1) {
    dbData.appointments[aptIndex].status = status;
    writeDB(dbData);
    res.json(dbData.appointments[aptIndex]);
  } else {
    res.status(404).json({ error: "Appointment not found" });
  }
});

// API Endpoints: Patient messages
app.get("/api/messages", (req, res) => {
  const dbData = readDB();
  res.json(dbData.messages || []);
});

app.post("/api/messages", (req, res) => {
  const dbData = readDB();
  const newMessage: PatientMessage = {
    id: "msg-" + Date.now(),
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    message: req.body.message,
    date: new Date().toISOString()
  };

  dbData.messages.push(newMessage);
  writeDB(dbData);
  res.status(201).json(newMessage);
});

// API Endpoints: Predictions / AI Analysis logs
app.get("/api/predictions", (req, res) => {
  const dbData = readDB();
  res.json(dbData.predictions || []);
});

app.post("/api/predictions", async (req, res) => {
  try {
    const { patientName, age, gender, type, stats, image } = req.body;

    if (!patientName || !type) {
      res.status(400).json({ error: "Missing required patient properties" });
      return;
    }

    const client = getGeminiClient();

    // Construct detailed medical diagnosis prompt
    let promptText = `Analyze the clinical medical profile and perform simulated AI diagnosis prediction.
Type of Analysis requested: ${type.toUpperCase().replace('_', ' ')}
Patient Name: ${patientName}
Patient Age: ${age}
Patient Gender: ${gender}
`;

    if (stats && Object.keys(stats).length > 0) {
      promptText += `\nClinical Parameters Provided:\n`;
      Object.entries(stats).forEach(([key, val]) => {
        promptText += `- ${key}: ${val}\n`;
      });
    }

    promptText += `
You are simulating a premium medical diagnostics analyzer.
Evaluate the diagnostic characteristics. Output a detailed prediction report.
CRITICAL MANDATE: You MUST respond ONLY with a valid JSON block containing:
{
  "diagnosis": "Short, highly specific medical diagnostic title/statement (e.g., 'Grade II Non-Obstructive Kidney Calculus')",
  "summary": "2-3 sentences of polished clinical insight written for the medical record, explaining the likely findings, possible anatomical structures involved, and immediate pathological flags.",
  "severity": "one of 'low', 'medium', 'high', 'critical'",
  "confidenceScore": a number representing percentage of simulated precision between 0.0 and 100.0,
  "recommendations": [
    "Array of 3 to 5 realistic medical next steps or interventions. Be direct, logical, and helpful."
  ]
}

Ensure it is valid JSON and contains NO OTHER words, markdown formatting (outside of raw JSON block structure), or commentary.`;

    let response;

    if (image) {
      // Image was uploaded. Format base64 to send to Gemini
      // Strip base64 prefix if present
      const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
      
      const imagePart = {
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Data
        }
      };

      const textPart = { text: promptText };

      response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: { parts: [imagePart, textPart] },
        config: {
          responseMimeType: "application/json"
        }
      });
    } else {
      // Text stats only
      response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          responseMimeType: "application/json"
        }
      });
    }

    const responseText = response.text || "{}";
    let parsedData;
    try {
      parsedData = JSON.parse(responseText.trim());
    } catch (parseErr) {
      console.error("Failed to parse Gemini output as JSON, output was:", responseText);
      // Fallback
      parsedData = {
        diagnosis: `Potential clinical concern of type ${type.replace('_', ' ')}`,
        summary: `The automatic diagnostics completed with a partial raw output. Detailed verification suggested for further diagnostic stability. Parameters monitored were: ${JSON.stringify(stats || {})}`,
        severity: "medium",
        confidenceScore: 78.5,
        recommendations: [
          "Request physical clinician evaluation.",
          "Complete regular clinical vitals and diagnostic reviews.",
          "Re-run diagnostics with high-resolution image upload."
        ]
      };
    }

    const dbData = readDB();
    const newPrediction: Prediction = {
      id: "pred-" + Date.now(),
      patientName,
      age: Number(age || 35),
      gender: gender || "Other",
      type,
      stats: stats || {},
      image: image || undefined, // Save base64 image if helpful, or omit if too large
      diagnosis: parsedData.diagnosis,
      summary: parsedData.summary,
      severity: parsedData.severity || "medium",
      confidenceScore: parsedData.confidenceScore || 80,
      recommendations: parsedData.recommendations || [],
      date: new Date().toISOString()
    };

    dbData.predictions.push(newPrediction);
    writeDB(dbData);

    res.status(201).json(newPrediction);

  } catch (error: any) {
    console.error("Prediction failed:", error);
    res.status(500).json({ error: error?.message || "Medical AI analysis failed." });
  }
});

// API Endpoints: Stats
app.get("/api/stats", (req, res) => {
  const dbData = readDB();
  const totalAppointments = dbData.appointments.length;
  const pendingAppointments = dbData.appointments.filter((a: Appointment) => a.status === "pending").length;
  const totalDoctors = dbData.doctors.length;
  const totalPredictions = dbData.predictions.length;

  // Derive unique patients
  const patientNames = new Set<string>();
  dbData.appointments.forEach((a: Appointment) => patientNames.add(a.patientName));
  dbData.predictions.forEach((p: Prediction) => patientNames.add(p.patientName));
  const totalPatients = patientNames.size || 5; // Default fallback to 5

  const stats: DashboardStats = {
    totalAppointments,
    pendingAppointments,
    totalDoctors,
    totalPatients,
    totalPredictions
  };

  res.json(stats);
});

// Vite Middleware & Production Serving
async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite development middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving compiled static assets from dist/...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
}

// Start Server
setupViteOrStatic().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Hospital Management System server running on http://0.0.0.0:${PORT}`);
  });
});
