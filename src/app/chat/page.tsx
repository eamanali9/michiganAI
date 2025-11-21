"use client";

import { useEffect } from "react";

export default function ChatPage() {
  useEffect(() => {
    // Inject configuration into window
    (window as any).wxOConfiguration = {
      orchestrationID:
        "3a1779a8bfc44b929f413c41e25fdc26_4554f1d3-1107-40e4-ad28-bdaa683ad1d9",
      hostURL: "https://au-syd.watson-orchestrate.cloud.ibm.com",
      rootElementID: "root",
      deploymentPlatform: "ibmcloud",
      crn: "crn:v1:bluemix:public:watsonx-orchestrate:au-syd:a/3a1779a8bfc44b929f413c41e25fdc26:4554f1d3-1107-40e4-ad28-bdaa683ad1d9::",
      chatOptions: {
        agentId: "01162a3e-6480-4866-befe-75a9126d77e4",
        agentEnvironmentId: "2112ba30-2dd5-4202-bd87-c08752fb5596",
      },
    };

    // Load IBM widget script
    const script = document.createElement("script");
    script.src = `${(window as any).wxOConfiguration.hostURL}/wxochat/wxoLoader.js?embed=true`;
    script.onload = () => {
      (window as any).wxoLoader?.init();
    };
    document.head.appendChild(script);
  }, []);

  return (
    <div style={{ height: "100vh", width: "100%", padding: 20 }}>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        IBM Watsonx Chat
      </h1>

      {/* IBM injects its widget here */}
      <div id="root"></div>
    </div>
  );
}
