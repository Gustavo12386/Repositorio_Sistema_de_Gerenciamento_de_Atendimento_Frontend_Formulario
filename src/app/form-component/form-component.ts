import { Component,  OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@Component({
   selector: 'app-form-component',
   standalone: true,
   imports: [FormsModule, NgxMaskDirective],
   providers: [provideNgxMask()],
   templateUrl: './form-component.html',
   styleUrls: ['./form-component.scss']
})
export class FormComponent implements OnInit {

   isShowDivSuccess: boolean = false;
   isShowDivDanger: boolean = false;
   CELLPHONE: string = '(00) 00000-0000';   
   phoneMask: string = this.CELLPHONE;
   // ngModel binds to a string value
   phoneNumber: string = '';
   
   onPhoneChanged() {
      const numbers = this.phoneNumber.replace(/\D/g, '');
          
      setTimeout(() => {
        if( numbers.length == 11){
          this.phoneMask = this.CELLPHONE;
        }        
      }, 0);
   }
   
   ngOnInit(): void {
      
   }  
}
