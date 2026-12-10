
import React, { useMemo, useState } from "react";
import { Plus, ChevronLeft } from "lucide-react";
import "./Portfolio.css";

const initialProjects = [
  {
    id: 1,
    title: "آشپزخانه مدرن",
    category: "آشپزخانه",
    style: "کابینت مدرن",
    images: "۶ تصویر",
    image: "/images/Portfolio/portfolio-project-kitchen-modern.jpg",
    status: "منتخب خانه",
    statusType: "olive",
    featured: true,
  },
  {
    id: 2,
    title: "کتابخانه سرتاسری",
    category: "نشیمن",
    style: "دکور چوبی",
    images: "۴ تصویر",
    image: "/images/Portfolio/portfolio-project-library.jpg",
    status: "پیش‌نویس",
    statusType: "amber",
    featured: false,
  },
  {
    id: 3,
    title: "دیوار تلویزیون",
    category: "نشیمن",
    style: "پوشش دیوار",
    images: "۵ تصویر",
    image: "/images/Portfolio/portfolio-project-tvwall.jpg",
    status: "منتشر شده",
    statusType: "olive",
    featured: false,
  },
  {
    id: 4,
    title: "کمد اتاق خواب",
    category: "اتاق خواب",
    style: "کمد",
    images: "۳ تصویر",
    image: "/images/Portfolio/portfolio-project-closet.jpg",
    status: "منتشر شده",
    statusType: "olive",
    featured: false,
  },
  {
    id: 5,
    title: "فضای استراحت",
    category: "اتاق خواب",
    style: "دکور چوبی",
    images: "۴ تصویر",
    image: "/images/Portfolio/portfolio-project-bedroom.jpg",
    status: "منتشر شده",
    statusType: "olive",
    featured: false,
  },
];

const filters = [
  "همه پروژه‌ها",
  "منتخب خانه",
  "در بازبینی",
  "دیدگاه‌ها",
];

function ProjectCard({ project, featured = false, onSelect }) {
  return (
    <button
      type="button"
      className={`gs-portfolio-card ${
        featured ? "gs-portfolio-featured" : "gs-portfolio-small"
      }`}
      onClick={() => onSelect(project)}
    >
      <div className="gs-portfolio-image">
        <img src={project.image} alt={project.title} />

        <span
          className={`gs-portfolio-status ${project.statusType}`}
        >
          <i />
          {project.status}
        </span>
      </div>

      <div className="gs-portfolio-card-info">
        <div>
          <h3>{project.title}</h3>
          <p>
            {project.category}
            <span>/</span>
            {project.style}
            {featured && (
              <>
                <span>/</span>
                {project.images}
              </>
            )}
          </p>
        </div>

        <ChevronLeft size={18} />
      </div>
    </button>
  );
}

function Portfolio() {
  const [projects, setProjects] = useState(initialProjects);
  const [activeFilter, setActiveFilter] = useState("همه پروژه‌ها");
  const [selectedProject, setSelectedProject] = useState(null);
  const [notice, setNotice] = useState("");

  const filteredProjects = useMemo(() => {
    switch (activeFilter) {
      case "منتخب خانه":
        return projects.filter((project) => project.status === "منتخب خانه");

      case "در بازبینی":
        return projects.filter((project) => project.status === "در بازبینی");

      case "دیدگاه‌ها":
        return projects.filter((project) => project.images);

      default:
        return projects;
    }
  }, [projects, activeFilter]);

  const featuredProjects = filteredProjects.slice(0, 2);
  const otherProjects = filteredProjects.slice(2);

  const addProject = () => {
    const newId =
      Math.max(...projects.map((project) => project.id), 0) + 1;

    const newProject = {
      id: newId,
      title: "پروژه جدید",
      category: "دسته‌بندی نشده",
      style: "سبک مشخص نشده",
      images: "۰ تصویر",
      image: "/images/Portfolio/portfolio-project-kitchen-modern.jpg",
      status: "پیش‌نویس",
      statusType: "amber",
      featured: false,
    };

    setProjects((current) => [...current, newProject]);
    setActiveFilter("همه پروژه‌ها");
    setSelectedProject(newProject);
    setNotice("پروژه جدید به فهرست نمایشی اضافه شد.");
  };

  const selectProject = (project) => {
    setSelectedProject(project);
    setNotice(
      `پروژه «${project.title}» انتخاب شد.`
    );
  };

  return (
    <div className="gs-admin-portfolio" dir="rtl">
      <div className="gs-portfolio-heading">
        <div>
          <h1>آلبوم نمونه‌کارها</h1>
          <p>
            عکس‌های هر اجرای واقعی را همراه با مشخصات و اجازه انتشار نگه دارید.
          </p>
        </div>

        <button
          type="button"
          className="gs-portfolio-add"
          onClick={addProject}
        >
          <Plus size={17} />
          پروژه جدید
        </button>
      </div>

      <div className="gs-portfolio-filters">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter}
            className={activeFilter === filter ? "active" : ""}
            onClick={() => {
              setActiveFilter(filter);
              setNotice("");
            }}
          >
            {filter}
          </button>
        ))}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="gs-portfolio-grid">
          <div className="gs-portfolio-featured-row">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured
                onSelect={selectProject}
              />
            ))}
          </div>

          {otherProjects.length > 0 && (
            <div className="gs-portfolio-small-row">
              {otherProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={selectProject}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="gs-portfolio-empty">
          <h3>پروژه‌ای در این بخش وجود ندارد.</h3>
          <p>با افزودن پروژه جدید، آلبوم نمونه‌کارها را تکمیل کنید.</p>
        </div>
      )}

      {notice && (
        <p className="gs-portfolio-notice">{notice}</p>
      )}

      {selectedProject && (
        <div className="gs-portfolio-selection">
          <span>
            پروژه انتخاب‌شده: <strong>{selectedProject.title}</strong>
          </span>
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
          >
            بستن
          </button>
        </div>
      )}

      <p className="gs-portfolio-demo-note">
        اطلاعات این صفحه نمونه و نمایشی است؛ تغییرات هنوز به سرور متصل نیستند.
      </p>
    </div>
  );
}

export default Portfolio;
