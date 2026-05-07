import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface Product { id: number; designation: string; prixht: number; }

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>🧾 Invoice Calculator</h1>
        <p class="subtitle">SOAP Web Service — <span class="hl-yellow">port 8082</span></p>
      </div>
      <div class="grid">
        <div class="card">
          <h3>Calculate Invoice</h3>
          <div class="field">
            <label>Product</label>
            <select [(ngModel)]="selectedProductId" (change)="updatePreview()">
              <option value="0" disabled>Select a product</option>
              <option *ngFor="let p of products" [value]="p.id">{{ p.designation }} — €{{ p.prixht }}</option>
            </select>
          </div>
          <div class="field" style="margin-top:12px">
            <label>Quantity</label>
            <input type="number" [(ngModel)]="quantity" min="1" (input)="updatePreview()">
          </div>
          <button class="btn btn-soap" style="margin-top:16px;width:100%" (click)="calculate()" [disabled]="loading">
            {{ loading ? '⏳ Calculating...' : '🧾 Calculate Invoice' }}
          </button>
          <div *ngIf="toast" class="toast error" style="margin-top:12px">{{ toast }}</div>
        </div>

        <div class="card result-card" *ngIf="result">
          <h3>Invoice Result</h3>
          <div class="result-row"><span>Product</span><strong>{{ result.designation }}</strong></div>
          <div class="result-row"><span>Unit Price</span><strong>€{{ result.unitPrice | number:'1.2-2' }}</strong></div>
          <div class="result-row"><span>Quantity</span><strong>{{ result.quantity }}</strong></div>
          <hr>
          <div class="result-row"><span>Total HT</span><strong class="blue">€{{ result.totalHT | number:'1.2-2' }}</strong></div>
          <div class="result-row"><span>TVA (19%)</span><strong class="yellow">€{{ result.tva | number:'1.2-2' }}</strong></div>
          <hr>
          <div class="result-row total"><span>Total TTC</span><strong class="green">€{{ result.totalTTC | number:'1.2-2' }}</strong></div>
        </div>
      </div>

      <div class="card" style="margin-top:20px">
        <h3>📡 SOAP Request XML</h3>
        <pre class="xml-pre">{{ soapXml }}</pre>
      </div>
    </div>`,
  styles: [`
    .page{max-width:1100px} .page-header{margin-bottom:24px}
    .page-header h1{font-size:26px;font-weight:700;color:#e8ecf4;margin-bottom:4px}
    .subtitle{color:#8b95a8;font-size:13px} .hl-yellow{color:#ffb74d;font-weight:600}
    .grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
    .card{background:#1a1f2e;border:1px solid #2e3548;border-radius:12px;padding:24px}
    .card h3{font-size:15px;font-weight:600;color:#e8ecf4;margin-bottom:16px}
    .field{display:flex;flex-direction:column;gap:6px}
    .field label{font-size:12px;color:#8b95a8;font-weight:500}
    .field input,.field select{background:#232838;border:1px solid #2e3548;border-radius:8px;padding:10px 12px;color:#e8ecf4;font-size:14px;outline:none;width:100%}
    .field input:focus,.field select:focus{border-color:#ffb74d}
    .btn{padding:12px 20px;border:none;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;transition:all .2s}
    .btn-soap{background:#ffb74d;color:#0f1219}
    .btn-soap:hover{background:#ffc77d} .btn-soap:disabled{opacity:.6;cursor:not-allowed}
    .result-card{} .result-row{display:flex;justify-content:space-between;padding:10px 0;font-size:14px}
    .result-row span{color:#8b95a8} .result-row strong{color:#e8ecf4}
    .result-row.total{font-size:17px;padding:14px 0}
    .blue{color:#4f8cff!important} .yellow{color:#ffb74d!important} .green{color:#2dd4a8!important;font-size:20px!important}
    hr{border:none;border-top:1px solid #2e3548;margin:4px 0}
    .xml-pre{background:#232838;border:1px solid #2e3548;border-radius:8px;padding:16px;font-family:'Courier New',monospace;font-size:12px;color:#00d4ff;overflow-x:auto;white-space:pre-wrap;margin:0}
    .toast.error{background:rgba(255,77,106,.15);color:#ff4d6a;border:1px solid rgba(255,77,106,.3);padding:10px 16px;border-radius:8px;font-size:13px}
  `]
})
export class InvoiceComponent implements OnInit {
  products: Product[] = [];
  selectedProductId = 0; quantity = 1; loading = false;
  result: any = null; toast = ''; soapXml = '';

  constructor(private http: HttpClient) { this.updatePreview(); }
  ngOnInit() { this.http.get<Product[]>('/produits').subscribe(d => this.products = d); }

  updatePreview() {
    this.soapXml = `<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
    xmlns:inv="http://soap.com/invoice">
  <soapenv:Header/>
  <soapenv:Body>
    <inv:calculateInvoiceRequest>
      <inv:productId>${this.selectedProductId}</inv:productId>
      <inv:quantity>${this.quantity}</inv:quantity>
    </inv:calculateInvoiceRequest>
  </soapenv:Body>
</soapenv:Envelope>`;
  }

  calculate() {
    this.updatePreview(); this.loading = true; this.toast = '';
    const headers = new HttpHeaders({ 'Content-Type': 'text/xml', 'SOAPAction': '' });
    this.http.post('/ws', this.soapXml, { headers, responseType: 'text' }).subscribe({
      next: (xml: string) => { this.loading = false; this.parse(xml); },
      error: () => { this.loading = false; this.toast = 'SOAP call failed. Is the service running on port 8082?'; }
    });
  }

  parse(xml: string) {
    const doc = new DOMParser().parseFromString(xml, 'text/xml');
    const g = (tag: string) => { const el = doc.getElementsByTagNameNS('http://soap.com/invoice', tag)[0] || doc.getElementsByTagName(tag)[0]; return el ? el.textContent || '' : ''; };
    this.result = { designation: g('productDesignation'), unitPrice: parseFloat(g('unitPrice')||'0'), quantity: parseInt(g('quantity')||'0'), totalHT: parseFloat(g('totalHT')||'0'), tva: parseFloat(g('tva')||'0'), totalTTC: parseFloat(g('totalTTC')||'0') };
  }
}
