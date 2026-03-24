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
  selector: 'app-welcome',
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
    NzTagModule
  ],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css'
})
export class Welcome {




  objectifs = [
    {
      title: 'Centralisation',
      desc: 'Centraliser toutes les offres traditionnelles en un seul lieu unique.',
      icon: 'appstore-add',
      color: '#c2515d'
    },
    {
      title: 'Fluidité',
      desc: 'Faciliter la recherche, la réservation et l’achat en quelques clics.',
      icon: 'shopping-cart',
      color: '#ff9e7d'
    },
    {
      title: 'Visibilité',
      desc: 'Offrir une vitrine mondiale aux artisans et vendeurs locaux.',
      icon: 'eye',
      color: '#1a1a1a'
    },
    {
      title: 'Rentabilité',
      desc: 'Modèle de revenus optimisé via abonnements et commissions.',
      icon: 'line-chart',
      color: '#c2515d'
    },
    {
      title: 'Accessibilité',
      desc: 'Interface intuitive et mobile-friendly pour une liberté totale.',
      icon: 'mobile',
      color: '#ff9e7d'
    }
  ];













  roles = [
    {
      type: 'Client',
      subtitle: 'Acheteur & Loueur',
      desc: 'Accédez à une collection unique de tenues traditionnelles pour vos événements.',
      icon: 'shopping',
      color: '#c2515d',
      btnText: 'Commencer mes achats',
      features: ['Paiement sécurisé', 'Location flexible', 'Avis vérifiés']
    },
    {
      type: 'Vendeur',
      subtitle: 'Boutique & Particulier',
      desc: 'Ouvrez votre boutique virtuelle et vendez vos créations au monde entier.',
      icon: 'shop',
      color: '#1a1a1a',
      btnText: 'Ouvrir ma boutique',
      features: ['Gestion de stock', 'Statistiques de vente', 'Visibilité accrue']
    },
    {
      type: 'Admin',
      subtitle: 'Gestion & Contrôle',
      desc: 'Supervisez la plateforme, validez les vendeurs et assurez la sécurité.',
      icon: 'dashboard',
      color: '#ff9e7d',
      btnText: 'Accéder au panel',
      features: ['Modération', 'Gestion litiges', 'Configuration']
    }
  ];




}
