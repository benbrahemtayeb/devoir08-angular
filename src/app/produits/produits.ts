import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Produit } from '../model/produit.model';
import { produit } from '../services/produit';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './produits.html',
})
export class Produits implements OnInit{
  produits? : Produit[];
  constructor(private produitService: produit) {
    //this.produits=[];
  }
  ngOnInit(): void {
    this.produits=this.produitService.listeProduit();
  }
  supprimerProduit(prod: Produit){
    //console.log(prod);
    let conf=confirm("Etes-vous sur?");
    if(conf)
      this.produitService.supprimerProduit(prod);
  }
}
