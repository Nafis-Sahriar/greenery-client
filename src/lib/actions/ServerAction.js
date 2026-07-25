"use server";

const DRF_BASE_URL = process.env.NEXT_PUBLIC_DRF_API_URL;

export async function submitUserQuery(prevState, formData) {
  const payload = {
    full_name: formData.get("full_name") || "",
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    subject: formData.get("subject") || "General Query",
    message: formData.get("message"),
  };

  console.log("Submitting user query:", payload);

  if (!payload.email || !payload.message) {
    return {
      success: false,
      message: "Please fill out all required fields (Email and Message).",
    };
  }

  // Mock mode
  if (!DRF_BASE_URL) {
    return {
      success: false,
      message: "Sorry, We could not send your message, there is something wrong with the server. Please try again later.",
    };
  }

  try {
    const res = await fetch(`${DRF_BASE_URL}/api/contact/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message:
          data.email?.[0] ||
          data.message?.[0] ||
          data.detail ||
          "Failed to submit your message.",
      };
    }

    return {
      success: true,
      message: "Thank you! Your message has been sent successfully.",
    };
  } catch {
    return {
      success: false,
      message: "Network error occurred while sending your message.",
    };
  }
}