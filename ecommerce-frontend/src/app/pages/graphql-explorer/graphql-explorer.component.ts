import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-graphql-explorer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>🔗 GraphQL Explorer</h1>
        <p class="subtitle">GraphQL API — <span class="hl-pink">port 8083</span></p>
      </div>
      <div class="presets">
        <button class="preset-btn" *ngFor="let p of presets" (click)="query = p.query">{{ p.label }}</button>
      </div>
      <div class="grid">
        <div class="card">
          <h3>Query / Mutation</h3>
          <textarea class="query-area" [(ngModel)]="query" rows="14" spellcheck="false"></textarea>
          <button class="btn btn-gql" style="width:100%;margin-top:12px" (click)="run()" [disabled]="loading">
            {{ loading ? '⏳ Running...' : '▶ Run Query' }}
          </button>
        </div>
        <div class="card">
          <h3>Result</h3>
          <pre class="result-pre" [class.err]="isError">{{ resultJson }}</pre>
        </div>
      </div>
    </div>`,
  styles: [`
    .page{max-width:1100px} .page-header{margin-bottom:16px}
    .page-header h1{font-size:26px;font-weight:700;color:#e8ecf4;margin-bottom:4px}
    .subtitle{color:#8b95a8;font-size:13px} .hl-pink{color:#e535ab;font-weight:600}
    .presets{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px}
    .preset-btn{background:#1a1f2e;border:1px solid #2e3548;border-radius:8px;color:#8b95a8;padding:7px 14px;font-size:12px;cursor:pointer;transition:all .2s}
    .preset-btn:hover{border-color:#e535ab;color:#e8ecf4}
    .grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
    .card{background:#1a1f2e;border:1px solid #2e3548;border-radius:12px;padding:24px}
    .card h3{font-size:15px;font-weight:600;color:#e8ecf4;margin-bottom:16px}
    .query-area{width:100%;background:#232838;border:1px solid #2e3548;border-radius:8px;padding:14px;font-family:'Courier New',monospace;font-size:13px;color:#00d4ff;resize:vertical;outline:none;box-sizing:border-box}
    .query-area:focus{border-color:#e535ab}
    .btn{padding:12px 20px;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;transition:all .2s}
    .btn-gql{background:#e535ab;color:#fff} .btn-gql:hover{background:#f04bc2} .btn-gql:disabled{opacity:.6;cursor:not-allowed}
    .result-pre{background:#232838;border:1px solid #2e3548;border-radius:8px;padding:16px;font-family:'Courier New',monospace;font-size:12px;color:#2dd4a8;min-height:320px;overflow:auto;white-space:pre-wrap;margin:0}
    .result-pre.err{color:#ff4d6a}
  `]
})
export class GraphqlExplorerComponent {
  query = '{\n  getAllProducts {\n    id\n    designation\n    prixht\n    stockdisponible\n  }\n}';
  resultJson = 'Click ▶ Run Query to execute...';
  loading = false; isError = false;

  presets = [
    { label:'📦 All Products', query:'{\n  getAllProducts {\n    id\n    designation\n    prixht\n    stockdisponible\n  }\n}' },
    { label:'🛒 All Orders', query:'{\n  getAllCommandes {\n    id\n    clientName\n    clientTel\n    productId\n  }\n}' },
    { label:'🔍 Search Products', query:'{\n  searchProducts(designation: "phone") {\n    id\n    designation\n    prixht\n  }\n}' },
    { label:'💰 By Max Price', query:'{\n  getProductsByMaxPrice(maxPrice: 500.0) {\n    id\n    designation\n    prixht\n  }\n}' },
    { label:'➕ Create Product', query:'mutation {\n  createProduct(\n    designation: "New Product"\n    prixht: 49.99\n    stockdisponible: 100\n  ) {\n    id\n    designation\n  }\n}' },
    { label:'📝 Create Order', query:'mutation {\n  createCommande(\n    clientName: "John"\n    clientTel: "12345"\n    clientAddress: "Tunis"\n    productId: 1\n  ) {\n    id\n    clientName\n  }\n}' }
  ];

  constructor(private http: HttpClient) {}

  run() {
    this.loading = true; this.isError = false;
    this.http.post<any>('/graphql', { query: this.query }).subscribe({
      next: res => { this.loading = false; this.resultJson = JSON.stringify(res, null, 2); if (res.errors) this.isError = true; },
      error: err => { this.loading = false; this.isError = true; this.resultJson = JSON.stringify(err.error || err.message, null, 2); }
    });
  }
}
