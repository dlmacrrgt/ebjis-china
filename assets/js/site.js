(function () {
  "use strict";

  var SITE = window.SITE || {};
  var RESOURCES = window.RESOURCES || [];
  var TYPES = window.RESOURCE_TYPES || ["全部", "指南与共识", "课程讲义", "病例讨论", "文献精选", "工具与清单"];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ICON = {
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowUpRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  };

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char];
    });
  }

  function siteEmail() {
    return SITE.email || "";
  }

  function mailto(subject, body) {
    return (
      "mailto:" +
      siteEmail() +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body)
    );
  }

  function preRegistrationBody() {
    var course = SITE.course || {};
    return [
      "您好，我希望预登记参加「" + (course.title || "EBJIS 中国基础培训课程") + "」。",
      "",
      "课程时间：" + (course.dateText || "2027 年 1 月 9—10 日"),
      "课程地点：" + (course.venue || "四川大学华西医院 厚德楼一楼 第五会议室"),
      "",
      "姓名：",
      "单位：",
      "科室 / 专业：",
      "职称：",
      "手机 / 微信：",
      "邮箱：",
      "是否提交中英文双语病历参加病例讨论：是 / 否",
      "是否需要邀请函：是 / 否",
      "其他问题：",
      "",
      "备注：正式报名、注册费、缴费、发票与学分安排以学会中文会议通知为准。",
      "",
      "（本邮件由 EBJIS 中国基础培训课程网站生成）",
    ].join("\n");
  }

  function preRegistrationHref() {
    var course = SITE.course || {};
    var subject = "EBJIS 中国基础培训课程预登记｜姓名｜单位";
    return mailto(subject, preRegistrationBody());
  }

  /* ---------- config binding ---------- */

  function initSiteConfig() {
    var email = siteEmail();
    $$("[data-site-email]").forEach(function (el) {
      el.textContent = email;
    });
    $$("[data-email-link]").forEach(function (el) {
      el.href = "mailto:" + email;
    });
    $$("[data-pre-register]").forEach(function (el) {
      el.href = preRegistrationHref();
    });
    $$("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
    if (SITE.contact) {
      $$("[data-contact-name]").forEach(function (el) {
        el.textContent = SITE.contact.name || "";
      });
      $$("[data-site-phone]").forEach(function (el) {
        el.textContent = SITE.contact.phone || "";
        if (el.tagName === "A") el.href = "tel:" + (SITE.contact.phoneHref || "");
      });
    }
    if (SITE.course) {
      $$("[data-course-date]").forEach(function (el) {
        el.textContent = SITE.course.dateText || "";
      });
      $$("[data-course-city]").forEach(function (el) {
        el.textContent = SITE.course.city || "";
      });
      $$("[data-course-fee]").forEach(function (el) {
        el.textContent = SITE.course.fee || "";
      });
      $$("[data-course-discount]").forEach(function (el) {
        el.textContent = SITE.course.discountFee || "";
      });
      $$("[data-course-participants]").forEach(function (el) {
        el.textContent = SITE.course.participants || "";
      });
    }
    $$("[data-link]").forEach(function (el) {
      var key = el.getAttribute("data-link");
      if (SITE.links && SITE.links[key]) {
        el.href = SITE.links[key];
      }
    });
  }

  /* ---------- toast ---------- */

  var toastTimer;

  function showToast(message) {
    var toast = $(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  /* ---------- header ---------- */

  function initHeader() {
    var header = $("#siteHeader");
    if (!header) return;
    var update = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 6);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ---------- mobile nav ---------- */

  function initMobileNav() {
    var toggle = $(".nav-toggle");
    var nav = $("#mainNav");
    if (!toggle || !nav) return;

    var isOpen = function () {
      return document.body.classList.contains("nav-open");
    };

    var setOpen = function (open) {
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    };

    toggle.addEventListener("click", function () {
      setOpen(!isOpen());
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
        return;
      }
      if (event.key !== "Tab" || !isOpen()) return;
      var focusable = [toggle].concat($$("a, button", nav)).filter(function (el) {
        return !el.hasAttribute("disabled") && el.offsetParent !== null;
      });
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.matchMedia("(min-width: 901px)").addEventListener("change", function (event) {
      if (event.matches) setOpen(false);
    });
  }

  /* ---------- countdown ---------- */

  function initCountdowns() {
    var boxes = $$("[data-countdown]");
    if (!boxes.length) return;
    var target = new Date((SITE.course && SITE.course.start) || "2027-01-09T08:30:00+08:00").getTime();
    if (Number.isNaN(target)) return;

    var setValue = function (box, key, value) {
      var el = $('[data-cd="' + key + '"]', box);
      if (el) el.textContent = value;
    };

    var tick = function (box) {
      var diff = target - Date.now();
      if (diff <= 0) {
        ["days", "hours", "minutes", "seconds"].forEach(function (key) {
          setValue(box, key, "00");
        });
        box.classList.add("is-live");
        var label = $("[data-countdown-label]", box.parentNode || box);
        if (label) label.textContent = "课程已开幕";
        return;
      }
      var days = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var minutes = Math.floor((diff % 3600000) / 60000);
      var seconds = Math.floor((diff % 60000) / 1000);
      setValue(box, "days", String(days).padStart(2, "0"));
      setValue(box, "hours", String(hours).padStart(2, "0"));
      setValue(box, "minutes", String(minutes).padStart(2, "0"));
      setValue(box, "seconds", String(seconds).padStart(2, "0"));
    };

    boxes.forEach(function (box) {
      tick(box);
      window.setInterval(function () {
        tick(box);
      }, 1000);
    });
  }

  /* ---------- reveal on scroll ---------- */

  function initReveal() {
    var elements = $$("[data-reveal]");
    if (!elements.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -6% 0px" }
    );
    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- tabs ---------- */

  function initTabs() {
    $$("[data-tabs]").forEach(function (root) {
      var tabs = $$('[role="tab"]', root);
      var panels = $$('[role="tabpanel"]', root);
      if (!tabs.length || !panels.length) return;

      var activate = function (index, focusTab) {
        tabs.forEach(function (tab, i) {
          var selected = i === index;
          tab.setAttribute("aria-selected", String(selected));
          tab.tabIndex = selected ? 0 : -1;
          if (panels[i]) panels[i].hidden = !selected;
        });
        if (focusTab) tabs[index].focus();
      };

      tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
          activate(index, false);
        });
        tab.addEventListener("keydown", function (event) {
          var next = null;
          if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
          if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
          if (event.key === "Home") next = 0;
          if (event.key === "End") next = tabs.length - 1;
          if (next !== null) {
            event.preventDefault();
            activate(next, true);
          }
        });
      });

      var current = tabs.findIndex(function (tab) {
        return tab.getAttribute("aria-selected") === "true";
      });
      activate(current < 0 ? 0 : current, false);
    });
  }

  /* ---------- section nav scrollspy ---------- */

  function initSectionNav() {
    var nav = $("[data-section-nav]");
    if (!nav) return;
    var links = $$('a[href^="#"]', nav);
    var sections = links
      .map(function (link) {
        var id = link.getAttribute("href").slice(1);
        return { link: link, el: document.getElementById(id) };
      })
      .filter(function (item) {
        return item.el;
      });
    if (!sections.length) return;

    var headerHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 84;
    var update = function () {
      var probe = window.scrollY + headerHeight + 120;
      var active = sections[0];
      sections.forEach(function (section) {
        var top = section.el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) active = section;
      });
      links.forEach(function (link) {
        var isActive = link === active.link;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  /* ---------- copy ---------- */

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      if (fallbackCopy(text)) resolve();
      else reject(new Error("copy failed"));
    });
  }

  function initCopyButtons() {
    $$("[data-copy-target]").forEach(function (button) {
      button.addEventListener("click", function () {
        var target = $(button.getAttribute("data-copy-target"));
        if (!target) return;
        var text = (target.textContent || "").trim();
        copyText(text)
          .then(function () {
            showToast("已复制：" + text);
          })
          .catch(function () {
            showToast("复制失败，请手动选择文本");
          });
      });
    });
    $$("[data-copy]").forEach(function (button) {
      button.addEventListener("click", function () {
        var text = button.getAttribute("data-copy") || "";
        copyText(text)
          .then(function () {
            showToast("已复制：" + text);
          })
          .catch(function () {
            showToast("复制失败，请手动选择文本");
          });
      });
    });
  }

  /* ---------- contact form (mailto, no backend) ---------- */

  function initContactForms() {
    $$("[data-contact-form]").forEach(function (form) {
      var status = $("[data-form-status]", form.parentNode || document);
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        var data = new FormData(form);
        var name = String(data.get("name") || "").trim();
        var affiliation = String(data.get("affiliation") || "").trim();
        var topic = String(data.get("topic") || "网站咨询").trim();
        var contact = String(data.get("contact") || "").trim();
        var message = String(data.get("message") || "").trim();
        var subject = "[网站咨询] " + topic + (name ? " - " + name : "");
        var body = [
          "姓名：" + name,
          "单位：" + affiliation,
          "咨询类型：" + topic,
          "邮箱 / 电话：" + contact,
          "",
          message,
          "",
          "（本邮件由 EBJIS 中国课程网站生成）",
        ].join("\n");
        var href = mailto(subject, body);

        if (!siteEmail()) {
          showToast("站点联系邮箱尚未配置");
          return;
        }

        if (status) {
          status.innerHTML =
            "已生成邮件草稿。如果邮件应用没有自动打开，请<a href=\"" +
            esc(href) +
            "\">点此打开</a>，或直接发送至 <strong>" +
            esc(siteEmail()) +
            "</strong>。";
          status.classList.add("is-visible");
        }
        window.location.href = href;
      });
    });
  }

  /* ---------- resources ---------- */

  var resourceDialog = null;

  function ensureDialog() {
    if (resourceDialog) return resourceDialog;
    resourceDialog = document.createElement("dialog");
    resourceDialog.className = "resource-modal";
    resourceDialog.id = "resourceDialog";
    resourceDialog.setAttribute("aria-labelledby", "resourceDialogTitle");
    resourceDialog.innerHTML =
      '<div class="modal-inner">' +
      '<button class="modal-close" type="button" aria-label="关闭">' +
      ICON.close +
      "</button>" +
      '<span class="modal-type"></span>' +
      '<h2 class="modal-title" id="resourceDialogTitle"></h2>' +
      '<p class="modal-en"></p>' +
      '<div class="modal-meta"></div>' +
      '<div class="modal-desc"></div>' +
      '<div class="modal-tags"></div>' +
      '<div class="modal-actions"><a class="btn btn--primary"></a><span class="modal-note"></span></div>' +
      '<p class="modal-source"></p>' +
      "</div>";
    document.body.appendChild(resourceDialog);

    $(".modal-close", resourceDialog).addEventListener("click", function () {
      resourceDialog.close();
    });
    resourceDialog.addEventListener("click", function (event) {
      if (event.target === resourceDialog) resourceDialog.close();
    });
    resourceDialog.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
    });
    return resourceDialog;
  }

  function openResource(id) {
    var resource = RESOURCES.find(function (item) {
      return item.id === id;
    });
    if (!resource) return;
    var dialog = ensureDialog();
    var available = resource.status === "available";
    var typeLabel = $(".modal-type", dialog);
    typeLabel.textContent = resource.type;
    typeLabel.setAttribute("data-cat", resource.type);
    $(".modal-title", dialog).textContent = resource.title;
    $(".modal-en", dialog).textContent = resource.en || "";
    $(".modal-meta", dialog).innerHTML =
      "<span>来源：<strong>" +
      esc(resource.source || "—") +
      "</strong></span><span>版本：<strong>" +
      esc(resource.meta || "—") +
      "</strong></span><span>状态：<strong>" +
      (available ? "可访问" : "整理中") +
      "</strong></span>";
    $(".modal-desc", dialog).innerHTML =
      "<p>" + esc(resource.desc || "") + "</p>" + (resource.detail ? "<p>" + esc(resource.detail) + "</p>" : "");
    $(".modal-tags", dialog).innerHTML = (resource.tags || [])
      .map(function (tag) {
        return '<span class="tag">' + esc(tag) + "</span>";
      })
      .join("");

    var action = $(".modal-actions .btn", dialog);
    var note = $(".modal-note", dialog);
    if (available) {
      var isExternal = /^https?:\/\//i.test(resource.url || "");
      action.className = "btn btn--primary";
      action.href = resource.url || "#";
      action.target = "_blank";
      action.rel = "noopener noreferrer";
      action.innerHTML = "访问资料 " + ICON.arrowUpRight;
      note.textContent = isExternal ? "将在新窗口打开原始出版方页面。" : "将在新窗口打开本站资料。";
      $(".modal-source", dialog).textContent = isExternal
        ? "使用提示：外部资料的版权归原作者与出版方所有，本站仅提供索引与导读，不存储原文。"
        : "使用提示：本站资料由 EBJIS 中国基础培训课程会务组提供，仅用于课程学习与学术交流。";
    } else {
      action.className = "btn btn--outline";
      action.removeAttribute("target");
      action.removeAttribute("rel");
      action.href = mailto(
        "资源上线通知：" + resource.title,
        [
          "您好，请在以下资料上线时通知我：",
          "《" + resource.title + "》",
          "",
          "姓名：",
          "单位：",
          "邮箱：",
          "",
          "（本邮件由 EBJIS 中国课程网站生成）",
        ].join("\n")
      );
      action.innerHTML = "订阅上线通知 " + ICON.arrow;
      note.textContent = "资料正在整理中，上线后将通过邮件通知。";
      $(".modal-source", dialog).textContent =
        "本页资料由 EBJIS 中国学术组整理，正式发布前请勿引用或转载。";
    }

    document.body.classList.add("modal-open");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    $(".modal-close", dialog).focus();
  }

  function resourceCard(resource) {
    var available = resource.status === "available";
    return (
      '<article class="resource-card' +
      (available ? "" : " is-soon") +
      '" data-cat="' +
      esc(resource.type) +
      '">' +
      '<div class="resource-card__top">' +
      '<span class="resource-type">' +
      esc(resource.type) +
      "</span>" +
      '<span class="resource-status' +
      (available ? "" : " is-soon") +
      '">' +
      (available ? "可访问" : "整理中") +
      "</span>" +
      "</div>" +
      "<h3><button class=\"resource-open\" type=\"button\" data-resource-id=\"" +
      esc(resource.id) +
      '" aria-haspopup="dialog">' +
      esc(resource.title) +
      "</button></h3>" +
      '<p class="resource-en">' +
      esc(resource.en || "") +
      "</p>" +
      '<p class="resource-desc">' +
      esc(resource.desc || "") +
      "</p>" +
      '<div class="resource-card__foot"><span>' +
      esc(resource.meta || "") +
      "</span>" +
      ICON.arrowUpRight +
      "</div>" +
      "</article>"
    );
  }

  function bindResourceGrid(grid) {
    if (!grid || grid.dataset.bound === "true") return;
    grid.dataset.bound = "true";
    grid.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-resource-id]");
      if (!trigger) return;
      openResource(trigger.getAttribute("data-resource-id"));
    });
  }

  function initResourcePreview() {
    var preview = $("[data-resource-preview]");
    if (!preview || !RESOURCES.length) return;
    var featured = RESOURCES.filter(function (item) {
      return item.featured;
    });
    var items = (featured.length ? featured : RESOURCES).slice(0, 3);
    preview.innerHTML = items.map(resourceCard).join("");
    bindResourceGrid(preview);
  }

  function initResourceLibrary() {
    var grid = $("[data-resource-grid]");
    if (!grid) return;

    var search = $("[data-resource-search]");
    var chips = $("[data-resource-chips]");
    var count = $("[data-resource-count]");
    var empty = $("[data-resource-empty]");
    var clear = $("[data-resource-clear]");
    var results = $("[data-resource-results]");

    var params = new URLSearchParams(window.location.search);
    var initialCat = params.get("cat") || "全部";
    var state = {
      cat: TYPES.indexOf(initialCat) >= 0 ? initialCat : "全部",
      q: params.get("q") || "",
      tag: params.get("tag") || "",
    };

    if (search) search.value = state.q;

    var countByType = function (type) {
      return RESOURCES.filter(function (item) {
        return type === "全部" || item.type === type;
      }).length;
    };

    var renderChips = function () {
      if (!chips) return;
      chips.innerHTML = TYPES.map(function (type) {
        return (
          '<button class="chip" type="button" data-filter-cat="' +
          esc(type) +
          '" aria-pressed="' +
          (state.cat === type ? "true" : "false") +
          '">' +
          esc(type) +
          ' <span class="chip__count">' +
          countByType(type) +
          "</span></button>"
        );
      }).join("");
    };

    var syncUrl = function () {
      var url = new URL(window.location.href);
      if (state.cat !== "全部") url.searchParams.set("cat", state.cat);
      else url.searchParams.delete("cat");
      if (state.q.trim()) url.searchParams.set("q", state.q.trim());
      else url.searchParams.delete("q");
      if (state.tag) url.searchParams.set("tag", state.tag);
      else url.searchParams.delete("tag");
      try {
        window.history.replaceState(null, "", url.toString());
      } catch (error) {
        /* 本地 file:// 预览时可能禁止修改地址栏，不影响筛选功能 */
      }
    };

    var render = function () {
      var query = state.q.trim().toLowerCase();
      var tag = state.tag.trim().toLowerCase();
      var items = RESOURCES.filter(function (resource) {
        if (state.cat !== "全部" && resource.type !== state.cat) return false;
        if (
          tag &&
          !(resource.tags || []).some(function (value) {
            return String(value).toLowerCase() === tag;
          })
        ) {
          return false;
        }
        if (query) {
          var haystack = [resource.title, resource.en, resource.desc, resource.meta, (resource.tags || []).join(" ")]
            .join(" ")
            .toLowerCase();
          if (haystack.indexOf(query) === -1) return false;
        }
        return true;
      });

      grid.innerHTML = items.map(resourceCard).join("");
      bindResourceGrid(grid);
      if (count) count.textContent = String(items.length);
      if (results) {
        results.textContent =
          items.length +
          " 项资源" +
          (state.tag ? " · 标签「" + state.tag + "」" : "") +
          (state.q.trim() ? " · 搜索「" + state.q.trim() + "」" : "");
      }
      if (empty) empty.hidden = items.length > 0;
      if (clear) clear.hidden = !(state.cat !== "全部" || state.q.trim() || state.tag);
      if (chips) {
        $$("[data-filter-cat]", chips).forEach(function (chip) {
          chip.setAttribute("aria-pressed", String(chip.getAttribute("data-filter-cat") === state.cat));
        });
      }
      syncUrl();
    };

    renderChips();

    if (chips) {
      chips.addEventListener("click", function (event) {
        var chip = event.target.closest("[data-filter-cat]");
        if (!chip) return;
        state.cat = chip.getAttribute("data-filter-cat");
        render();
      });
    }

    if (search) {
      var timer = null;
      search.addEventListener("input", function () {
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          state.q = search.value;
          render();
        }, 120);
      });
      search.addEventListener("search", function () {
        state.q = search.value;
        render();
      });
    }

    if (clear) {
      clear.addEventListener("click", function () {
        state = { cat: "全部", q: "", tag: "" };
        if (search) search.value = "";
        renderChips();
        render();
        if (search) search.focus();
      });
    }

    render();
  }

  /* ---------- boot ---------- */

  /* ---------- Chinese / English interface labels ---------- */

  function initLanguageSwitch() {
    var switcher = $("[data-lang-switch]");
    if (!switcher) return;
    var buttons = $$("[data-lang]", switcher);
    if (!buttons.length) return;

    var selector = [
      ".brand-sub",
      ".footer-brand__name span",
      ".org-card span",
      ".path-card__num",
      ".eyebrow",
      ".hero-subtitle",
      ".course-official",
      ".agenda-sub",
      ".agenda-section > span",
      ".agenda-section strong",
      ".agenda-section em",
      ".agenda-head span",
      ".faculty-role",
      ".pass-en",
      ".pass-grid span",
      ".pass-admit",
      ".module-num",
      ".map-card__label",
      ".map-card p",
      ".hero-date__label",
      ".hero-date__month",
      ".hero-meta-item span",
      ".info-strip__item span",
      ".resource-hero-meta > div > span",
      ".footer-title",
      ".partner-item span",
      ".event-section__head span",
      ".event-feature__date span",
    ].join(",");

    var items = $$(selector).map(function (el) {
      return {
        el: el,
        html: el.innerHTML,
        hidden: el.hidden,
        display: el.style.display,
      };
    });

    var zh = {
      "What You Will Learn": "课程内容",
      "Clinical Principle": "临床原则",
      "Learning Resources": "学习资源",
      "Academic Calendar": "学术日历",
      "About EBJIS in China": "关于 EBJIS 在中国",
      "Take Part": "参与",
      "Chengdu 2027": "成都 2027",
      "Organized by EBJIS": "组织机构",
      "Write to Us": "联系我们",
      "About EBJIS": "关于 EBJIS",
      "Learning Objectives": "学习目标",
      "Fees & Details": "费用与详情",
      "Our Approach": "我们的做法",
      "FAQ · 联系相关": "常见问题",
      "Save the date": "会议日期",
      "JANUARY 2027": "2027 年 1 月",
      "DATE": "日期",
      "CITY": "城市",
      "EBJIS · CERTIFICATE": "EBJIS · 培训证书",
      Date: "日期",
      Venue: "地点",
      Language: "语言",
      Participants: "名额",
      Format: "形式",
      Highlight: "亮点",
      Resources: "资源",
      Topics: "主题",
      Update: "更新",
      Explore: "导航",
      About: "关于",
      Contact: "联系",
      "Organized by": "主办",
      Past: "往期",
      "Upcoming · EBJIS Course": "即将举行 · EBJIS 课程",
      "VENUE · WEST CHINA HOSPITAL": "会场 · 华西医院",
      "Day 1 · Fundamentals of PJI and Bone Infection": "第一天 · PJI 与骨感染基础",
      "Day 2 · Clinical Knowledge of PJI and Bone Infection": "第二天 · PJI 与骨感染的临床知识",
      "International Faculty · EBJIS President 2025—2027": "国际讲师 · EBJIS 主席（2025—2027）",
      "International Faculty · EBJIS President 2021—2023": "国际讲师 · EBJIS 前主席（2021—2023）",
      "International Faculty · Deputy Head, ZMSI": "国际讲师 · ZMSI 副主任",
      "Honorary Chair · 名誉主席": "名誉主席",
      "Local Chair · 本地主席": "本地主席",
      "Committee": "委员会",
      "Academic": "学术",
      "Young Scholars": "青年学者",
      "Secretariat": "秘书处",
    };

    var cjk = /[\u3400-\u9fff]/;

    function translateEyebrow(text) {
      if (zh[text]) return zh[text];
      if (text.indexOf(" · ") !== -1) {
        var parts = text.split(" · ");
        var before = parts[0];
        var after = parts.slice(1).join(" · ");
        if (!cjk.test(before) && cjk.test(after)) return after.trim();
      }
      return text;
    }

    function restore() {
      items.forEach(function (item) {
        item.el.innerHTML = item.html;
        item.el.hidden = item.hidden;
        item.el.style.display = item.display;
      });
    }

    function applyChinese() {
      restore();
      items.forEach(function (item) {
        var el = item.el;
        var text = el.textContent.trim();
        if (!text) return;

        if (el.matches(".pass-en") || el.matches(".agenda-sub") && text.indexOf(" · ") === -1) {
          el.hidden = true;
          return;
        }

        if (el.matches(".brand-sub, .footer-brand__name span")) {
          el.textContent = "骨与关节感染 · 中国";
        } else if (el.matches(".org-card span")) {
          el.textContent = zh[text] || text;
        } else if (el.matches(".path-card__num")) {
          el.textContent = text.replace(/^PATH/, "路径");
        } else if (el.matches(".eyebrow")) {
          el.textContent = translateEyebrow(text);
        } else if (el.matches(".hero-subtitle")) {
          el.textContent = text.split(" · ")[0].trim();
        } else if (el.matches(".course-official")) {
          el.textContent = "EBJIS 中国基础培训课程 · 骨与关节感染基础与临床知识";
        } else if (el.matches(".agenda-sub")) {
          var parts = text.split(" · ");
          var last = parts[parts.length - 1].trim();
          last = last.replace(/^Moderator:\s*/, "主持：");
          if (last === "All faculty and audiences") last = "全体讲者与学员";
          el.textContent = last;
        } else if (el.matches(".agenda-section > span")) {
          el.textContent = text.replace(/^Section/i, "板块");
        } else if (el.matches(".agenda-section strong")) {
          el.textContent = text.split(" · ")[0].trim();
        } else if (el.matches(".agenda-section em")) {
          el.textContent = text.replace(/^Chair:\s*/, "主持：");
        } else if (el.matches(".faculty-role")) {
          el.textContent = zh[text] || text;
        } else if (el.matches(".module-num")) {
          el.textContent = text.replace(/^THEME/, "主题");
        } else if (el.matches(".map-card p")) {
          el.innerHTML = item.html.replace(/First Floor/g, "一楼");
        } else if (el.matches(".pass-admit")) {
          el.textContent = zh[text] || text;
        } else if (el.matches(".map-card__label")) {
          el.textContent = zh[text] || text;
        } else if (el.matches(".faculty-role")) {
          el.textContent = zh[text] || text;
        } else {
          el.textContent = zh[text] || text;
        }
      });
    }

    function setMode(mode, persist) {
      if (mode !== "en") mode = "zh";
      restore();
      if (mode === "zh") applyChinese();
      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.getAttribute("data-lang") === mode));
      });
      document.documentElement.setAttribute("data-ui-lang", mode);
      if (persist) {
        try {
          window.localStorage.setItem("ebjis-ui-lang", mode);
        } catch (error) {
          /* 本地 file:// 预览或隐私模式下可能禁止 localStorage */
        }
      }
    }

    var saved = "zh";
    try {
      saved = window.localStorage.getItem("ebjis-ui-lang") || "zh";
    } catch (error) {
      saved = "zh";
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        setMode(button.getAttribute("data-lang"), true);
      });
    });

    setMode(saved, false);
  }

  function markCurrentNav() {
    var current = window.location.pathname.split("/").pop() || "index.html";
    $$(".nav-link").forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === current) link.setAttribute("aria-current", "page");
    });
  }

  function boot() {
    initSiteConfig();
    markCurrentNav();
    initHeader();
    initMobileNav();
    initCountdowns();
    initReveal();
    initTabs();
    initSectionNav();
    initCopyButtons();
    initContactForms();
    $$("[data-resource-total]").forEach(function (el) {
      el.textContent = String(RESOURCES.length);
    });
    initResourcePreview();
    initResourceLibrary();
    initLanguageSwitch();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
