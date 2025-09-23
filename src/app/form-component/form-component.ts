import { Component} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { Client } from '../model/client.model';
import { ClientService } from '../service/client-service';
import Swal from 'sweetalert2';

@Component({
   selector: 'app-form-component',
   standalone: true,
   imports: [FormsModule, NgxMaskDirective],
   providers: [provideNgxMask()],
   templateUrl: './form-component.html',
   styleUrls: ['./form-component.scss']
})
export class FormComponent{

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
         Swal.fire({
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,          
          text: 'Atendimento agendado com sucesso, agora é só aguardar o retorno!',
          icon: 'success',
        });
         this.clientDetails = {
          name: '',
          phone:'',
          email: '',
          data_agendamento: '',
          hora_agendamento: ''
         };
         form.resetForm();        
      },
      error: err => {
        Swal.fire({     
        toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,      
        text: 'Ocorreu um erro ao processar sua solicitação.',
        icon: 'error', 
        
      });
      console.error('Erro ao registrar cliente:', err);
      }
     })
  }
    
}
