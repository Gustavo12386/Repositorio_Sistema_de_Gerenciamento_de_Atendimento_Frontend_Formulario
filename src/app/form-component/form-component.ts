import { Component,  OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { Client } from '../model/client.model';
import { ClientService } from '../service/client-service';

@Component({
   selector: 'app-form-component',
   standalone: true,
   imports: [FormsModule, NgxMaskDirective],
   providers: [provideNgxMask()],
   templateUrl: './form-component.html',
   styleUrls: ['./form-component.scss']
})
export class FormComponent implements OnInit {

   clientDetails = {
    name: '',
    phone:'',
    email: '',
    data_agendamento: '',
    hora_agendamento: ''
   };

   isShowDivSuccess: boolean = false;
   isShowDivDanger: boolean = false;
   CELLPHONE: string = '(00) 00000-0000';   
   phoneMask: string = this.CELLPHONE;
   // ngModel binds to a string value
   phone: string = '';

   constructor(private clientService: ClientService){}
   
   onPhoneChanged() {
      const numbers = this.phone.replace(/\D/g, '');
          
      setTimeout(() => {
        if( numbers.length == 11){
          this.phoneMask = this.CELLPHONE;
        }        
      }, 0);
   }
   
  onSubmit(form: NgForm) {
    const payload = form.value as unknown as Client;
    this.clientService.clientRegister(payload).subscribe({
      next: () => {
         this.isShowDivSuccess = true;
         this.clientDetails = {
          name: '',
          phone:'',
          email: '',
          data_agendamento: '',
          hora_agendamento: ''
         };
         form.resetForm();
        setTimeout(() => {
          this.isShowDivSuccess = false;
        }, 3000);
      },
      error: err => {
        this.isShowDivDanger = true;
        setTimeout(() => {
          this.isShowDivDanger = false;
        }, 3000);
        console.error('Erro ao registrar cliente:', err);
      }
     })
  }
  
  ngOnInit(): void {
      
  }  
}
