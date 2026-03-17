import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProdutosService } from '../dados/produtos.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produtos.component',
  imports: [CommonModule, RouterLink],
  templateUrl: './produtos.component.html',
  styleUrl: './produtos.component.css',
})
export class ProdutosComponent implements OnInit{
  produtos: any;

  constructor(
    private route: ActivatedRoute,
    private produtoService: ProdutosService
  ) {}

  ngOnInit() {
    this.produtos = this.produtoService.getAll();
  }
}
