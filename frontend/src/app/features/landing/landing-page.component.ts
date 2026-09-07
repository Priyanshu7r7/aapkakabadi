import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div style="overflow-x: hidden; width: 100%; position: relative;">
    <!-- Liquid Gradient Background -->
    <div class="liquid-bg">
      <div class="color-blob blob-green"></div>
      <div class="color-blob blob-mint"></div>
      <div class="color-blob blob-yellow"></div>
      <div class="noise-overlay"></div>
    </div>

    <!-- Navigation -->
    <nav class="premium-nav">
      <div class="nav-brand">
        <div class="logo-circle">♻</div>
        <span class="logo-text">Aapka<strong>Kabadi</strong></span>
      </div>
      <div class="nav-menu">
        <a href="#how-it-works" class="hover-underline">How it works</a>
        <a href="#prices" class="hover-underline">Live Prices</a>
        <a href="#about" class="hover-underline">Our Story</a>
      </div>
      <div class="nav-actions">
        <a routerLink="/login" [queryParams]="{mode: 'register'}" class="nav-btn-playful">
          <span class="btn-text">Get Started</span>
          <span class="btn-hover-bg"></span>
        </a>
      </div>
    </nav>

    <!-- Price Marquee Ribbon -->
    <div class="price-ribbon-container" *ngIf="scrapTypes.length > 0">
      <div class="price-ribbon-track">
        <!-- Duplicate for seamless loop -->
        <div class="price-ribbon-content">
          <span class="ribbon-item" *ngFor="let rate of scrapTypes">
            <span class="r-icon">{{getEmojiForScrapType(rate.name)}}</span> 
            <span class="r-name">{{rate.name}}</span> 
            <span class="r-price">₹{{rate.current_rate_per_kg}}/kg</span>
          </span>
        </div>
        <div class="price-ribbon-content" aria-hidden="true">
          <span class="ribbon-item" *ngFor="let rate of scrapTypes">
            <span class="r-icon">{{getEmojiForScrapType(rate.name)}}</span> 
            <span class="r-name">{{rate.name}}</span> 
            <span class="r-price">₹{{rate.current_rate_per_kg}}/kg</span>
          </span>
        </div>
        <div class="price-ribbon-content" aria-hidden="true">
          <span class="ribbon-item" *ngFor="let rate of scrapTypes">
            <span class="r-icon">{{getEmojiForScrapType(rate.name)}}</span> 
            <span class="r-name">{{rate.name}}</span> 
            <span class="r-price">₹{{rate.current_rate_per_kg}}/kg</span>
          </span>
        </div>
      </div>
    </div>

    <!-- HERO SECTION -->
    <header class="hero-premium">
      
      <!-- Center Content -->
      <div class="hero-content">
        <div class="pill-badge animate-fade-in">
          <div class="green-dot"></div>
          Bihar Sharif's Premium Scrap Network
        </div>

        <h1 class="hero-h1 animate-slide-up" style="animation-delay: 0.1s;">
          Recycle Smart.<br/>
          <span class="magic-text">Earn Instantly.</span>
        </h1>

        <p class="hero-sub animate-slide-up" style="animation-delay: 0.2s;">
          Experience the most professional doorstep scrap pickup service. 
          Zero haggling, accurate digital weighing, and instant UPI payments straight to your account.
        </p>

        <div class="hero-ctas animate-slide-up" style="animation-delay: 0.3s;">
          <a routerLink="/login" [queryParams]="{mode: 'register'}" class="btn-massive-playful">
            <span class="btn-content">
              Schedule Free Pickup
              <span class="btn-arrow">→</span>
            </span>
          </a>
          
          <div class="hero-social-proof">
            <div class="avatar-group">
              <img src="https://i.pravatar.cc/100?img=11" alt="User">
              <img src="https://i.pravatar.cc/100?img=22" alt="User">
              <img src="https://i.pravatar.cc/100?img=33" alt="User">
            </div>
            <div class="proof-text">
              <div class="stars">★★★★★</div>
              <span>Trusted by 500+ locals</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Playful Floating Elements -->
      <div class="floating-gallery">
        <!-- Dashboard Mockup -->
        <div class="float-item item-dash">
          <div class="item-inner">
            <img src="assets/dashboard.png" alt="Dashboard">
          </div>
        </div>

        <!-- 3D Recycling Scene -->
        <div class="float-item item-scene">
          <div class="item-inner">
            <img src="assets/hero.png" alt="Recycling">
          </div>
        </div>

        <!-- Weighing Scale & Coins -->
        <div class="float-item item-scale">
          <div class="item-inner">
            <img src="assets/scale_coins.png" alt="Scale">
          </div>
        </div>

        <!-- Interactive Price Tags -->
        <div class="float-tag tag-1">
          <div class="tag-icon">🔌</div>
          <div class="tag-col">
            <span class="tag-name">Copper</span>
            <span class="tag-price">₹650/kg</span>
          </div>
        </div>

        <div class="float-tag tag-2">
          <div class="tag-icon">🥫</div>
          <div class="tag-col">
            <span class="tag-name">Aluminium</span>
            <span class="tag-price">₹120/kg</span>
          </div>
        </div>
      </div>

    </header>


    <!-- HOW IT WORKS (Glassmorphic Redesign) -->
    <section id="how-it-works" class="section section-process relative">
      <!-- Background glow to match hero -->
      <div class="process-glow pg-1"></div>
      <div class="process-glow pg-2"></div>
      
      <div class="container text-center relative z-10" style="position:relative; z-index: 10;">
        <div class="pill-badge-outline mb-4 mx-auto animate-fade-in" style="margin-bottom:20px;">Seamless Process</div>
        <h2 class="section-title">How It Works</h2>
        <p class="section-subtitle">A professional, transparent, and completely digital experience.</p>
        
        <div class="glass-process-grid">
          
          <!-- STEP 1 -->
          <div class="glass-process-card hover-3d">
            <div class="card-glow cg-mint"></div>
            <div class="step-header">
              <div class="step-number">01</div>
              <div class="step-icon-float">📱</div>
            </div>
            <h3 class="step-title">Book Online</h3>
            <p class="step-desc">Schedule a convenient time slot from any device in under 60 seconds.</p>
            <ul class="step-details">
              <li><span class="check">✓</span> Choose date & time</li>
              <li><span class="check">✓</span> Select scrap types</li>
              <li><span class="check">✓</span> Instant confirmation</li>
            </ul>
          </div>

          <!-- STEP 2 -->
          <div class="glass-process-card hover-3d mt-md">
            <div class="card-glow cg-emerald"></div>
            <div class="step-header">
              <div class="step-number">02</div>
              <div class="step-icon-float">⚖️</div>
            </div>
            <h3 class="step-title">Digital Weighing</h3>
            <p class="step-desc">Our verified professionals arrive with accurate, certified digital scales.</p>
            <ul class="step-details">
              <li><span class="check">✓</span> ISO certified scales</li>
              <li><span class="check">✓</span> Transparent process</li>
              <li><span class="check">✓</span> Zero hidden deductions</li>
            </ul>
          </div>

          <!-- STEP 3 -->
          <div class="glass-process-card hover-3d mt-lg">
            <div class="card-glow cg-blue"></div>
            <div class="step-header">
              <div class="step-number">03</div>
              <div class="step-icon-float">💸</div>
            </div>
            <h3 class="step-title">Instant Payment</h3>
            <p class="step-desc">Receive your money instantly via UPI or cash before we leave your door.</p>
            <ul class="step-details">
              <li><span class="check">✓</span> Immediate UPI transfer</li>
              <li><span class="check">✓</span> Cash options available</li>
              <li><span class="check">✓</span> Digital receipt generated</li>
            </ul>
          </div>

        </div>
      </div>
    </section>

    <!-- LIVE PRICES -->
    <section id="prices" class="section section-gray">
      <div class="container text-center">
        <h2 class="section-title">Transparent Rates</h2>
        <p class="section-subtitle">Updated daily from national exchanges.</p>
        
        <div class="prices-grid fade-in" *ngIf="!isLoading && scrapTypes.length > 0">
          
          <div *ngFor="let scrap of scrapTypes" class="price-card hover-lift" [ngClass]="{'popular': isPopular(scrap.name)}">
            <div class="card-glow" [ngClass]="getGlowClass(scrap.name)"></div>
            <div *ngIf="isPopular(scrap.name)" class="popular-badge">MOST SOLD</div>
            <div class="p-icon-emoji">{{ getEmojiForScrapType(scrap.name) }}</div>
            <h3>{{ scrap.name }}</h3>
            <div class="p-value">₹{{ scrap.current_rate_per_kg }}<span class="p-unit">/kg</span></div>
            <div class="p-trend up">▲ Updated Today</div>
          </div>

        </div>
        
        <div *ngIf="isLoading" class="fade-in" style="padding: 40px; text-align: center; color: #64748b; background: rgba(255,255,255,0.5); border-radius: 20px; border: 1px dashed #cbd5e1; margin-top: 20px;">
          <div class="spinner"></div>
          <h4 style="margin:0 0 10px 0; font-size:1.2rem; color: #334155;">Fetching Live Rates...</h4>
        </div>

        <div *ngIf="!isLoading && scrapTypes.length === 0" class="fade-in" style="padding: 40px; text-align: center; color: #64748b; background: rgba(255,255,255,0.5); border-radius: 20px; border: 1px dashed #cbd5e1; margin-top: 20px;">
          <h4 style="margin:0 0 10px 0; font-size:1.2rem; color: #334155;">Rates Updating</h4>
          <p style="margin:0;">Live scrap rates are currently being synced. Please check back shortly!</p>
        </div>
      </div>
    </section>

    <!-- IMPACT SECTION -->
    <section id="impact" class="section section-white relative" style="padding-bottom: 40px;">
      <div class="container text-center">
        <div class="pill-badge-outline mb-4 mx-auto animate-fade-in" style="margin-bottom:20px; color: #f59e0b; border-color: rgba(245,158,11,0.4);">Our Impact</div>
        <h2 class="section-title">Sustainability in Numbers</h2>
        <p class="section-subtitle">Join thousands of households making Bihar Sharif greener.</p>

        <div class="impact-grid mt-5">
          <div class="impact-card">
            <div class="i-icon">🌍</div>
            <div class="i-number">50,000+</div>
            <div class="i-label">Kgs Recycled</div>
          </div>
          <div class="impact-card">
            <div class="i-icon">🌳</div>
            <div class="i-number">2,500+</div>
            <div class="i-label">Trees Saved</div>
          </div>
          <div class="impact-card">
            <div class="i-icon">🤝</div>
            <div class="i-number">10,000+</div>
            <div class="i-label">Happy Families</div>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES BENTO GRID -->
    <section id="features" class="section section-gray relative" style="padding-top: 40px;">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="section-title">Why Choose Aapka Kabadi?</h2>
          <p class="section-subtitle">We've completely re-engineered the scrap selling experience.</p>
        </div>

        <div class="bento-grid">
          <div class="bento-item bento-large">
            <div class="bento-content">
              <h3>Instant Digital Payouts</h3>
              <p>No more waiting for cash. We scan a QR code and the money is in your bank account before our pickup truck leaves your driveway.</p>
            </div>
            <div class="bento-visual">💸</div>
          </div>
          
          <div class="bento-item bento-medium bg-mint">
            <div class="bento-content">
              <h3>Verified Partners</h3>
              <p>Every pickup agent is background checked, trained, and verified for your absolute safety.</p>
            </div>
            <div class="bento-visual">🛡️</div>
          </div>

          <div class="bento-item bento-medium">
            <div class="bento-content">
              <h3>ISO Certified Scales</h3>
              <p>100% accurate digital weighing right in front of you. Zero deductions, complete transparency.</p>
            </div>
            <div class="bento-visual">⚖️</div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER PRO -->
    <footer class="footer-pro">
      <div class="container">
        <!-- CTA Section -->
        <div class="footer-cta text-center">
          <h2 class="footer-title text-white">Ready to clear out your scrap?</h2>
          <p class="text-slate-400" style="font-size: 1.2rem; margin-bottom: 40px;">Join thousands of families turning waste into wealth.</p>
          <a routerLink="/login" [queryParams]="{mode: 'register'}" class="btn-massive-playful" style="margin-bottom: 60px;">
            <span class="btn-content">Schedule Your Pickup <span class="btn-arrow">→</span></span>
          </a>
        </div>

        <div class="footer-divider"></div>

        <!-- Links Grid -->
        <div class="footer-links-grid">
          
          <div class="footer-brand-col">
            <div class="footer-brand text-white">
              <div class="logo-circle">♻</div> Aapka<strong>Kabadi</strong>
            </div>
            <p class="text-slate-400 mt-3" style="max-width: 280px; line-height: 1.6;">
              Bihar Sharif's first digital, transparent, and verified doorstep scrap pickup service.
            </p>
            <div class="social-icons mt-4">
              <a href="#" class="social-icon">𝕏</a>
              <a href="#" class="social-icon">in</a>
              <a href="#" class="social-icon">ig</a>
            </div>
          </div>

          <div class="footer-link-col">
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
            <a href="#">Contact</a>
          </div>

          <div class="footer-link-col">
            <h4>Services</h4>
            <a href="#">Household Pickup</a>
            <a href="#">Corporate Tie-ups</a>
            <a href="#">Live Rate Card</a>
            <a href="#">Society Drives</a>
          </div>

          <div class="footer-link-col">
            <h4>Enterprise Support</h4>
            <p class="text-slate-400 mt-2 mb-2" style="font-size: 0.95rem; line-height: 1.6;">
              C/O BHOLA NATH AZAD, KHANCHI GALI MORE,<br>
              BIHAR SHARIF, NALANDA, BIHAR, 803101
            </p>
            <a href="mailto:support@vakilbandhu.in" style="margin-bottom: 5px;">support@vakilbandhu.in</a>
            <a href="tel:+916299603396">+91 62996 03396</a>
          </div>

        </div>

        <!-- Bottom Bar -->
        <div class="footer-bottom d-flex justify-content-between align-items-center">
          <p class="mb-0 text-slate-500">© 2026 Aapka Kabadi. All rights reserved.</p>
          <div class="trust-badge">
            <span class="badge-icon">✓</span> ISO 9001 Certified
          </div>
        </div>
        <div class="text-center" style="margin-top: 15px;">
          <a routerLink="/admin/login" style="color: var(--text-muted); font-size: 0.85em; text-decoration: none; font-weight: 500; transition: color 0.3s;">Super Admin Portal &rarr;</a>
        </div>
      </div>
    </footer>
    </div>
  `,
  styles: [`
    /* GLOBAL UTILS */
    .section { padding: 80px 20px; }
    .section-white { background: #ffffff; }
    .section-gray { background: #f8fafc; }
    .container { max-width: 1200px; margin: 0 auto; }
    .section-title { font-size: 3.5rem; font-weight: 800; color: #0f172a; margin-bottom: 16px; letter-spacing: -1px; }
    .section-subtitle { font-size: 1.25rem; color: #64748b; margin-bottom: 40px; }

    /* LIQUID BACKGROUND */
    .liquid-bg {
      position: absolute; top: 0; left: 0; right: 0; height: 110vh;
      overflow: hidden; z-index: 0; background: #f8fafc;
    }
    .color-blob {
      position: absolute; border-radius: 50%; filter: blur(100px); opacity: 0.6;
      animation: drift 20s infinite alternate ease-in-out;
    }
    .blob-green { width: 800px; height: 800px; background: rgba(16,185,129,0.15); top: -200px; left: -200px; }
    .blob-mint { width: 600px; height: 600px; background: rgba(52,211,153,0.15); bottom: -100px; right: -100px; animation-delay: -5s; }
    .blob-yellow { width: 500px; height: 500px; background: rgba(245,158,11,0.08); top: 20%; left: 40%; animation-delay: -10s; }
    .noise-overlay {
      position: absolute; inset: 0;
      background-image: url('data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E');
      opacity: 0.03; mix-blend-mode: overlay; pointer-events: none;
    }

    /* PREMIUM NAVBAR */
    .premium-nav {
      position: relative; z-index: 100;
      display: flex; justify-content: space-between; align-items: center;
      padding: 24px 75px 24px 60px;
      box-sizing: border-box;
      width: 100%;
    }
    .nav-brand { display: flex; align-items: center; gap: 12px; font-size: 1.4rem; color: #0f172a; }
    .nav-brand strong { font-weight: 800; }
    .logo-circle {
      width: 40px; height: 40px; background: #10b981; color: white;
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      font-size: 1.2rem; box-shadow: 0 4px 15px rgba(16,185,129,0.3);
    }
    
    .nav-menu { display: flex; gap: 40px; }
    .hover-underline {
      position: relative; color: #475569; text-decoration: none; font-weight: 600; font-size: 1rem;
    }
    .hover-underline::after {
      content: ''; position: absolute; bottom: -4px; left: 0; width: 0%; height: 2px;
      background: #10b981; transition: width 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .hover-underline:hover::after { width: 100%; }
    .hover-underline:hover { color: #0f172a; }

    .nav-btn-playful {
      position: relative; display: inline-block; padding: 12px 28px;
      border-radius: 30px; background: transparent; text-decoration: none;
      border: 2px solid #0f172a; color: #0f172a; font-weight: 700;
      transition: color 0.3s ease;
    }
    .nav-btn-playful .btn-text { position: relative; z-index: 2; }
    .nav-btn-playful .btn-hover-bg {
      position: absolute; bottom: 0; left: 0; width: 100%; height: 0%;
      background: #0f172a; z-index: 1; transition: height 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      border-radius: 28px;
    }
    .nav-btn-playful:hover { color: white; }
    .nav-btn-playful:hover .btn-hover-bg { height: 100%; top: 0; bottom: auto; }

    /* PRICE RIBBON */
    .price-ribbon-container {
      background: #0f172a;
      color: white;
      padding: 10px 0;
      overflow: hidden;
      display: flex;
      position: relative;
      z-index: 99;
      border-bottom: 2px solid #10b981;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }
    .price-ribbon-track {
      display: flex;
      width: max-content;
      animation: marquee 40s linear infinite;
    }
    .price-ribbon-track:hover {
      animation-play-state: paused;
    }
    .price-ribbon-content {
      display: flex;
      padding-right: 50px;
    }
    .ribbon-item {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-right: 50px;
      font-size: 0.95rem;
      white-space: nowrap;
    }
    .ribbon-item .r-name {
      font-weight: 600;
      color: #cbd5e1;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .ribbon-item .r-price {
      color: #34d399;
      font-weight: 800;
    }
    
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(calc(-100% / 3)); }
    }

    /* HERO SECTION */
    .hero-premium {
      position: relative; z-index: 10;
      min-height: 75vh;
      display: flex; align-items: center; justify-content: center;
      padding: 60px 20px 0; overflow: visible;
    }
    
    /* Center Content */
    .hero-content {
      text-align: center; max-width: 800px; position: relative; z-index: 20;
      display: flex; flex-direction: column; align-items: center;
    }
    
    .pill-badge {
      display: inline-flex; align-items: center; gap: 10px;
      background: white; border-radius: 30px; padding: 8px 20px;
      font-size: 0.9rem; font-weight: 700; color: #0f172a;
      box-shadow: 0 10px 30px rgba(0,0,0,0.05); margin-bottom: 30px;
      border: 1px solid rgba(255,255,255,0.5); backdrop-filter: blur(10px);
    }
    .green-dot { width: 8px; height: 8px; background: #10b981; border-radius: 50%; animation: pulse 2s infinite; }

    .hero-h1 {
      font-size: 6.5rem; font-weight: 800; color: #0f172a;
      line-height: 1.05; letter-spacing: -3px; margin-bottom: 30px;
    }
    .magic-text {
      background: linear-gradient(135deg, #10b981, #059669, #0ea5e9);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-size: 200% 200%; animation: gradientFlow 4s ease infinite;
    }

    .hero-sub {
      font-size: 1.35rem; color: #475569; line-height: 1.7; max-width: 650px;
      margin-bottom: 50px; margin-left: auto; margin-right: auto;
    }

    /* Massive Playful Button */
    .hero-ctas { display: flex; flex-direction: column; align-items: center; gap: 30px; }
    
    .btn-massive-playful {
      display: inline-block; padding: 22px 50px;
      background: #10b981; border-radius: 50px;
      color: white; font-size: 1.35rem; font-weight: 800; text-decoration: none;
      box-shadow: 0 15px 35px rgba(16,185,129,0.3);
      position: relative; overflow: visible;
      transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease;
    }
    .btn-massive-playful:hover {
      transform: translateY(-8px) scale(1.05);
      box-shadow: 0 25px 45px rgba(16,185,129,0.4);
      background: #0ea5e9; /* Playful color change on hover */
    }
    .btn-massive-playful .btn-content { display: flex; align-items: center; gap: 12px; position: relative; z-index: 2; }
    .btn-massive-playful .btn-arrow { display: inline-block; transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
    .btn-massive-playful:hover .btn-arrow { transform: translateX(8px) scale(1.2); }

    .hero-social-proof { display: flex; align-items: center; gap: 16px; }
    .avatar-group { display: flex; }
    .avatar-group img {
      width: 40px; height: 40px; border-radius: 50%; border: 3px solid white;
      margin-left: -12px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), margin 0.3s;
    }
    .avatar-group img:first-child { margin-left: 0; }
    .hero-social-proof:hover .avatar-group img { margin-left: 2px; transform: translateY(-4px) scale(1.1); }
    .proof-text { text-align: left; }
    .proof-text .stars { color: #f59e0b; font-size: 1rem; line-height: 1; margin-bottom: 2px; }
    .proof-text span { color: #64748b; font-size: 0.9rem; font-weight: 600; }

    /* FLOATING GALLERY (Playful Hover Cards) */
    .floating-gallery { position: absolute; inset: 0; z-index: 5; pointer-events: none; }
    .float-item, .float-tag { position: absolute; pointer-events: auto; }
    
    .item-inner {
      background: white; border-radius: 24px; padding: 8px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.08); border: 1px solid rgba(255,255,255,0.8);
      transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      transform-style: preserve-3d;
      perspective: 1000px;
    }
    .item-inner img { border-radius: 16px; width: 100%; display: block; }
    
    /* Playful Hover State for Images */
    .float-item:hover .item-inner {
      transform: scale(1.2) rotate(0deg) translateY(-20px) !important;
      box-shadow: 0 40px 80px rgba(16,185,129,0.25);
      z-index: 100;
    }

    .item-dash { width: 280px; top: 15%; left: 4%; animation: float1 10s ease-in-out infinite alternate; }
    .item-dash .item-inner { transform: rotate(-8deg); }
    
    .item-scene { width: 320px; top: 8%; right: 4%; animation: float2 12s ease-in-out infinite alternate-reverse; }
    .item-scene .item-inner { transform: rotate(6deg); }
    
    .item-scale { width: 240px; bottom: 15%; right: 10%; animation: float3 9s ease-in-out infinite alternate; }
    .item-scale .item-inner { transform: rotate(-5deg); }

    /* Floating tags */
    .float-tag {
      display: flex; align-items: center; gap: 12px;
      background: rgba(255,255,255,0.9); backdrop-filter: blur(10px);
      padding: 12px 20px; border-radius: 20px; border: 1px solid white;
      box-shadow: 0 15px 35px rgba(0,0,0,0.08);
      transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .float-tag:hover { transform: scale(1.15) translateY(-10px) !important; box-shadow: 0 25px 50px rgba(16,185,129,0.2); }
    .tag-icon { font-size: 1.8rem; }
    .tag-col { display: flex; flex-direction: column; }
    .tag-name { font-size: 0.85rem; font-weight: 700; color: #64748b; text-transform: uppercase; }
    .tag-price { font-size: 1.2rem; font-weight: 800; color: #0f172a; }

    .tag-1 { top: 45%; left: 22%; animation: float3 8s ease-in-out infinite alternate-reverse; }
    .tag-2 { bottom: 25%; left: 8%; animation: float2 11s ease-in-out infinite alternate; }

    /* PROCESS SECTION REDESIGN (Glassmorphic) */
    .section-process {
      background: #f8fafc;
      position: relative;
      overflow: hidden;
      padding: 40px 20px 60px;
    }
    .process-glow {
      position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0.4; pointer-events: none;
    }
    .pg-1 { width: 600px; height: 600px; background: rgba(16,185,129,0.1); top: -100px; left: -100px; }
    .pg-2 { width: 500px; height: 500px; background: rgba(14,165,233,0.08); bottom: -100px; right: -100px; }
    
    .pill-badge-outline {
      display: inline-flex;
      border: 1px solid rgba(16,185,129,0.4);
      color: #10b981;
      padding: 6px 18px;
      border-radius: 30px;
      font-size: 0.85rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .glass-process-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 40px;
      margin-top: 60px;
      align-items: start;
    }
    
    .glass-process-card {
      background: rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,1);
      border-radius: 32px;
      padding: 50px 40px;
      text-align: left;
      box-shadow: 0 20px 50px rgba(0,0,0,0.04), inset 0 2px 0 rgba(255,255,255,0.8);
      position: relative;
      overflow: hidden;
      transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    
    .hover-3d:hover {
      transform: translateY(-20px) scale(1.03);
      box-shadow: 0 40px 80px rgba(16,185,129,0.15), inset 0 2px 0 rgba(255,255,255,0.9);
      background: rgba(255, 255, 255, 0.9);
    }
    
    .step-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      position: relative;
      z-index: 2;
    }
    
    .step-number {
      font-size: 5rem;
      font-weight: 900;
      color: transparent;
      -webkit-text-stroke: 2px rgba(16,185,129,0.3);
      line-height: 1;
      transition: all 0.4s ease;
    }
    .hover-3d:hover .step-number {
      -webkit-text-stroke: 2px rgba(16,185,129,0.8);
      text-shadow: 0 10px 30px rgba(16,185,129,0.2);
    }
    
    .step-icon-float {
      font-size: 3rem;
      background: white;
      width: 70px;
      height: 70px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 20px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.08);
      animation: floatSm 6s ease-in-out infinite alternate;
    }
    
    .step-title {
      font-size: 1.8rem;
      font-weight: 800;
      color: #0f172a;
      margin-bottom: 16px;
      position: relative;
      z-index: 2;
    }
    
    .step-desc {
      font-size: 1.1rem;
      color: #64748b;
      line-height: 1.7;
      margin-bottom: 30px;
      position: relative;
      z-index: 2;
    }
    
    .step-details {
      list-style: none;
      padding: 0;
      margin: 0;
      position: relative;
      z-index: 2;
    }
    
    .step-details li {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
      font-size: 1rem;
      color: #334155;
      font-weight: 600;
    }
    
    .step-details .check {
      color: white;
      background: #10b981;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      box-shadow: 0 4px 10px rgba(16,185,129,0.3);
    }
    
    .cg-mint { background: #34d399; }
    .cg-emerald { background: #10b981; }
    .cg-blue { background: #0ea5e9; }
    
    .mt-md { margin-top: 40px; }
    .mt-lg { margin-top: 80px; }

    /* PRICES SECTION (Hover Lift Effect) */
    .prices-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
    
    .hover-lift {
      background: white; border-radius: 30px; padding: 50px 40px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.03); border: 1px solid rgba(0,0,0,0.04);
      transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
      position: relative; overflow: hidden;
    }
    .hover-lift:hover {
      transform: translateY(-15px) scale(1.02);
      box-shadow: 0 30px 60px rgba(0,0,0,0.08);
    }
    
    .price-card.popular { border: 2px solid #10b981; box-shadow: 0 15px 40px rgba(16,185,129,0.1); }
    .popular-badge {
      position: absolute; top: 0; left: 50%; transform: translateX(-50%);
      background: #10b981; color: white; padding: 8px 24px;
      border-radius: 0 0 16px 16px; font-weight: 800; font-size: 0.85rem; letter-spacing: 1px;
    }
    .p-icon-emoji { font-size: 3.5rem; margin-bottom: 20px; }
    .price-card h3 { font-size: 1.6rem; color: #64748b; margin-bottom: 12px; }
    .p-value { font-size: 4.5rem; font-weight: 800; color: #0f172a; margin-bottom: 20px; line-height: 1; }
    .p-unit { font-size: 1.2rem; color: #94a3b8; font-weight: 600; }
    .p-trend { display: inline-block; padding: 8px 20px; border-radius: 30px; font-weight: 700; font-size: 0.95rem; }
    .p-trend.up { background: rgba(16,185,129,0.1); color: #10b981; }
    .p-trend.neutral { background: rgba(100,116,139,0.1); color: #64748b; }

    /* FOOTER PREMIUM */
    .footer-premium { background: white; padding: 120px 20px 40px; border-top: 1px solid rgba(0,0,0,0.05); }
    .footer-title { font-size: 3.5rem; font-weight: 800; color: #0f172a; margin-bottom: 40px; }
    .footer-brand { display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 2rem; color: #0f172a; margin-bottom: 16px; }
    .footer-brand strong { font-weight: 800; }
    .copyright { color: #64748b; font-size: 1rem; }

    /* ANIMATIONS */
    .animate-slide-up { opacity: 0; transform: translateY(30px); animation: slideUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
    .animate-fade-in { opacity: 0; animation: fadeIn 1s ease forwards; }

    @keyframes slideUp { to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { to { opacity: 1; } }
    @keyframes pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.5); } 50% { box-shadow: 0 0 0 8px rgba(16,185,129,0); } }
    @keyframes drift { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(50px, -50px) scale(1.1); } }
    @keyframes gradientFlow { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
    
    @keyframes float1 { 0% { transform: translateY(0); } 100% { transform: translateY(-30px); } }
    @keyframes float2 { 0% { transform: translateY(0); } 100% { transform: translateY(-20px); } }
    @keyframes float3 { 0% { transform: translateY(0); } 100% { transform: translateY(-25px); } }
    @keyframes floatSm { 0% { transform: translateY(0); } 100% { transform: translateY(-10px); } }

    /* IMPACT GRID */
    .impact-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-top: 60px; }
    .impact-card { 
      padding: 50px 30px; 
      background: white; 
      border-radius: 30px; 
      box-shadow: 0 10px 40px rgba(0,0,0,0.03); 
      border: 1px solid rgba(0,0,0,0.02);
      transition: all 0.4s ease;
    }
    .impact-card:hover { transform: translateY(-10px); box-shadow: 0 20px 50px rgba(16,185,129,0.1); }
    .i-icon { font-size: 4rem; margin-bottom: 20px; }
    .i-number { font-size: 3.5rem; font-weight: 900; color: #0f172a; margin-bottom: 10px; letter-spacing: -1px; }
    .i-label { font-size: 1.2rem; color: #64748b; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;}

    /* BENTO GRID */
    .bento-grid { 
      display: grid; 
      grid-template-columns: repeat(2, 1fr); 
      gap: 30px; 
    }
    .bento-item { 
      background: white; 
      border-radius: 30px; 
      padding: 50px; 
      box-shadow: 0 10px 30px rgba(0,0,0,0.03);
      display: flex;
      justify-content: space-between;
      align-items: center;
      overflow: hidden;
      position: relative;
      transition: all 0.4s ease;
    }
    .bento-item:hover { transform: scale(1.02); }
    .bento-large { grid-column: span 2; background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: white; }
    .bento-large h3 { color: white; }
    .bento-large p { color: #94a3b8; font-size: 1.2rem; }
    .bento-medium { flex-direction: column; align-items: flex-start; text-align: left; justify-content: flex-start;}
    .bg-mint { background: #ecfdf5; border: 1px solid #d1fae5; }
    .bento-content { max-width: 60%; z-index: 2; }
    .bento-medium .bento-content { max-width: 100%; }
    .bento-item h3 { font-size: 2.2rem; font-weight: 800; margin-bottom: 15px; color: #0f172a; }
    .bento-item p { font-size: 1.1rem; color: #64748b; line-height: 1.6; }
    .bento-visual { font-size: 8rem; line-height: 1; opacity: 0.9; position: absolute; right: 40px; bottom: 20px; transition: transform 0.5s ease; }
    .bento-large .bento-visual { opacity: 1; right: 100px; bottom: -20px; font-size: 14rem; transform: translateY(20px); }
    .bento-item:hover .bento-visual { transform: translateY(-10px) scale(1.1); }
    .bento-medium .bento-visual { position: static; font-size: 6rem; margin-top: 40px; }

    /* FOOTER PRO */
    .footer-pro { background: #0f172a; color: white; padding: 100px 20px 40px; position: relative; overflow: hidden; }
    .footer-cta { margin-bottom: 80px; }
    .footer-title.text-white { color: white; font-size: 3.5rem; margin-bottom: 15px; }
    .text-slate-400 { color: #94a3b8; }
    .footer-divider { height: 1px; background: rgba(255,255,255,0.1); margin-bottom: 60px; }
    
    .footer-links-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 60px; text-align: left; }
    .footer-brand { display: flex; align-items: center; gap: 12px; font-size: 2rem; color: white; }
    .footer-brand strong { font-weight: 800; }
    
    .social-icons { display: flex; gap: 15px; }
    .social-icon { 
      width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,0.1); 
      display: flex; align-items: center; justify-content: center; color: white; 
      text-decoration: none; font-weight: bold; transition: all 0.3s;
    }
    .social-icon:hover { background: #10b981; transform: translateY(-3px); }
    
    .footer-link-col h4 { font-size: 1.1rem; font-weight: 700; margin-bottom: 25px; color: white; text-transform: uppercase; letter-spacing: 1px; }
    .footer-link-col a { display: block; color: #94a3b8; text-decoration: none; margin-bottom: 15px; font-size: 1rem; transition: color 0.2s; }
    .footer-link-col a:hover { color: #10b981; }
    
    .footer-bottom { display: flex; justify-content: space-between; align-items: center; padding-top: 30px; border-top: 1px solid rgba(255,255,255,0.1); }
    .copyright { color: #64748b; font-size: 0.9rem; }
    .footer-bottom-links { color: #64748b; font-size: 0.9rem; display: flex; gap: 20px; }

    /* RESPONSIVE */
    @media (max-width: 1200px) {
      .premium-nav { padding: 24px 40px; }
      .nav-menu { gap: 25px; }

      .floating-gallery { display: block; opacity: 0.6; } /* Reduce opacity so they don't distract */
      .item-dash { width: 200px; left: 1%; top: 10%; }
      .item-scene { width: 220px; right: 1%; top: 5%; }
      .item-scale { width: 160px; right: 2%; bottom: 20%; }
      .tag-1 { left: 5%; top: 40%; transform: scale(0.8); }
      .tag-2 { left: 2%; bottom: 15%; transform: scale(0.8); }

      .hero-h1 { font-size: 4.5rem; }
      .glass-process-grid, .prices-grid, .impact-grid { grid-template-columns: 1fr; }
      .bento-grid { grid-template-columns: 1fr; }
      .bento-large { grid-column: span 1; flex-direction: column; align-items: flex-start; }
      .bento-large .bento-content { max-width: 100%; }
      .bento-large .bento-visual { position: static; margin-top: 40px; transform: none; font-size: 8rem; }
      .mt-md, .mt-lg { margin-top: 0; }
    }
    @media (max-width: 992px) {
      .premium-nav { padding: 20px 24px; }
      .nav-menu { display: none; } /* Hide menu on smaller tablets to prevent squishing */
      .nav-brand .logo-text { font-size: 1.2rem; }
      
      .footer-links-grid { grid-template-columns: 1fr 1fr; }
      .footer-brand-col { grid-column: span 2; margin-bottom: 30px; }
      .floating-gallery { opacity: 0.3; } /* Fade out more on smaller tablets */
    }
    @media (max-width: 768px) {
      .floating-gallery { display: block; opacity: 0.15; pointer-events: none; } /* Show faintly in background */
      .item-dash { width: 120px; left: -10px; top: 5%; }
      .item-scene { width: 150px; right: -10px; top: 2%; }
      .item-scale { width: 100px; right: 5%; bottom: 10%; }
      .tag-1 { left: 2%; top: 30%; transform: scale(0.6); }
      .tag-2 { left: 2%; bottom: 20%; transform: scale(0.6); }

      .section { padding: 60px 20px; }
      .premium-nav { padding: 15px 20px; }
      .nav-brand { font-size: 1.2rem; }
      .nav-menu { display: none; }
      .hero-h1 { font-size: 3rem; margin-bottom: 20px; letter-spacing: -1px; }
      .hero-sub { font-size: 1.1rem; margin-bottom: 30px; }
      .btn-massive-playful { padding: 16px 30px; font-size: 1.1rem; }
      .hero-premium { padding-top: 40px; min-height: auto; padding-bottom: 60px; }
      .hero-social-proof { flex-direction: column; text-align: center; }
      .section-title { font-size: 2.2rem; }
      .section-subtitle { font-size: 1rem; margin-bottom: 40px; }
      .glass-process-card { padding: 30px 20px; }
      .step-icon-float { width: 50px; height: 50px; font-size: 2rem; }
      .step-number { font-size: 3.5rem; }
      .price-card { padding: 30px 20px; }
      .p-value { font-size: 3rem; }
      .impact-card { padding: 30px 20px; }
      .i-number { font-size: 2.5rem; }
      .bento-item { padding: 30px 20px; }
      .bento-item h3 { font-size: 1.5rem; }
      .bento-visual, .bento-large .bento-visual { font-size: 5rem; }
      .footer-title.text-white { font-size: 2rem; }
      .footer-pro { padding: 60px 20px 30px; }
      .footer-links-grid { grid-template-columns: 1fr; gap: 30px; margin-bottom: 40px; }
      .footer-brand-col { grid-column: span 1; }
      .footer-bottom { flex-direction: column; gap: 15px; text-align: center; }
    }
  `]
})
export class LandingPageComponent implements OnInit {
  scrapTypes: any[] = [];
  isLoading: boolean = true;
  
  constructor(private meta: Meta, private title: Title, private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.title.setTitle('Aapka Kabadi - Best Scrap Metal Prices in Bihar Sharif');
    this.meta.addTags([
      { name: 'description', content: 'Sell your household scrap metal in Bihar Sharif. Get live rates, free doorstep pickup, digital weighing and instant UPI payment.' },
      { name: 'keywords', content: 'Kabadiwala Bihar Sharif, Sell Scrap Metal, Copper price Bihar Sharif, Aluminum scrap, Online kabadiwala, scrap pickup' },
      { property: 'og:title', content: 'Aapka Kabadi - Best Scrap Metal Prices in Bihar Sharif' },
      { property: 'og:description', content: 'Free doorstep scrap pickup in Bihar Sharif. Instant UPI payment.' }
    ]);
    
    this.fetchScrapTypes();
  }

  fetchScrapTypes() {
    this.isLoading = true;
    this.http.get<any[]>(`/api/v1/scrap-types?t=${new Date().getTime()}`).subscribe({
      next: (data) => {
        this.scrapTypes = data || [];
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching scrap types', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getEmojiForScrapType(name: string): string {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('copper')) return '🔌';
    if (lowerName.includes('aluminium') || lowerName.includes('aluminum')) return '🥫';
    if (lowerName.includes('iron')) return '⚙️';
    if (lowerName.includes('brass')) return '🎺';
    if (lowerName.includes('paper')) return '📰';
    if (lowerName.includes('plastic')) return '🧴';
    return '📦';
  }

  getGlowClass(name: string): string {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('copper')) return 'cg-orange';
    if (lowerName.includes('aluminium') || lowerName.includes('aluminum')) return 'cg-green';
    if (lowerName.includes('iron')) return 'cg-slate';
    return 'cg-blue'; // Default glow
  }

  isPopular(name: string): boolean {
    const lowerName = name.toLowerCase();
    return lowerName.includes('aluminium') || lowerName.includes('aluminum');
  }
}
