import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProdutosService {
  produtos = [
    { id: 1, nome: 'Teclado Mecânico',           descricao: 'Teclado com switches red, RGB e estrutura em alumínio.' },
    { id: 2, nome: 'Mouse Gamer',                descricao: 'Mouse óptico 16.000 DPI com 7 botões programáveis.' },
    { id: 3, nome: 'Monitor 4K',                 descricao: 'Monitor 27" com resolução 4K com taxa de 144Hz e HDR600.' },
    { id: 4,  nome: 'Headset Surround 7.1',      descricao: 'Headset com som surround virtual 7.1, drivers de 50mm e microfone com cancelamento de ruído.' },
    { id: 5,  nome: 'SSD NVMe 1TB',              descricao: 'SSD NVMe PCIe 4.0 com leitura de até 7.000 MB/s e escrita de 6.500 MB/s.' },
    { id: 6,  nome: 'Webcam Full HD 1080p',      descricao: 'Webcam com resolução Full HD, 30fps, autofoco automático e microfone estéreo embutido.' },
    { id: 7,  nome: 'Cadeira Gamer Ergonômica',  descricao: 'Cadeira com suporte lombar ajustável, encosto reclinável até 165° e revestimento em couro PU.' },
    { id: 8,  nome: 'Hub USB-C 7 em 1',          descricao: 'Hub com 3 portas USB-A, HDMI 4K, leitor SD, USB-C e passagem de energia 100W.' },
    { id: 9,  nome: 'Placa de Vídeo RTX 4060',   descricao: 'GPU com 8GB GDDR6, suporte a Ray Tracing, DLSS 3.0 e clock boost de 2460 MHz.' },
    { id: 10, nome: 'Processador Ryzen 7 7700X', descricao: 'Processador 8 núcleos, 16 threads, clock base de 4.5GHz e boost de até 5.4GHz.' },
    { id: 11, nome: 'Memória RAM 32GB DDR5',     descricao: 'Kit dual channel 2x16GB DDR5 6000MHz com latência CL36 e dissipador de alumínio.' },
    { id: 12, nome: 'Fonte 750W 80 Plus Gold',   descricao: 'Fonte modular com certificação 80 Plus Gold, proteção contra sobretensão e cabo flat.' }
  ];

  getAll() {
    return this.produtos;
  }

  getById(id: number) {
    return this.produtos.find(p => p.id === id);
  }
}
