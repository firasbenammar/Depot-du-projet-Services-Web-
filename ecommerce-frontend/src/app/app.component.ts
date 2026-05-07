import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <nav class="sidebar">
        <div class="sidebar-header">
          <div class="logo">🛒 <span>E-Commerce</span></div>
          <div class="logo-sub">SOA Platform</div>
        </div>
        <div class="nav-links">
          <a routerLink="/products" routerLinkActive="active" class="nav-item">
            📦 <span>Products</span> <span class="badge rest">REST</span>
          </a>
          <a routerLink="/orders" routerLinkActive="active" class="nav-item">
            🛒 <span>Orders</span> <span class="badge rest">REST</span>
          </a>
          <a routerLink="/invoice" routerLinkActive="active" class="nav-item">
            🧾 <span>Invoice</span> <span class="badge soap">SOAP</span>
          </a>
          <a routerLink="/graphql" routerLinkActive="active" class="nav-item">
            🔗 <span>GraphQL</span> <span class="badge gql">GQL</span>
          </a>
          <a routerLink="/recommendations" routerLinkActive="active" class="nav-item">
            ✨ <span>Recommendations</span> <span class="badge py">PY</span>
          </a>
        </div>
        <div class="sidebar-footer">Spring Boot + Angular · SOA</div>
      </nav>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-layout { display:flex; height:100vh; overflow:hidden; }
    .sidebar { width:240px; background:#1a1f2e; border-right:1px solid #2e3548; display:flex; flex-direction:column; flex-shrink:0; }
    .sidebar-header { padding:24px 20px 16px; border-bottom:1px solid #2e3548; }
    .logo { font-size:18px; font-weight:700; background:linear-gradient(135deg,#4f8cff,#00d4ff); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
    .logo-sub { font-size:10px; color:#5a6478; text-transform:uppercase; letter-spacing:2px; margin-top:4px; }
    .nav-links { flex:1; padding:12px; display:flex; flex-direction:column; gap:2px; }
    .nav-item { display:flex; align-items:center; gap:10px; padding:11px 14px; border-radius:10px; color:#8b95a8; text-decoration:none; font-size:13px; font-weight:500; transition:all .2s; }
    .nav-item:hover { background:#2a3045; color:#e8ecf4; }
    .nav-item.active { background:rgba(79,140,255,.12); color:#6ba3ff; }
    .badge { margin-left:auto; font-size:9px; font-weight:700; padding:2px 7px; border-radius:20px; text-transform:uppercase; }
    .badge.rest { background:rgba(45,212,168,.15); color:#2dd4a8; }
    .badge.soap { background:rgba(255,183,77,.15); color:#ffb74d; }
    .badge.gql { background:rgba(229,53,171,.15); color:#e535ab; }
    .badge.py { background:rgba(247,223,30,.15); color:#f7df1e; }
    .sidebar-footer { padding:14px 20px; border-top:1px solid #2e3548; font-size:10px; color:#5a6478; text-align:center; }
    .main-content { flex:1; overflow-y:auto; padding:32px; background:#0f1219; }
  `]
})
export class AppComponent {}
