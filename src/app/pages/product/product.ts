import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';       // Pour nz-row, nz-col, nzGutter    // Pour nz-button// Pour nz-icon      // Pour nz-badge
import { NzAvatarModule } from 'ng-zorro-antd/avatar';     // Pour nz-avatar et nz-avatar-group
import { NzTypographyModule } from 'ng-zorro-antd/typography';
import { FormsModule } from '@angular/forms';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSliderModule } from 'ng-zorro-antd/slider';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzBadgeModule } from 'ng-zorro-antd/badge';



@Component({
  selector: 'app-product',
  imports: [
    CommonModule, 
    RouterModule, 
    NzButtonModule, 
    NzLayoutModule,
    NzAvatarModule,
    NzGridModule,
    NzBadgeModule,
    NzCardModule,
    NzIconModule,
    NzTypographyModule,
    FormsModule,
    NzInputModule,
    NzSelectModule,
    NzSliderModule,
    NzTagModule,
  ],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
addToCart(_t103: { id: number; title: string; price: number; city: string; style: string; img: string; tag: string; }|{ id: number; title: string; price: number; city: string; style: string; img: string; tag: null; }) {
throw new Error('Method not implemented.');
}
toggleWishlist(_t103: { id: number; title: string; price: number; city: string; style: string; img: string; tag: string; }|{ id: number; title: string; price: number; city: string; style: string; img: string; tag: null; }) {
throw new Error('Method not implemented.');
}

  searchQuery = '';
  priceRange = [5000, 150000];



  products = [
    { id: 1, title: 'Kente Royal Ashanti', price: 75000, city: 'Abidjan', style: 'Mariage', img: 'assets/images/tradi.jpg', tag: 'Védette' },
    { id: 2, title: 'Bazin Riche Brodé', price: 45000, city: 'Dakar', style: 'Cérémonie', img: 'assets/images/tradi.jpg', tag: 'Nouveau' },
    { id: 3, title: 'Bogolan Authentique', price: 25000, city: 'Bamako', style: 'Casual', img: 'assets/images/tradi.jpg', tag: 'Promo' },
    { id: 4, title: 'Fasodan Fani', price: 35000, city: 'Ouagadougou', style: 'Traditionnel', img: 'assets/images/tradi.jpg', tag: null },
    { id: 5, title: 'Tunique Haoussa', price: 55000, city: 'Niamey', style: 'Luxe', img: 'assets/images/tradi.jpg', tag: 'Védette' },
    { id: 6, title: 'Pagne Kita Moderne', price: 95000, city: 'Lomé', style: 'Mariage', img: 'assets/images/tradi.jpg', tag: null },
  ];
}
