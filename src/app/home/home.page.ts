import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

    projeto: any[] = [
      {descricao:"tomar banho", local: "casa", hora_inicio: "19:00", hora_termino: "00:30", status:"espera"},
      {descricao:"beber agua", local: "escola", hora_inicio: "18:30", hora_termino: "18:31", status:"espera"},
      {descricao:"ir para escola", local: "escola", hora_inicio: "12:00", hora_termino: "13:00", status:"finish"},
      {descricao:"ir embora da escola", local: "escola", hora_inicio: "18:30", hora_termino: "18:36", status:"espera"},

    ];

   }


