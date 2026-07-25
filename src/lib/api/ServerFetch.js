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
  if (!DRF_BASE_URL) {
    return featuredOnly
      ? mockCurriculum.filter((item) => item.is_featured).slice(0, 4)
      : mockCurriculum;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/curriculum/`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch curriculum.");
  }

  const data = await res.json();

  return featuredOnly
    ? data.results.filter((item) => item.is_featured).slice(0, 4)
    : data.results;
}

// 2. Future Courses
export async function getFutureCourses(tierSlug = null) {
  if (!DRF_BASE_URL) {
    return tierSlug
      ? mockFutureCourses.filter((course) => course.tier === tierSlug)
      : mockFutureCourses;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/future-courses/`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch future courses.");
  }

  const data = await res.json();

  return tierSlug
    ? data.results.filter((course) => course.tier === tierSlug)
    : data.results;
}

// 3. Global Partners
export async function getGlobalPartners() {
  if (!DRF_BASE_URL) {
    return mockPartners;
  }

  const res = await fetch(`${DRF_BASE_URL}/api/partners/`, {
    cache: "no-store",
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
    cache: "no-store",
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
    cache: "no-store",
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
    cache: "no-store",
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
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch gallery.");
  }

  const data = await res.json();
  return data.results;
}

// 8. Flagship Program (Mock Only)
export async function getFlagshipProgram() {
  return mockFlagship;
}