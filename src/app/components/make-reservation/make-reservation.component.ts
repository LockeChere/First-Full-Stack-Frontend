import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { ChewbaccaArmyValidator } from '../../validators/chewbacca-army-validator';
import { Reservation } from '../../models/reservation';
import { ReservationService } from '../../services/reservation.service';

@Component({
  selector: 'app-make-reservation',
  imports: [ReactiveFormsModule],
  templateUrl: './make-reservation.component.html',
  styleUrl: './make-reservation.component.scss',
})
export class MakeReservationComponent implements OnInit {
  checkoutFormGroup!: FormGroup;
  storage: Storage = sessionStorage;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private reservationService: ReservationService
  ) {}

  ngOnInit(): void {
    this.checkoutFormGroup = this.formBuilder.group({
      customer: this.formBuilder.group({
        firstName: new FormControl('', [
          Validators.required,
          Validators.minLength(2),
          ChewbaccaArmyValidator.notOnlyWhitespace,
        ]),
        lastName: new FormControl('', [
          Validators.required,
          Validators.minLength(2),
          ChewbaccaArmyValidator.notOnlyWhitespace,
        ]),
        email: new FormControl('', [
          Validators.required,
          Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
        ]),
        reservation: this.formBuilder.group({
          shipId: new FormControl(null, [Validators.required]),
          dockId: new FormControl(null, [Validators.required]),
          startTime: new FormControl('', [Validators.required]),
          endTime: new FormControl('', [Validators.required]),
        }),
      }),
    });
  }
  
  get firstName() {
    return this.checkoutFormGroup.get('customer.firstName');
  }
  get lastName() {
    return this.checkoutFormGroup.get('customer.lastName');
  }
  get email() {
    return this.checkoutFormGroup.get('customer.email');
  }

  onSubmit() {
    if (this.checkoutFormGroup.invalid) {
      this.checkoutFormGroup.markAllAsTouched();
      return;
    }
  
    const reservationFormGroup = this.checkoutFormGroup.get('reservation');
  
    const reservation: Reservation = {
      shipId: reservationFormGroup?.get('shipId')?.value,
      dockId: reservationFormGroup?.get('dockId')?.value,
      startTime: reservationFormGroup?.get('startTime')?.value,
      endTime: reservationFormGroup?.get('endTime')?.value
    };

    this.reservationService.createReservation(reservation).subscribe({
      next: (response) => {
        console.log('✅ Reservering gelukt:', response);
        this.router.navigateByUrl('/confirmation');
      },
      error: (err) => {
        console.error('❌ Fout bij reservering:', err);
        alert('Reservering is mislukt: ' + err.error.message);
      }
    });
  
  }

}
