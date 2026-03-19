import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { Livro } from './livros.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

livros: Livro[] = [
  {
    isbn: '123',
    titulo: 'ABC',
    sinopse: 'alfabeto',
    data_lancamento: '01/01/2000',
    paginas: '340',
    autor: [
      { nome: 'João Silva', email: 'joao@gmail.com' }
    ],
    categoria: [
      { nome: 'Terror' }
    ],
    editora: {
      nome: 'EFG',
      email: 'efg@gmail.com'
    }
  },

  {
    isbn: '124',
    titulo: 'Sombras da Noite',
    sinopse: 'Mistérios surgem em uma cidade isolada.',
    data_lancamento: '12/03/2005',
    paginas: '280',
    autor: [
      { nome: 'Maria Souza', email: 'maria@gmail.com' }
    ],
    categoria: [
      { nome: 'Terror' }
    ],
    editora: {
      nome: 'Lua Negra',
      email: 'lua@editora.com'
    }
  },

  {
    isbn: '125',
    titulo: 'Código Perdido',
    sinopse: 'Um programador descobre um segredo perigoso.',
    data_lancamento: '22/07/2010',
    paginas: '350',
    autor: [
      { nome: 'Carlos Lima', email: 'carlos@gmail.com' }
    ],
    categoria: [
      { nome: 'Tecnologia' }
    ],
    editora: {
      nome: 'TechBooks',
      email: 'contato@techbooks.com'
    }
  },

  {
    isbn: '126',
    titulo: 'Amor em Paris',
    sinopse: 'Uma história romântica na cidade luz.',
    data_lancamento: '14/02/2012',
    paginas: '210',
    autor: [
      { nome: 'Ana Clara', email: 'ana@gmail.com' }
    ],
    categoria: [
      { nome: 'Romance' }
    ],
    editora: {
      nome: 'Coração Editora',
      email: 'amor@editora.com'
    }
  },

  {
    isbn: '127',
    titulo: 'O Último Guerreiro',
    sinopse: 'Uma batalha épica pela sobrevivência.',
    data_lancamento: '05/09/2015',
    paginas: '400',
    autor: [
      { nome: 'Bruno Rocha', email: 'bruno@gmail.com' }
    ],
    categoria: [
      { nome: 'Ação' }
    ],
    editora: {
      nome: 'HeroBooks',
      email: 'contato@hero.com'
    }
  },

  {
    isbn: '128',
    titulo: 'Segredos do Oceano',
    sinopse: 'Descobertas incríveis nas profundezas do mar.',
    data_lancamento: '18/06/2018',
    paginas: '290',
    autor: [
      { nome: 'Fernanda Alves', email: 'fernanda@gmail.com' }
    ],
    categoria: [
      { nome: 'Aventura' }
    ],
    editora: {
      nome: 'BlueSea',
      email: 'info@bluesea.com'
    }
  },

  {
    isbn: '129',
    titulo: 'Mente Milionária',
    sinopse: 'Dicas para alcançar sucesso financeiro.',
    data_lancamento: '10/01/2020',
    paginas: '180',
    autor: [
      { nome: 'Ricardo Mendes', email: 'ricardo@gmail.com' }
    ],
    categoria: [
      { nome: 'Negócios' }
    ],
    editora: {
      nome: 'MoneyBooks',
      email: 'financeiro@money.com'
    }
  },

  {
    isbn: '130',
    titulo: 'A Casa Abandonada',
    sinopse: 'Um grupo explora uma casa cheia de mistérios.',
    data_lancamento: '31/10/2017',
    paginas: '260',
    autor: [
      { nome: 'Paula Dias', email: 'paula@gmail.com' }
    ],
    categoria: [
      { nome: 'Suspense' }
    ],
    editora: {
      nome: 'DarkHouse',
      email: 'contato@dark.com'
    }
  },

  {
    isbn: '131',
    titulo: 'Planeta Vermelho',
    sinopse: 'Uma missão perigosa a Marte.',
    data_lancamento: '03/03/2021',
    paginas: '320',
    autor: [
      { nome: 'Lucas Martins', email: 'lucas@gmail.com' }
    ],
    categoria: [
      { nome: 'Ficção Científica' }
    ],
    editora: {
      nome: 'SpaceBooks',
      email: 'space@books.com'
    }
  },

  {
    isbn: '132',
    titulo: 'Culinária Fácil',
    sinopse: 'Receitas simples para o dia a dia.',
    data_lancamento: '08/08/2016',
    paginas: '150',
    autor: [
      { nome: 'Juliana Costa', email: 'juliana@gmail.com' }
    ],
    categoria: [
      { nome: 'Gastronomia' }
    ],
    editora: {
      nome: 'Sabor & Arte',
      email: 'contato@sabor.com'
    }
  },

  {
    isbn: '133',
    titulo: 'História do Brasil',
    sinopse: 'Uma jornada pelos principais acontecimentos do país.',
    data_lancamento: '21/04/2014',
    paginas: '500',
    autor: [
      { nome: 'Eduardo Nunes', email: 'eduardo@gmail.com' }
    ],
    categoria: [
      { nome: 'História' }
    ],
    editora: {
      nome: 'EducaBrasil',
      email: 'historia@educa.com'
    }
  }
];
//objeto: uma caixa que guarda coisas dentro dessa caixa

}
