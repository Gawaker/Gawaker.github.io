(function () {
  'use strict';

  /* ============================================================
     Project Data
     ============================================================ */
  var PROJECTS = [
    {
      id: 'neovaxfinder',
      title: '肿瘤疫苗 Neoantigen 平台',
      subtitle: 'v1 → v2 架构升级 · 湿实验验证',
      image: 'project/neovaxfinder_v1.png',
      images: ['project/neovaxfinder_v1.png', 'project/neovaxfinder_v2.png'],
      category: 'vaccine',
      tags: ['新抗原', 'MHC预测', '免疫原性', '肿瘤疫苗'],
      background: '新抗原（Neoantigen）是肿瘤免疫治疗的核心靶点。本项目构建了从突变检测到疫苗设计的全流程平台。v1 版本搭建基础框架；v2 版本主导架构升级，实现新抗原筛选打分函数构建。通过胰腺癌小鼠模型湿实验验证，50% 的候选肽表现出强免疫原性。',
      steps: [
        { title: 'v1 基础平台搭建', desc: '建立突变检测→肽段生成→MHC结合预测的基础流程，整合 NetMHCpan 等经典工具' },
        { title: 'v2 架构升级', desc: '主导 v2 架构设计，引入深度学习模型替代传统打分方法，构建多维免疫原性综合评分函数' },
        { title: '候选肽筛选优化', desc: '融合 TCR 识别概率、肽段加工效率、表达量等特征，提升候选肽筛选精度' },
        { title: '湿实验验证', desc: '在胰腺癌小鼠模型中验证候选肽的免疫原性，50% 候选肽显示强免疫原性应答' },
      ],
      results: [
        { value: '50%', label: '强免疫原性候选肽' },
        { value: 'v1→v2', label: '架构持续迭代' },
        { value: '胰腺癌', label: '小鼠模型验证' },
      ],
    },
    {
      id: 'dspocket',
      title: 'STING 激动佐剂 LNP 设计',
      subtitle: 'DSPocket · Uni-mol 架构',
      image: 'project/dsposket.png',
      images: ['project/dsposket.png'],
      category: 'lnp',
      tags: ['LNP', '药物递送', 'Uni-mol', 'STING'],
      background: '脂质纳米颗粒（LNP）是 mRNA 疫苗和基因治疗的关键递送载体。本项目主导开发核心模型 DSPocket，基于 Uni-mol 模型架构预测脂质分子的结合口袋与佐剂效应。实验证实设计的分子显著增强免疫原性，使黑色素瘤小鼠 60 天存活率提升至 60%。',
      steps: [
        { title: 'DSPocket 模型开发', desc: '基于 Uni-mol 3D 分子表征架构，设计脂质结合口袋预测模型，捕捉脂质-受体互作特征' },
        { title: 'STING 通路建模', desc: '整合 STING 信号通路激活数据，建模脂质分子结构与免疫激活效力的构效关系' },
        { title: '分子设计与筛选', desc: '基于模型预测进行虚拟筛选，设计具有 STING 激动佐剂效应的新型阳离子脂质分子' },
        { title: '体内验证', desc: '黑色素瘤小鼠模型中评估候选分子，60 天存活率显著提升至 60%' },
      ],
      results: [
        { value: '60%', label: '60天小鼠存活率' },
        { value: 'Uni-mol', label: '3D分子表征' },
        { value: '显著', label: '免疫原性增强' },
      ],
    },
    {
      id: 'lipid-library',
      title: '阳离子脂质库迭代增强',
      subtitle: '数据增强 · 分类+3% 回归+2%',
      image: 'project/database.png',
      images: ['project/database.png'],
      category: 'lnp',
      tags: ['脂质库', '数据增强', '迭代学习', '构效关系'],
      background: '作为项目负责人，设计了一套面向阳离子脂质库的数据迭代增强方案。通过对现有脂质数据库的多维度特征扩充与智能采样策略，显著提升下游预测任务的性能表现。',
      steps: [
        { title: '数据治理', desc: '对阳离子脂质库进行系统化清洗、标准化与质量评估，建立统一的数据管理规范' },
        { title: '迭代增强方案', desc: '设计基于主动学习与数据增强的迭代方案，优先筛选高信息量样本进行补充标注' },
        { title: '特征工程', desc: '提取脂质分子的物理化学描述符、拓扑指纹与3D构象特征，构建多维特征空间' },
        { title: '性能评估', desc: '在下游分类与回归任务上验证增强方案效果，分类任务提升 3%，回归任务提升 2%' },
      ],
      results: [
        { value: '+3%', label: '分类任务提升' },
        { value: '+2%', label: '回归任务提升' },
        { value: '负责人', label: '独立主导项目' },
      ],
    },
    {
      id: 'pretrain-sm',
      title: '小分子预训练模型',
      subtitle: '数据治理 · 架构设计',
      image: 'project/pretrain.png',
      images: ['project/pretrain.png'],
      category: 'pretrain',
      tags: ['预训练模型', '小分子', '数据治理', 'Transformer'],
      background: '负责小分子预训练模型的数据治理与主体架构设计。通过构建高质量、多来源的小分子数据集，并设计适配化学空间的预训练架构，为下游分子性质预测与生成任务提供强大的表征基础。目前已完成架构搭建，进入训练阶段。',
      steps: [
        { title: '数据治理', desc: '整合 ChEMBL、PubChem、ZINC 等多源小分子数据库，设计标准化清洗、去重与质量控制流程' },
        { title: '分子表征设计', desc: '融合分子图（GNN）与 SMILES 序列（Transformer）的多模态表征方案，捕捉分子多尺度特征' },
        { title: '预训练架构搭建', desc: '设计基于 Masked Atom Modeling 与 Contrastive Learning 的多任务预训练框架' },
        { title: '下游验证规划', desc: '设计分子性质预测、反应预测等下游任务评测基准，验证预训练表征质量' },
      ],
      results: [
        { value: '多源', label: '数据整合' },
        { value: 'GNN+TF', label: '多模态架构' },
        { value: '搭建中', label: '架构已完成' },
      ],
    },
  ];

  /* ============================================================
     Particles Canvas
     ============================================================ */
  function initParticles() {
    var canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var particles = [];
    var count = 70;
    var maxDist = 150;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function Particle() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.r = Math.random() * 1.4 + 0.4;
    }

    for (var i = 0; i < count; i++) {
      particles.push(new Particle());
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,212,255,0.45)';
        ctx.fill();

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(0,212,255,' + ((1 - d / maxDist) * 0.12) + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ============================================================
     Typewriter
     ============================================================ */
  function initTypewriter() {
    var el = document.getElementById('typewriter');
    if (!el) return;
    var phrases = [
      'Algorithm Engineer @ AI4S',
      'Protein Designer',
      'Neoantigen Researcher',
      'LNP Drug Delivery',
      'Deep Learning Practitioner',
    ];
    var pi = 0, ci = 0, deleting = false;
    var typeSpeed = 70, delSpeed = 35, pauseEnd = 2000, pauseStart = 400;

    function tick() {
      var cur = phrases[pi];
      if (deleting) {
        el.textContent = cur.substring(0, ci - 1);
        ci--;
      } else {
        el.textContent = cur.substring(0, ci + 1);
        ci++;
      }
      var delay = deleting ? delSpeed : typeSpeed;
      if (!deleting && ci === cur.length) {
        delay = pauseEnd;
        deleting = true;
      } else if (deleting && ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
        delay = pauseStart;
      }
      setTimeout(tick, delay);
    }
    tick();
  }

  /* ============================================================
     Navbar
     ============================================================ */
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');

    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 80);
    });

    if (toggle && links) {
      toggle.addEventListener('click', function () {
        toggle.classList.toggle('active');
        links.classList.toggle('open');
      });
      links.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          toggle.classList.remove('active');
          links.classList.remove('open');
        });
      });
    }
  }

  /* ============================================================
     Scroll Animations (IntersectionObserver)
     ============================================================ */
  function initScrollFade() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.section-fade').forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================================
     Project Card Rendering
     ============================================================ */
  function renderProjectCards() {
    var grid = document.getElementById('project-grid');
    if (!grid) return;

    var html = '';
    PROJECTS.forEach(function (p) {
      var imgHtml;
      if (p.image) {
        imgHtml =
          '<div class="card-image-wrapper">' +
            '<img src="' + p.image + '" alt="' + p.title + '" loading="lazy">' +
            '<div class="card-overlay"><span class="card-view-btn">查看详情 →</span></div>' +
          '</div>';
      } else {
        var gradientColors = [
          'from-accent-cyan/20 to-accent-purple/20',
          'from-accent-purple/20 to-accent-pink/20',
          'from-accent-cyan/20 to-accent-pink/20',
          'from-accent-purple/15 to-accent-cyan/15',
          'from-accent-pink/15 to-accent-purple/15',
          'from-accent-cyan/15 to-accent-pink/15',
        ];
        var gi = PROJECTS.indexOf(p) % gradientColors.length;
        imgHtml =
          '<div class="card-image-wrapper bg-gradient-to-br ' + gradientColors[gi] + ' flex items-center justify-center">' +
            '<div class="text-center">' +
              '<span class="text-4xl opacity-30">' + (p.tags[0] === '脂质库' ? '💊' : '🤖') + '</span>' +
            '</div>' +
            '<div class="card-overlay"><span class="card-view-btn">查看详情 →</span></div>' +
          '</div>';
      }

      var tagsHtml = '';
      p.tags.forEach(function (t) {
        tagsHtml += '<span class="px-2.5 py-0.5 text-[0.7rem] rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple">' + t + '</span>';
      });

      html +=
        '<div class="project-card" data-project="' + p.id + '" data-category="' + p.category + '">' +
          imgHtml +
          '<div class="p-5">' +
            '<h3 class="font-heading text-lg font-semibold mb-1">' + p.title + '</h3>' +
            '<p class="text-xs text-text-muted mb-3">' + p.subtitle + '</p>' +
            '<div class="flex flex-wrap gap-1.5">' + tagsHtml + '</div>' +
          '</div>' +
        '</div>';
    });

    grid.innerHTML = html;
  }

  /* ============================================================
     Project Filters
     ============================================================ */
  function initFilters() {
    var btns = document.querySelectorAll('.filter-btn');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = this.getAttribute('data-filter');
        btns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');

        document.querySelectorAll('.project-card').forEach(function (card) {
          var cat = card.getAttribute('data-category');
          card.classList.toggle('hidden', filter !== 'all' && cat !== filter);
        });
      });
    });
  }

  /* ============================================================
     Project Modal
     ============================================================ */
  function initModal() {
    var modal = document.getElementById('project-modal');
    var body = document.getElementById('modal-body');
    var close = document.getElementById('modal-close');
    var backdrop = document.getElementById('modal-backdrop');
    var content = document.getElementById('modal-content');

    function open(data) {
      var stepsHtml = '';
      if (data.steps && data.steps.length) {
        stepsHtml = '<ol class="relative pl-6 space-y-5 before:absolute before:left-[0.6rem] before:top-0 before:bottom-0 before:w-0.5 before:bg-white/6">';
        data.steps.forEach(function (s) {
          stepsHtml +=
            '<li class="relative pl-7">' +
              '<span class="absolute left-[-0.75rem] top-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple text-white text-[0.65rem] font-mono flex items-center justify-center">' + (data.steps.indexOf(s) + 1) + '</span>' +
              '<strong class="block font-heading text-sm">' + s.title + '</strong>' +
              '<span class="text-sm text-text-secondary">' + s.desc + '</span>' +
            '</li>';
        });
        stepsHtml += '</ol>';
      }

      var resultsHtml = '';
      if (data.results && data.results.length) {
        resultsHtml = '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">';
        data.results.forEach(function (r) {
          resultsHtml +=
            '<div class="text-center p-4 rounded-xl bg-accent-cyan/5 border border-accent-cyan/10">' +
              '<div class="font-heading text-2xl font-bold bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">' + r.value + '</div>' +
              '<div class="text-xs text-text-muted mt-1">' + r.label + '</div>' +
            '</div>';
        });
        resultsHtml += '</div>';
      }

      var imagesHtml = '';
      if (data.images && data.images.length > 1) {
        imagesHtml = '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">';
        data.images.forEach(function (img) {
          imagesHtml += '<img src="' + img + '" alt="" class="w-full rounded-lg border border-white/5">';
        });
        imagesHtml += '</div>';
      }

      body.innerHTML =
        (data.image ? '<img src="' + data.image + '" alt="' + data.title + '" class="w-full h-52 object-cover rounded-xl mb-6 border border-white/5">' : '') +
        '<h2 class="font-heading text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">' + data.title + '</h2>' +
        '<p class="text-sm text-text-muted mb-6">' + data.subtitle + '</p>' +
        '<div class="font-mono text-xs text-accent-cyan mb-2 flex items-center gap-2"><span class="text-text-muted">//</span> 项目背景</div>' +
        '<p class="text-sm text-text-secondary leading-relaxed mb-6">' + data.background + '</p>' +
        '<div class="font-mono text-xs text-accent-cyan mb-2 flex items-center gap-2"><span class="text-text-muted">//</span> 技术路线</div>' +
        stepsHtml +
        '<div class="font-mono text-xs text-accent-cyan mb-2 mt-6 flex items-center gap-2"><span class="text-text-muted">//</span> 核心成果</div>' +
        resultsHtml +
        (data.images && data.images.length > 1 ? '<div class="font-mono text-xs text-accent-cyan mb-2 mt-6 flex items-center gap-2"><span class="text-text-muted">//</span> 项目截图</div>' : '') +
        imagesHtml +
        '<div class="mt-6 flex flex-wrap gap-2">' +
          data.tags.map(function (t) { return '<span class="px-2.5 py-0.5 text-[0.7rem] rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple">' + t + '</span>'; }).join('') +
        '</div>';

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    document.addEventListener('click', function (e) {
      var card = e.target.closest('.project-card');
      if (!card) return;
      var id = card.getAttribute('data-project');
      var data = PROJECTS.find(function (p) { return p.id === id; });
      if (data) open(data);
    });

    close.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
  }

  /* ============================================================
     Gallery Carousel
     ============================================================ */
  function initCarousel() {
    var track = document.getElementById('carousel-track');
    var prevBtn = document.getElementById('carousel-prev');
    var nextBtn = document.getElementById('carousel-next');
    var dotsContainer = document.getElementById('carousel-dots');
    if (!track) return;

    var slides = track.querySelectorAll('.carousel-slide');
    var total = slides.length;
    var current = 0;
    var startX = 0;
    var diffX = 0;
    var isDragging = false;

    for (var i = 0; i < total; i++) {
      var dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('data-index', i);
      dot.setAttribute('aria-label', '第' + (i + 1) + '张');
      dotsContainer.appendChild(dot);
    }
    var dots = dotsContainer.querySelectorAll('.carousel-dot');

    function goTo(index) {
      if (index < 0) index = total - 1;
      if (index >= total) index = 0;
      current = index;
      track.style.transform = 'translateX(-' + (current * 100) + '%)';
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === current);
      });
    }

    prevBtn.addEventListener('click', function () { goTo(current - 1); });
    nextBtn.addEventListener('click', function () { goTo(current + 1); });
    dotsContainer.addEventListener('click', function (e) {
      var dot = e.target.closest('.carousel-dot');
      if (!dot) return;
      goTo(parseInt(dot.getAttribute('data-index'), 10));
    });

    track.addEventListener('pointerdown', function (e) {
      isDragging = true;
      startX = e.clientX;
      diffX = 0;
      track.classList.add('dragging');
      track.setPointerCapture(e.pointerId);
    });

    track.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      diffX = e.clientX - startX;
      var offset = -(current * track.offsetWidth) + diffX;
      track.style.transform = 'translateX(' + offset + 'px)';
    });

    track.addEventListener('pointerup', function (e) {
      if (!isDragging) return;
      isDragging = false;
      track.classList.remove('dragging');
      if (Math.abs(diffX) > 60) {
        goTo(diffX > 0 ? current - 1 : current + 1);
      } else {
        goTo(current);
      }
    });

    track.addEventListener('pointercancel', function () {
      isDragging = false;
      track.classList.remove('dragging');
      goTo(current);
    });

    var autoTimer = setInterval(function () { goTo(current + 1); }, 5000);
    var wrapper = track.closest('.carousel-wrapper');
    wrapper.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
    wrapper.addEventListener('mouseleave', function () {
      autoTimer = setInterval(function () { goTo(current + 1); }, 5000);
    });
  }

  /* ============================================================
     Smooth Scroll
     ============================================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ============================================================
     Boot
     ============================================================ */
  document.addEventListener('DOMContentLoaded', function () {
    initParticles();
    initTypewriter();
    initNavbar();
    initScrollFade();
    renderProjectCards();
    initFilters();
    initModal();
    initCarousel();
    initSmoothScroll();
  });
})();
