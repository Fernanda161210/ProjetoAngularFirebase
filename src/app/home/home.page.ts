import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { ILivro } from './acervo.interface';
import { Produto } from './produto.interface';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  
})
export class HomePage {

 livros: ILivro[] = [
  {
    isbn: "123", 
    titulo: "Extraordinário",
    categoria: [
      { nome: "cientifico" },
      { nome: "romance" },
      { nome: "terror" }
    ]
  },
  {
    isbn: "124",
    titulo: "Dom Casmurro",
    categoria: [
      { nome: "romance" },
      { nome: "classico" }
    ]
  },
  {
    isbn: "125",
    titulo: "O Hobbit",
    categoria: [
      { nome: "fantasia" },
      { nome: "aventura" }
    ]
  },
  {
    isbn: "126",
    titulo: "1984",
    categoria: [
      { nome: "ficcao" },
      { nome: "distopia" }
    ]
  },
  {
    isbn: "127",
    titulo: "A Revolução dos Bichos",
    categoria: [
      { nome: "ficcao" },
      { nome: "politico" }
    ]
  },
  {
    isbn: "128",
    titulo: "O Pequeno Príncipe",
    categoria: [
      { nome: "infantil" },
      { nome: "filosofico" }
    ]
  },
  {
    isbn: "129",
    titulo: "Harry Potter e a Pedra Filosofal",
    categoria: [
      { nome: "fantasia" },
      { nome: "aventura" }
    ]
  },
  {
    isbn: "130",
    titulo: "O Senhor dos Anéis",
    categoria: [
      { nome: "fantasia" },
      { nome: "aventura" }
    ]
  },
  {
    isbn: "131",
    titulo: "Drácula",
    categoria: [
      { nome: "terror" },
      { nome: "classico" }
    ]
  },
  {
    isbn: "132",
    titulo: "Frankenstein",
    categoria: [
      { nome: "terror" },
      { nome: "ficcao" }
    ]
  },
  {
    isbn: "133",
    titulo: "It: A Coisa",
    categoria: [
      { nome: "terror" }
    ]
  },
  {
    isbn: "134",
    titulo: "Jogos Vorazes",
    categoria: [
      { nome: "distopia" },
      { nome: "acao" }
    ]
  },
  {
    isbn: "135",
    titulo: "Percy Jackson",
    categoria: [
      { nome: "fantasia" },
      { nome: "aventura" }
    ]
  },
  {
    isbn: "136",
    titulo: "A Culpa é das Estrelas",
    categoria: [
      { nome: "romance" },
      { nome: "drama" }
    ]
  },
  {
    isbn: "137",
    titulo: "O Código Da Vinci",
    categoria: [
      { nome: "suspense" },
      { nome: "misterio" }
    ]
  },
  {
    isbn: "138",
    titulo: "Sherlock Holmes",
    categoria: [
      { nome: "misterio" },
      { nome: "detetive" }
    ]
  },
  {
    isbn: "139",
    titulo: "O Alquimista",
    categoria: [
      { nome: "ficcao" },
      { nome: "filosofico" }
    ]
  },
  {
    isbn: "140",
    titulo: "Memórias Póstumas de Brás Cubas",
    categoria: [
      { nome: "classico" },
      { nome: "romance" }
    ]
  },
  {
    isbn: "141",
    titulo: "Capitães da Areia",
    categoria: [
      { nome: "drama" },
      { nome: "classico" }
    ]
  },
  {
    isbn: "142",
    titulo: "Ensaio sobre a Cegueira",
    categoria: [
      { nome: "ficcao" },
      { nome: "drama" }
    ]
  },
  {
    isbn: "143",
    titulo: "O Nome do Vento",
    categoria: [
      { nome: "fantasia" },
      { nome: "aventura" }
    ]
  }
];

produtos: Produto[] = [
  {
    nome: "Batom",
    preco: "12,90",
    categoria: [
      { nome: "moda" }
    ]
  },
  {
    nome: "Base",
    preco: "25,50",
    categoria: [
      { nome: "beleza" }
    ]
  },
  {
    nome: "Máscara de Cílios",
    preco: "18,30",
    categoria: [
      { nome: "beleza" }
    ]
  },
  {
    nome: "Perfume",
    preco: "120,00",
    categoria: [
      { nome: "fragrância" }
    ]
  },
  {
    nome: "Esmalte",
    preco: "7,90",
    categoria: [
      { nome: "moda" }
    ]
  },
  {
    nome: "Camisa",
    preco: "49,90",
    categoria: [
      { nome: "moda" }
    ]
  },
  {
    nome: "Calça Jeans",
    preco: "89,90",
    categoria: [
      { nome: "moda" }
    ]
  },
  {
    nome: "Relógio",
    preco: "150,00",
    categoria: [
      { nome: "acessórios" }
    ]
  },
  {
    nome: "Óculos de Sol",
    preco: "75,00",
    categoria: [
      { nome: "acessórios" }
    ]
  },
  {
    nome: "Blush",
    preco: "22,50",
    categoria: [
      { nome: "beleza" }
    ]
  },
  {
    nome: "Shampoo",
    preco: "15,00",
    categoria: [
      { nome: "higiene" }
    ]
  }
];

}
