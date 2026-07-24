import mockCurriculum from "@/mock/curriculumMock.json";
import mockFutureCourses from "@/mock/futureCoursesMock.json";
import mockPartners from "@/mock/partnersMock.json";
import mockTestimonials from "@/mock/testimonialsMock.json";
import mockFAQs from "@/mock/faqMock.json";
import mockProgress from "@/mock/progressMock.json";
import mockGallery from "@/mock/galleryMock.json";
import mockFlagship from "@/mock/flagshipMock.json";

const DRF_BASE_URL = process.env.NEXT_PUBLIC_DRF_API_URL;

// 1. Curriculum
export async function getCurriculum(featuredOnly = false) {
  // Mock data
  if (!DRF_BASE_URL) {
    if (featuredOnly) {
      return mockCurriculum.filter((item) => item.is_featured).slice(0, 4);
    }

    return mockCurriculum;
  }

  // Backend
  const res = await fetch(`${DRF_BASE_URL}/api/curriculum/`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch curriculum.");
  }

  const data = await res.json();

  if (featuredOnly) {
    return data.results.filter((item) => item.is_featured).slice(0, 4);
  }

  return data.results;
}

// 2. Future Courses
export async function getFutureCourses(tierSlug = null) {
  if (!DRF_BASE_URL) {
    if (tierSlug) {
      return mockFutureCourses.filter((course) => course.tier === tierSlug);
    }

    return mockFutureCourses;
  }

  const endpoint = tierSlug
    ? `${DRF_BASE_URL}/api/future-courses/?tier=${tierSlug}`
    : `${DRF_BASE_URL}/api/future-courses/`;

  const res = await fetch(endpoint, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch future courses.");
  }

  const data = await res.json();
  return data.results;
}

// 3. Global Partners
export async function getGlobalPartners() {
  if (!DRF_BASE_URL) {
    return mockPartners;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/partners/`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch partners.");
  }

  const data = await res.json();
  return data.results;
}

// 4. Testimonials
export async function getTestimonials() {
  if (!DRF_BASE_URL) {
    return mockTestimonials;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/testimonials/`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch testimonials.");
  }

  const data = await res.json();
  return data.results;
}

// 5. FAQs
export async function getFAQs() {
  if (!DRF_BASE_URL) {
    return mockFAQs;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/faqs/`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch FAQs.");
  }

  const data = await res.json();
  return data.results;
}

// 6. GSIT Progress
export async function getGSITProgress() {
  if (!DRF_BASE_URL) {
    return mockProgress;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/progress/`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch progress.");
  }

  const data = await res.json();
  return data.results;
}

// 7. Gallery
export async function getGalleryImages() {
  if (!DRF_BASE_URL) {
    return mockGallery;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/gallery/`, {
    next: { revalidate: 86400 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch gallery.");
  }

  const data = await res.json();
  return data.results;
}

// 8. Flagship Program Details
export async function getFlagshipProgram() {
  if (!DRF_BASE_URL) {
    return mockFlagship;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/flagship-program/`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch flagship program details.");
  }

  const data = await res.json();
  return data.results; 
}