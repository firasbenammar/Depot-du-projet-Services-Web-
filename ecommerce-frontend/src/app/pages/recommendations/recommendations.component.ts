import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Product { id: number; designation: string; prixht: number; }

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>✨ Recommendations</h1>
        <p class="subtitle">Python Flask — <span class="hl-yellow">port 5000</span></p>
      </div>
      <div class="controls">
        <div class="card">
          <h3>🎯 Product Recommendations</h3>
          <p class="desc">Find products frequently bought together</p>
          <div class="field">
            <label>Select Product</label>
            <select [(ngModel)]="selectedProductId">
              <option value="0" disabled>Choose a product</option>
              <option *ngFor="let p of products" [value]="p.id">{{ p.designation }}</option>
            </select>
          </div>
          <button class="btn btn-primary" style="margin-top:12px;width:100%" (click)="loadRecs()">✨ Get Recommendations</button>
        </div>
        <div class="card">
          <h3>💰 Budget Suggestions</h3>
          <p class="desc">Find the best products within your budget</p>
          <div class="field">
            <label>Budget (€)</label>
            <input type="number" [(ngModel)]="budget" min="0" placeholder="500">
          </div>
          <button class="btn btn-green" style="margin-top:12px;width:100%" (click)="loadSuggestions()">🔍 Find Products</button>
        </div>
      </div>

      <div class="card section">
        <h3>📈 Top Selling Products</h3>
        <div *ngFor="let p of topProducts; let i = index" class="product-row">
          <span class="rank">#{{ i + 1 }}</span>
          <div class="prod-info"><strong>{{ p.designation }}</strong><span>€{{ p.prixht | number:'1.2-2' }}</span></div>
          <span class="order-count">🛍 {{ p.order_count }} orders</span>
        </div>
        <div *ngIf="topProducts.length === 0" class="empty">No data yet — create some orders first!</div>
      </div>

      <div class="card section" *ngIf="recommendations.length > 0">
        <h3>✨ Recommended Products</h3>
        <div *ngFor="let r of recommendations" class="product-row rec">
          <span class="rec-icon">⭐</span>
          <div class="prod-info"><strong>{{ r.designation }}</strong><span>€{{ r.prixht | number:'1.2-2' }}</span></div>
        </div>
      </div>

      <div class="card section" *ngIf="suggestions.length > 0">
        <h3>💰 Within Budget (€{{ budget }})</h3>
        <div *ngFor="let s of suggestions" class="product-row bgt">
          <span class="rec-icon">✅</span>
          <div class="prod-info"><strong>{{ s.designation }}</strong><span>€{{ s.prixht | number:'1.2-2' }}</span></div>
          <span class="stock-tag">Stock: {{ s.stock }}</span>
        </div>
      </div>

      <div *ngIf="toast" class="toast" [class]="toastType">{{ toast }}</div>
    </div>`,
  styles: [`
    .page{max-width:1100px} .page-header{margin-bottom:24px}
    .page-header h1{font-size:26px;font-weight:700;color:#e8ecf4;margin-bottom:4px}
    .subtitle{color:#8b95a8;font-size:13px} .hl-yellow{color:#f7df1e;font-weight:600}
    .controls{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px}
    .card{background:#1a1f2e;border:1px solid #2e3548;border-radius:12px;padding:24px}
    .card h3{font-size:15px;font-weight:600;color:#e8ecf4;margin-bottom:8px}
    .desc{color:#5a6478;font-size:13px;margin-bottom:16px}
    .section{margin-bottom:20px}
    .field{display:flex;flex-direction:column;gap:6px}
    .field label{font-size:12px;color:#8b95a8;font-weight:500}
    .field input,.field select{background:#232838;border:1px solid #2e3548;border-radius:8px;padding:10px 12px;color:#e8ecf4;font-size:14px;outline:none;width:100%;box-sizing:border-box}
    .btn{padding:12px 20px;border:none;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s}
    .btn-primary{background:#4f8cff;color:#fff} .btn-primary:hover{background:#6ba3ff}
    .btn-green{background:#2dd4a8;color:#0f1219} .btn-green:hover{background:#3de8bc}
    .product-row{display:flex;align-items:center;gap:14px;padding:12px 16px;background:#232838;border:1px solid #2e3548;border-radius:10px;margin-bottom:8px;transition:all .2s}
    .product-row:hover{border-color:#4f8cff;transform:translateX(4px)}
    .product-row.rec{border-left:3px solid #4f8cff}
    .product-row.bgt{border-left:3px solid #2dd4a8}
    .rank{font-size:18px;font-weight:800;color:#4f8cff;min-width:32px;text-align:center}
    .rec-icon{font-size:20px;min-width:28px;text-align:center}
    .prod-info{display:flex;flex-direction:column;flex:1}
    .prod-info strong{font-size:14px;color:#e8ecf4}
    .prod-info span{font-size:12px;color:#2dd4a8;font-weight:600;margin-top:2px}
    .order-count{color:#5a6478;font-size:12px}
    .stock-tag{color:#5a6478;font-size:12px;background:#2e3548;padding:4px 10px;border-radius:20px}
    .empty{color:#5a6478;text-align:center;padding:24px;font-size:14px}
    .toast{position:fixed;bottom:24px;right:24px;padding:12px 20px;border-radius:10px;font-size:13px;font-weight:500}
    .toast.success{background:rgba(45,212,168,.15);color:#2dd4a8;border:1px solid rgba(45,212,168,.3)}
    .toast.error{background:rgba(255,77,106,.15);color:#ff4d6a;border:1px solid rgba(255,77,106,.3)}
  `]
})
export class RecommendationsComponent implements OnInit {
  products: Product[] = []; topProducts: any[] = []; recommendations: any[] = []; suggestions: any[] = [];
  selectedProductId = 0; budget = 500; toast = ''; toastType = 'success';

  constructor(private http: HttpClient) {}
  ngOnInit() { this.http.get<Product[]>('/produits').subscribe(d => this.products = d); this.loadTop(); }
  loadTop() { this.http.get<any>('/api/top-products').subscribe({ next: r => this.topProducts = r.top_products||[], error: () => this.showToast('Recommendation service not running (port 5000)','error') }); }
  loadRecs() { if(!this.selectedProductId) return; this.http.get<any>('/api/recommendations/'+this.selectedProductId).subscribe({ next: r => { this.recommendations = r.recommendations||[]; if(!this.recommendations.length) this.showToast('No specific recs — showing popular items'); }, error: () => this.showToast('Failed','error') }); }
  loadSuggestions() { this.http.get<any>('/api/suggestions?budget='+this.budget).subscribe({ next: r => { this.suggestions = r.suggestions||[]; if(!this.suggestions.length) this.showToast('No products in this budget range'); }, error: () => this.showToast('Failed','error') }); }
  showToast(msg: string, type='success') { this.toast=msg; this.toastType=type; setTimeout(()=>this.toast='',4000); }
}
