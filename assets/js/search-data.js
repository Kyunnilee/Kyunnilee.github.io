// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Most updated publications can be found on my Google Scholar profile.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Welcome to my project page! Some cool and fun projects I have worked on during my studies.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "post-measuring-agentic-physical-reasoning",
        
          title: "Measuring Agentic Physical Reasoning",
        
        description: "How well can VLMs gather evidence through actions and use them to improve future actions?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/apro/";
          
        },
      },{id: "post-example-post",
        
          title: "Example Post",
        
        description: "Blog section is still in construction.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/advanced-images/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "education-pohang-university-of-science-and-technology-postech-b-s-in-computer-science-and-engineering",
          title: 'Pohang University of Science and Technology (POSTECH), B.S. in Computer Science and Engineering...',
          description: "",
          section: "Education",},{id: "education-university-of-california-berkeley-2024-fall-2025-spring-academic-year-visiting-student",
          title: 'University of California, Berkeley, 2024 Fall, 2025 Spring academic year visiting student.',
          description: "",
          section: "Education",},{id: "news-check-out-our-new-paper-generate-but-verify-reducing-visual-hallucination-in-vision-language-models-with-retrospective-resampling-link-to-x-reverse-vlm",
          title: '🔥 Check out our new paper Generate, but Verify: Reducing Visual Hallucination in...',
          description: "",
          section: "News",},{id: "news-i-finished-my-fall-2024-spring-2025-exchange-program-at-university-california-berkeley",
          title: '🐻 I finished my Fall 2024, Spring 2025 exchange program at University California,...',
          description: "",
          section: "News",},{id: "news-my-first-paper-is-out-puzzled-by-puzzles-when-vision-language-models-can-t-take-a-hint-follow-this-visual-puzzles",
          title: '🧩 My first paper is out! Puzzled by Puzzles: When Vision-Language Models Can’t...',
          description: "",
          section: "News",},{id: "news-i-obtained-a1-level-certificate-in-goethe-zertifikat-in-german-language",
          title: '🇩🇪 I obtained A1 level certificate in Goethe-Zertifikat in German language!',
          description: "",
          section: "News",},{id: "news-️-i-am-attending-emnlp-2025-to-present-my-work-on-puzzled-by-puzzles-when-vision-language-models-can-t-take-a-hint-see-you-in-suzhou-china",
          title: '✈️ I am attending EMNLP 2025 to present my work on Puzzled by...',
          description: "",
          section: "News",},{id: "news-️-i-am-attending-neurips-2025-with-our-work-on-generate-but-verify-reducing-visual-hallucination-in-vision-language-models-with-retrospective-resampling-very-excited-to-see-you-all-in-person",
          title: '✈️ I am attending NeurIPS 2025 with our work on Generate, but Verify:...',
          description: "",
          section: "News",},{id: "news-check-out-our-new-paper-constantly-improving-image-models-need-constantly-improving-benchmarks-link-to-echo",
          title: '🔥 Check out our new paper Constantly Improving Image Models Need Constantly Improving...',
          description: "",
          section: "News",},{id: "news-i-started-my-phd-in-uc-berkeley",
          title: '📖 I started my PhD. in UC Berkeley',
          description: "",
          section: "News",},{id: "news-we-are-presenting-our-paper-cova-sft-in-emnlp-findings-2026-and-baylearn-2026",
          title: '🔥 We are presenting our paper COVA-SFT in EMNLP Findings 2026 and Baylearn...',
          description: "",
          section: "News",},{id: "news-i-wrote-a-blog-post-about-measuring-agentic-physical-reasoning-check-it-out",
          title: '📝 I wrote a blog post about measuring agentic physical reasoning. Check it...',
          description: "",
          section: "News",},{id: "projects-a-scavenger-hunt-game-for-llm-agents",
          title: 'A SCAVENGER HUNT GAME FOR LLM AGENTS',
          description: "A benchmark to evaluate spatial reasoning and navigational capabilities of LLM agents via a scavenger hunt game. (Final project for CS194/294, UC Berkeley)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-",
          title: '',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%6E%6E%65%6C%65%65@%62%65%72%6B%65%6C%65%79.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Kyunnilee", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/heekyung-lee-624753289", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=gXYyJ9gAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/AnneLe222", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
