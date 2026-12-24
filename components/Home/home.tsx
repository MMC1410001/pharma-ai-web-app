"use client";

import React, { useEffect, useState } from "react";
import {
  Zap,
  MessageCircle,
  Database,
  ChevronDown,
  Download,
  RefreshCw,
  Filter,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  FileText,
  Play,
  X,
  Upload,
  Calendar,
  Send,
  Mic,
  Settings,
  User,
  Signal,
  ChevronUp,
} from "lucide-react";
import {
  summaryData,
  faqsData,
  productSignalsData,
  secondRowFaqs,
  trendingSignals,
} from "@/components/dta/data";
import Sidebar from "@/components/Sidebr";
import { ViewType } from "@/lib/types";
import Dashboard from "@/components/Signals/Dashboard";
import ProductDetailPage from "@/components/Signals/ProductDetailPage";
import AudioLogs from "@/components/AudioLogs/AudioLogs";
import Header from "../Header";

type DetailTab = "insights" | "faqs" | "recordings";
type AudioModal = "upload" | "transcript" | null;

export default function PharmaAIDashboard() {
  const [detailActiveTab, setDetailActiveTab] = useState("insights");

  const [currentView, setCurrentView] = useState<ViewType>("dashboard");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      type: "bot",
      message: "Hello! I'm your PharmaAI assistant. How can I help you today?",
    },
    {
      id: 2,
      type: "user",
      message: "What are the latest trends for ACMECAL-D?",
    },
    {
      id: 3,
      type: "bot",
      message:
        "Based on recent data, ACMECAL-D shows positive trends with 12% increase in prescriptions this month. Key insights include improved patient feedback and competitive pricing strategy.",
    },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleProductClick = (product: any) => {
    console.log(product?.name);
    setSelectedProduct(product.name);
    setCurrentView("product-detail");
    setDetailActiveTab("insights");
  };

  const handleBackToDashboard = () => {
    setCurrentView("dashboard");
    setSelectedProduct(null);
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages([
        ...chatMessages,
        {
          id: chatMessages.length + 1,
          type: "user",
          message: newMessage,
        },
      ]);
      setNewMessage("");

      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            type: "bot",
            message:
              "Thank you for your question. I'm analyzing the data and will provide insights shortly.",
          },
        ]);
      }, 1000);
    }
  };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  useEffect(() => {
    if(window.innerWidth < 768) {
      setMobileMenuOpen(true)
    }
    }, [currentView])


  return (
    <div className="flex h-screen bg-gray-100">
      {mobileMenuOpen ? <Header currentView={currentView} setCurrentView={setCurrentView} />:
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />}
      {currentView === "dashboard" && (
        <Dashboard onProductClick={handleProductClick} />
      )}
      {currentView === "product-detail" && (
        <ProductDetailPage
          selectedProduct={selectedProduct}
          onBackToDashboard={handleBackToDashboard}
        />
      )}
      {currentView === "audio-logs" && <AudioLogs />}
      {/* {currentView === 'chat' && <ChatAssistantPage />} */}
    </div>
  );
}
