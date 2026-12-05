+++
keywords = [
"Yuxi Zhong", "Tibet", "Material Culture", "Religion", "Cat", "Ganzi", 
"Visual", "Ecology", "Multi-species Ethnography", "Xiangcheng", 
"Stove Cat", "Nehulay", "Vernacular Religion", "Intangible Cultural Heritage", 
"ICH", "Sonam Dorji", "钟誉熙", "乡城", "灶壁猫",  "吐宝鼠", "物质文化", "anthropology"
]
[paige.pages]
disable_collections = true
disable_pages = true
disable_sections = true
+++

<div class="hero-banner about-hero position-relative mb-5 shadow-sm">
{{< paige/image alt="Landscape of Xiangcheng" src="images/my_home.webp" class="w-100" style="display: block; height: auto;" >}}

<div class="about-hero-caption position-absolute bottom-0 start-0 w-100">
<div class="container">
    <h1 class="text-white mb-0 text-uppercase" 
        style="font-family: 'MyGillSans', sans-serif; font-size: calc(1rem + 2vw); letter-spacing: 0.15em; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">
        YUXI ZHONG
    </h1>
    <p class="text-white mt-1 mb-0" 
       style="font-family: 'MyJost', sans-serif; font-size: 1.2rem; letter-spacing: 0.05em; text-shadow: 1px 1px 4px rgba(0,0,0,0.5);">
        Materiality · Vernacular Culture · Visuality · Human–Animal Relations · Tibet
    </p>
</div>
</div>
</div>

<div class="about-intro">
    <div class="about-portrait">
        {{< paige/image alt="Yuxi Zhong" src="images/profile_pic_new.webp" class="img-fluid shadow-sm rounded-1" >}}
    </div>
    <div class="about-bio" style="font-family: 'Open Sans', sans-serif; font-size: 1.15rem; line-height: 1.8;">
        <p class="text-start bio-text about-greeting"><strong>Hi, I'm Yuxi Zhong. You can also call me Sonam Dorji!</strong></p>
        <p class="text-start bio-text">I study how objects, materials, images, and acts of making shape religious life, social memory, and people’s relationships with place. My work is grounded in long-term fieldwork in Xiangcheng (乡城), my hometown on the eastern edge of the Tibetan Plateau. My research explores visual and material culture, vernacular religion, craft knowledge, and human-animal relations.</p>
        <p class="text-start bio-text">Beyond my academic work, I am also drawn to Peking Opera, photography, animal welfare, and cooking.</p>
        <div class="about-contact">
            <p class="about-contact-label">Contact</p>
            <div class="about-contact-links">
                <a href="mailto:yuxi.zhonggg@gmail.com" aria-label="Email" title="Email">
                    <img class="about-icon-email" src="/images/about/email.webp" alt="" width="256" height="256">
                </a>
                <a href="/CV_Yuxi_Zhong.pdf" aria-label="Download CV" title="Download CV">
                    <img class="about-icon-cv" src="/images/about/cv.webp" alt="" width="256" height="256">
                </a>
                <a href="https://www.instagram.com/sonam_dorji__/" aria-label="Instagram" title="Instagram">
                    <img class="about-icon-instagram" src="/images/about/instagram.webp" alt="" width="256" height="256">
                </a>
                <a href="https://x.com/dorji0704/" aria-label="X" title="X">
                    <img class="about-icon-x" src="/images/about/x.webp" alt="" width="256" height="256">
                </a>
            </div>
        </div>
    </div>
</div>

<style>
/* --- 字体声明区 --- */
@font-face {
    font-family: 'MyGillSans';
    src: url('/fonts/GillSans.ttc') format('collection'), 
         url('/fonts/GillSans.ttc') format('truetype');
    font-weight: bold;
    font-style: normal;
}
@font-face {
    font-family: 'MyJost';
    src: url('/fonts/Jost-Regular.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
}
@font-face {
    font-family: 'Open Sans';
    src: url('/fonts/OpenSans.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
}

/* --- 布局与导航魔法 --- */
#paige-site-header {
    margin-top: 2rem !important;
}

#paige-site-menu a {
    font-family: 'MyJost', sans-serif !important;
    color: #008b8b !important;
    font-weight: 500 !important;
    letter-spacing: 0.05em !important;
    transition: color 0.2s ease-in-out, opacity 0.2s ease-in-out;
}

#paige-site-menu a:hover { color: #66cdcd !important; }
#paige-site-menu a:active { color: #004d4d !important; }

#paige-site-menu a.active,
#paige-site-menu a[aria-current="page"] {
    color: #004d4d !important; 
    font-weight: 700 !important; 
}

/* 隐藏顶部默认元素 */
#paige-site-title,
#paige-site-title a,
#paige-site-description {
    display: none !important;
}

/* 其他样式及白天文字默认颜色 */
#paige-page a { text-decoration: none !important; }

/* ==========================================
   白天模式的文字与链接颜色 (增强权重版)
   ========================================== */
.bio-text { color: #222 !important; }

/* ==========================================
   5. 夜间模式 (Dark Mode) 魔法
   ========================================== */

/* 1. 系统级别的夜间模式适配 */
@media (prefers-color-scheme: dark) {
    /* 导航栏 */
    #paige-site-menu a { color: #24F1FF !important; }
    #paige-site-menu a:hover { color: #B1F5FA !important; }
    #paige-site-menu a.active,
    #paige-site-menu a[aria-current="page"] { color: #FFFFFF !important; }
    
    .bio-text { color: #EDFAFF !important; }
}

/* 2. 兼容通过网页按钮手动切换的夜间模式 (Bootstrap 5 机制) */
[data-bs-theme="dark"] #paige-site-menu a { color: #24F1FF !important; }
[data-bs-theme="dark"] #paige-site-menu a:hover { color: #B1F5FA !important; }
[data-bs-theme="dark"] #paige-site-menu a.active,
[data-bs-theme="dark"] #paige-site-menu a[aria-current="page"] { color: #FFFFFF !important; }

[data-bs-theme="dark"] .bio-text { color: #EDFAFF !important; }

</style>
