import { TestBed } from '@angular/core/testing';
import { produit } from './produit';

describe('Produit', () => {
  let service: produit;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(produit);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
