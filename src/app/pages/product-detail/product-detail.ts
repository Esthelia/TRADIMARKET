import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { differenceInCalendarDays } from 'date-fns';

// NG-ZORRO IMPORTS
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzRateModule } from 'ng-zorro-antd/rate';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzTabsModule } from 'ng-zorro-antd/tabs'; // <--- Vérifie bien cet import
import { NzCommentModule } from 'ng-zorro-antd/comment';
import { NzImageModule } from 'ng-zorro-antd/image';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzCollapseModule } from 'ng-zorro-antd/collapse';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CurrencyPipe,
    NzAvatarModule,
    NzGridModule,
    NzBreadCrumbModule,
    NzTagModule,
    NzRateModule,
    NzDividerModule,
    NzRadioModule,
    NzDatePickerModule,
    NzTabsModule,
    NzCommentModule,
    NzImageModule,
    NzButtonModule,
    NzIconModule,
    NzCollapseModule
  ],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  product = {
    name: 'Tunique Traditionnelle "Lumière du Sahel"',
    brand: 'Maison Tradimarket • Collection Or',
    images: [
      'https://images.pexels.com/photos/10313337/pexels-photo-10313337.jpeg',
      'https://images.pexels.com/photos/10313339/pexels-photo-10313339.jpeg'
    ],
    salePrice: 185,
    rentPrice: 25,
    sizes: ['S', 'M', 'L', 'XL'],
    avgRating: 4.8,
    // Détails techniques ajoutés
    details: {
      composition: '80% Coton Bio, 20% Fils de soie dorés',
      poids: '450g (Légèreté Premium)',
      provenance: 'Atelier de Gao, Mali',
      entretien: 'Nettoyage à sec uniquement'
    },
    description: `Cette pièce d'exception incarne l'élégance du patrimoine Tradimarket. Tissée avec du coton bio et des fils d'or, elle est idéale pour les mariages et cérémonies officielles. Chaque motif raconte une histoire séculaire du Sahel.`,
    seller: {
      name: 'Atelier Kaftan Gold',
      avatar: 'https://i.pravatar.cc/150?u=kaftan',
      certified: true
    },
    reviews: [
      { author: 'Sarah L.', stars: 5, comment: 'La coupe est parfaite, très haut de gamme.', avatar: 'https://i.pravatar.cc/100?u=1' },
      { author: 'Koffi A.', stars: 4, comment: 'Magnifique mais un peu long.', avatar: 'https://i.pravatar.cc/100?u=2' }
    ]
  };

  activeImage = this.product.images[0];
  selectedSize = 'M';
  rentDates: Date[] = [];
  totalRentPrice = 0;
  daysCount = 0;

  constructor(private msg: NzMessageService) {}

  ngOnInit() {}

  disabledDate = (current: Date): boolean => differenceInCalendarDays(current, new Date()) < 0;

  calculateTotal(): void {
    if (this.rentDates && this.rentDates.length === 2) {
      this.daysCount = differenceInCalendarDays(this.rentDates[1], this.rentDates[0]) + 1;
      this.totalRentPrice = this.daysCount * this.product.rentPrice;
    }
  }

  handleContact(): void {
    this.msg.success('Un expert de la Maison Tradimarket va vous recontacter.');
  }
}