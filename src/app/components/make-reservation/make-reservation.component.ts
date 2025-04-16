import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ChewbaccaArmyValidator } from '../../validators/chewbacca-army-validator';

@Component({
  selector: 'app-make-reservation',
  imports: [],
  templateUrl: './make-reservation.component.html',
  styleUrl: './make-reservation.component.scss'
})
export class MakeReservationComponent implements OnInit{
  checkoutFormGroup!: FormGroup;
  storage: Storage = sessionStorage;

  constructor(private formBuilder: FormBuilder,
              private router: Router,
              private authService: AuthService){}
  
  ngOnInit(): void{
    this.checkoutFormGroup = this.formBuilder.group({
      customer: this.formBuilder.group({
        firstName: new FormControl('', 
                                [Validators.required, Validators.minLength(2), 
                                ChewbaccaArmyValidator.notOnlyWhitespace]),
        lastName: new FormControl('', 
                                [Validators.required, Validators.minLength(2),
                                  ChewbaccaArmyValidator.notOnlyWhitespace]),
        email: new FormControl('',
                                [Validators.required, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')])
      })
  })}
  get firstName(){return this.checkoutFormGroup.get('customer.firstName');}
  get lastName(){return this.checkoutFormGroup.get('customer.lastName');}
  get email(){return this.checkoutFormGroup.get('customer.email');}

}


