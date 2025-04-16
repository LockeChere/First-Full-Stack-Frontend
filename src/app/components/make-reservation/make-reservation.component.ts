import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { ChewbaccaArmyValidator } from '../../validators/chewbacca-army-validator';
import { Reservation } from '../../models/reservation';
import { ReservationService } from '../../services/reservation.service';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { ShipService } from '../../services/ship.service';
import { DockService } from '../../services/dock.service';

@Component({
  selector: 'app-make-reservation',
  imports: [ReactiveFormsModule, CommonModule, TranslateModule],
  templateUrl: './make-reservation.component.html',
  styleUrl: './make-reservation.component.scss',
})
export class MakeReservationComponent implements OnInit {
  checkoutFormGroup!: FormGroup;
  userShips: any[] = [];
  selectedDockSize: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private reservationService: ReservationService,
    private shipService: ShipService,
    private activatedRoute: ActivatedRoute,
    private dockService: DockService 
  ) {}

  ngOnInit(): void {
    this.checkoutFormGroup = this.formBuilder.group({
      customer: this.formBuilder.group({
        email: new FormControl('', [
          Validators.required,
          Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
        ]),
      }),
      reservation: this.formBuilder.group({
        shipId: new FormControl(null, [Validators.required]),
        dockId: new FormControl(null, [Validators.required]),
        startTime: new FormControl('', [Validators.required]),
        endTime: new FormControl('', [Validators.required]),
      }),
    });
        // Haal de dockId op uit de query parameters
    this.activatedRoute.queryParams.subscribe(params => {
      const dockId = params['dockId'];
      this.loadDockSize(dockId);  
    });
    this.loadUserShips();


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

  loadDockSize(dockId: number): void {
    // Je zou hier je API kunnen aanroepen om het dock te vinden met de bijbehorende grootte
    // Dit is een voorbeeld:
    // Stel dat je een service hebt die de dock-informatie teruggeeft
    this.dockService.getDockById(dockId).subscribe({
      next: (dock) => {
        this.selectedDockSize = dock.size;  // Stel de geselecteerde dock-grootte in
      },
      error: (err) => {
        console.error('Fout bij ophalen dock:', err);
      }
    });
  }

  loadUserShips(): void {
    this.shipService.loadMyShips().subscribe({
      next: (ships) => {
        this.userShips = ships;
      },
      error: (err) => {
        console.error('Fout bij ophalen van schepen:', err);
      }
    });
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
      endTime: reservationFormGroup?.get('endTime')?.value,
    };

    this.reservationService.createReservation(reservation).subscribe({
      next: (response) => {
        console.log('✅ Reservering gelukt:', response);
        this.router.navigateByUrl('/confirmation');
      },
      error: (err) => {
        console.error('Fout bij reservering:', err);
        alert('Reservering is mislukt: ' + err.error.message);
      },
    });
  }
}
