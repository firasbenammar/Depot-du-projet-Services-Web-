import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Product { id?: number; designation: string; prixht: number; stockdisponible: number; }

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>📦 Products</h1>
        <p class="subtitle">REST API — <span class="hl-green">port 8041</span></p>
      </div>

      <div class="card">
        <h3>{{ editing ? 'Edit Product' : 'Add New Product' }}</h3>
        <div class="form-row">
          <div class="field">
            <label>Designation</label>
            <input [(ngModel)]="form.designation" placeholder="Product name">
          </div>
          <div class="field">
            <label>Price HT (€)</label>
            <input type="number" [(ngModel)]="form.prixht" placeholder="0.00">
          </div>
          <div class="field">
            <label>Stock</label>
            <input type="number" [(ngModel)]="form.stockdisponible" placeholder="0">
          </div>
          <div class="field actions-field">
            <label>&nbsp;</label>
            <button class="btn btn-primary" (click)="editing ? update() : add()">
              {{ editing ? '💾 Update' : '➕ Add' }}
            </button>
            <button *ngIf="editing" class="btn btn-cancel" (click)="cancelEdit()">✕ Cancel</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div *ngIf="toast" class="toast" [class]="toastType">{{ toast }}</div>
        <table class="data-table">
          <thead>
            <tr><th>ID</th><th>Designation</th><th>Price HT</th><th>Stock</th><th>Actions</th></tr>
          </thead>
          <tbody>
            <tr *ngFor="let p of products">
              <td>{{ p.id }}</td>
              <td>{{ p.designation }}</td>
              <td>€{{ p.prixht | number:'1.2-2' }}</td>
              <td><span [class]="p.stockdisponible > 0 ? 'stock-ok' : 'stock-empty'">{{ p.stockdisponible }}</span></td>
              <td>
                <button class="btn-icon edit" (click)="editProduct(p)" title="Edit">✏️</button>
                <button class="btn-icon del" (click)="deleteProduct(p.id!)" title="Delete">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
        <div *ngIf="products.length === 0" class="empty">No products yet. Add one above!</div>
      </div>
    </div>`,
  styles: [`
    .page { max-width:1100px; }
    .page-header { margin-bottom:24px; }
    .page-header h1 { font-size:26px; font-weight:700; color:#e8ecf4; margin-bottom:4px; }
    .subtitle { color:#8b95a8; font-size:13px; }
    .hl-green { color:#2dd4a8; font-weight:600; }
    .card { background:#1a1f2e; border:1px solid #2e3548; border-radius:12px; padding:24px; margin-bottom:20px; }
    .card h3 { font-size:15px; font-weight:600; color:#e8ecf4; margin-bottom:16px; }
    .form-row { display:flex; gap:12px; flex-wrap:wrap; align-items:flex-end; }
    .field { display:flex; flex-direction:column; gap:6px; flex:1; min-width:130px; }
    .field label { font-size:12px; color:#8b95a8; font-weight:500; }
    .field input { background:#232838; border:1px solid #2e3548; border-radius:8px; padding:10px 12px; color:#e8ecf4; font-size:14px; outline:none; }
    .field input:focus { border-color:#4f8cff; }
    .actions-field { flex-direction:row !important; gap:8px; }
    .btn { padding:10px 20px; border:none; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer; transition:all .2s; }
    .btn-primary { background:#4f8cff; color:#fff; }
    .btn-primary:hover { background:#6ba3ff; }
    .btn-cancel { background:#2e3548; color:#8b95a8; }
    .data-table { width:100%; border-collapse:collapse; }
    .data-table th { text-align:left; padding:12px 16px; font-size:12px; color:#8b95a8; font-weight:600; border-bottom:1px solid #2e3548; background:#232838; }
    .data-table td { padding:12px 16px; font-size:14px; color:#e8ecf4; border-bottom:1px solid #2e3548; }
    .data-table tr:hover td { background:#2a3045; }
    .stock-ok { color:#2dd4a8; font-weight:600; }
    .stock-empty { color:#ff4d6a; font-weight:600; }
    .btn-icon { background:none; border:none; cursor:pointer; font-size:16px; padding:4px 8px; border-radius:6px; transition:background .2s; }
    .btn-icon.edit:hover { background:rgba(79,140,255,.15); }
    .btn-icon.del:hover { background:rgba(255,77,106,.15); }
    .empty { text-align:center; padding:40px; color:#5a6478; }
    .toast { padding:10px 16px; border-radius:8px; margin-bottom:16px; font-size:13px; font-weight:500; }
    .toast.success { background:rgba(45,212,168,.15); color:#2dd4a8; border:1px solid rgba(45,212,168,.3); }
    .toast.error { background:rgba(255,77,106,.15); color:#ff4d6a; border:1px solid rgba(255,77,106,.3); }
  `]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  form: Product = { designation:'', prixht:0, stockdisponible:0 };
  editing: Product | null = null;
  toast = ''; toastType = 'success';

  constructor(private http: HttpClient) {}
  ngOnInit() { this.load(); }

  load() { this.http.get<Product[]>('/produits').subscribe({ next: d => this.products = d, error: () => this.showToast('Failed to load products','error') }); }

  add() {
    this.http.post<Product>('/produits', this.form).subscribe({ next: () => { this.load(); this.reset(); this.showToast('Product added!'); }, error: () => this.showToast('Failed to add','error') });
  }
  editProduct(p: Product) { this.editing = p; this.form = {...p}; }
  update() {
    this.http.put<Product>('/produits/'+this.editing!.id, this.form).subscribe({ next: () => { this.load(); this.cancelEdit(); this.showToast('Updated!'); }, error: () => this.showToast('Failed to update','error') });
  }
  deleteProduct(id: number) {
    if (confirm('Delete this product?')) this.http.delete('/produits/'+id).subscribe({ next: () => { this.load(); this.showToast('Deleted'); }, error: () => this.showToast('Failed','error') });
  }
  cancelEdit() { this.editing = null; this.reset(); }
  reset() { this.form = { designation:'', prixht:0, stockdisponible:0 }; }
  showToast(msg: string, type = 'success') { this.toast = msg; this.toastType = type; setTimeout(() => this.toast = '', 3000); }
}
