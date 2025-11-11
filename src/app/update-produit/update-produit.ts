import { Component, OnInit } from '@angular/core';
import { ActivatedRoute,Router } from '@angular/router';
import { produit } from '../services/produit';
import { Produit } from '../model/produit.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-produit',
  imports: [FormsModule,CommonModule],
  templateUrl: './update-produit.html',
  styles: ``
})
export class UpdateProduit implements OnInit{
  currentProduit=new Produit();
  updatedCatId!: number;
  constructor(private activatedRoute: ActivatedRoute,private router :Router,private produitService: produit){
    
  }
  ngOnInit(): void {
    console.log(this.activatedRoute.snapshot.params['id']);
    this.produitService.consulterProduit(this.activatedRoute.snapshot.params['id']).
    subscribe( prod =>{ this.currentProduit = prod; } ) ;
  }
  updateProduit() {
    this.produitService.updateProduit(this.currentProduit).subscribe(prod => {
    this.router.navigate(['produits']); }
    );
  }
}
