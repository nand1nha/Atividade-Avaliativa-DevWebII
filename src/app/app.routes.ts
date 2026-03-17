import { Routes } from '@angular/router';


import { Home } from './home/home';
import { ProdutosComponent } from './produtos.component/produtos.component';
import { DetalhamentoComponent } from './detalhamento.component/detalhamento.component';

export const routes: Routes = [
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  {path: 'home', component: Home },
  {path: 'produtos', component: ProdutosComponent},
  {path: 'sobre', component: DetalhamentoComponent},
  {path: 'sobre/:id', component: DetalhamentoComponent},

];
