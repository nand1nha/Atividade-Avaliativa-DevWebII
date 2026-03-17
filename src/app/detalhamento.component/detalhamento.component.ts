import { Component, OnInit } from '@angular/core';
import { ProdutosService } from '../dados/produtos.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalhamento.component',
  imports: [CommonModule, RouterLink],
  templateUrl: './detalhamento.component.html',
  styleUrl: './detalhamento.component.css',
})
export class DetalhamentoComponent implements OnInit {
   produto: any;

  constructor(
    private route: ActivatedRoute,
    private produtoService: ProdutosService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.produtoService.getById(id);
  }
}
