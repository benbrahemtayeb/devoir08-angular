import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produit } from '../model/produit.model';
import { produit } from '../services/produit';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-produit',
  imports: [FormsModule],
  templateUrl: './add-produit.html',
})
export class AddProduit implements OnInit{
  message?: string;
  newProduit=new Produit();
  
  constructor(private produitService: produit,private router :Router){}
  ngOnInit(): void {
      
  }
  addProduit(){
    this.produitService.ajouterProduit(this.newProduit)
    .subscribe(prod => {
      console.log(prod);
      this.router.navigate(['produits']);
    });
  }
}
