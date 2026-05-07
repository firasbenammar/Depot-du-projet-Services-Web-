import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Product { id: number; designation: string; prixht: number; }
interface Order { id?: number; clientName: string; clientTel: string; clientAddress: string; productId: number; }

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>🛒 Orders</h1>
        <p class="subtitle">REST API — <span class="hl-green">port 8040</span></p>
      </div>
      <div class="card">
        <h3>Create New Order</h3>
        <div class="form-row">
          <div class="field"><label>Client Name</label><input [(ngModel)]="form.clientName" placeholder="John Doe"></div>
          <div class="field"><label>Phone</label><input [(ngModel)]="form.clientTel" placeholder="+216 XX XXX XXX"></div>
          <div class="field"><label>Address</label><input [(ngModel)]="form.clientAddress" placeholder="123 Main St"></div>
          <div class="field">
            <label>Product</label>
            <select [(ngModel)]="form.productId">
              <option value="0" disabled>Select a product</option>
              <option *ngFor="let p of products" [value]="p.id">{{ p.designation }} (€{{ p.prixht }})</option>
            </select>
          </div>
          <div class="field btn-field"><label>&nbsp;</label><button class="btn btn-primary" (click)="create()">🛒 Place Order</button></div>
        </div>
      </div>
      <div class="card">
        <div *ngIf="toast" class="toast" [class]="toastType">{{ toast }}</div>
        <table class="data-table">
          <thead><tr><th>ID</th><th>Client</th><th>Phone</th><th>Address</th><th>Product ID</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let o of orders">
              <td>{{ o.id }}</td><td>{{ o.clientName }}</td><td>{{ o.clientTel }}</td>
              <td>{{ o.clientAddress }}</td>
              <td><span class="product-badge">{{ o.productId }}</span></td>
              <td><button class="btn-icon del" (click)="deleteOrder(o.id!)">🗑️</button></td>
            </tr>
          </tbody>
        </table>
        <div *ngIf="orders.length === 0" class="empty">No orders yet.</div>
      </div>
    </div>`,
  styles: [`
    .page{max-width:1100px} .page-header{margin-bottom:24px}
    .page-header h1{font-size:26px;font-weight:700;color:#e8ecf4;margin-bottom:4px}
    .subtitle{color:#8b95a8;font-size:13px} .hl-green{color:#2dd4a8;font-weight:600}
    .card{background:#1a1f2e;border:1px solid #2e3548;border-radius:12px;padding:24px;margin-bottom:20px}
    .card h3{font-size:15px;font-weight:600;color:#e8ecf4;margin-bottom:16px}
    .form-row{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end}
    .field{display:flex;flex-direction:column;gap:6px;flex:1;min-width:140px}
    .field label{font-size:12px;color:#8b95a8;font-weight:500}
    .field input,.field select{background:#232838;border:1px solid #2e3548;border-radius:8px;padding:10px 12px;color:#e8ecf4;font-size:14px;outline:none}
    .field input:focus,.field select:focus{border-color:#4f8cff}
    .btn-field{flex-direction:row!important;gap:8px}
    .btn{padding:10px 20px;border:none;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s}
    .btn-primary{background:#4f8cff;color:#fff} .btn-primary:hover{background:#6ba3ff}
    .data-table{width:100%;border-collapse:collapse}
    .data-table th{text-align:left;padding:12px 16px;font-size:12px;color:#8b95a8;font-weight:600;border-bottom:1px solid #2e3548;background:#232838}
    .data-table td{padding:12px 16px;font-size:14px;color:#e8ecf4;border-bottom:1px solid #2e3548}
    .data-table tr:hover td{background:#2a3045}
    .product-badge{background:rgba(79,140,255,.15);color:#4f8cff;padding:4px 10px;border-radius:20px;font-weight:600;font-size:12px}
    .btn-icon{background:none;border:none;cursor:pointer;font-size:16px;padding:4px 8px;border-radius:6px}
    .btn-icon.del:hover{background:rgba(255,77,106,.15)}
    .empty{text-align:center;padding:40px;color:#5a6478}
    .toast{padding:10px 16px;border-radius:8px;margin-bottom:16px;font-size:13px;font-weight:500}
    .toast.success{background:rgba(45,212,168,.15);color:#2dd4a8;border:1px solid rgba(45,212,168,.3)}
    .toast.error{background:rgba(255,77,106,.15);color:#ff4d6a;border:1px solid rgba(255,77,106,.3)}
  `]
})
export class OrdersComponent implements OnInit {
  orders: Order[] = []; products: Product[] = [];
  form: Order = { clientName:'', clientTel:'', clientAddress:'', productId:0 };
  toast = ''; toastType = 'success';
  constructor(private http: HttpClient) {}
  ngOnInit() { this.load(); this.http.get<Product[]>('/produits').subscribe(d => this.products = d); }
  load() { this.http.get<Order[]>('/commandes').subscribe({ next: d => this.orders = d }); }
  create() {
    this.http.post<Order>('/commandes', this.form).subscribe({ next: () => { this.load(); this.form={clientName:'',clientTel:'',clientAddress:'',productId:0}; this.showToast('Order placed!'); }, error: () => this.showToast('Failed','error') });
  }
  deleteOrder(id: number) {
    if(confirm('Delete?')) this.http.delete('/commandes/'+id).subscribe({ next: () => { this.load(); this.showToast('Deleted'); } });
  }
  showToast(msg: string, type='success') { this.toast=msg; this.toastType=type; setTimeout(()=>this.toast='',3000); }
}
