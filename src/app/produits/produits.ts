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
    this.chargerProduits();
    this.produitService.listeProduit().subscribe(prods => {
      console.log(prods);
      this.produits = prods;
      });      
  }
  chargerProduits(){
    this.produitService.listeProduit().subscribe(prods => {
    console.log(prods);
    this.produits = prods;
    });
  }
  supprimerProduit(p: Produit){
  let conf = confirm("Etes-vous sûr ?");
  if (conf)
    this.produitService.supprimerProduit(p.idProduit!).subscribe(() => {
    console.log("produit supprimé");
    this.chargerProduits();
  });
} 
}
