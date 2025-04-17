import { Component } from '@angular/core';
import { Ship } from '../../models/ship.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { ShipService } from '../../services/ship.service';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-create-ship',
  imports: [ReactiveFormsModule, CommonModule, TranslateModule],
  templateUrl: './create-ship.component.html',
  styleUrl: './create-ship.component.scss'
})
export class CreateShipComponent {
  editingShip: Ship | null = null;
  ships: Ship[] = [];
  shipForm: FormGroup;

  constructor(private fb: FormBuilder,
              private route: ActivatedRoute,
              private authService: AuthService,
              private shipService: ShipService,
              private router: Router){
    this.shipForm = this.fb.group({
      size: ['', Validators.required],
      imgUrl: ['', Validators.required],
      carryingDangerous: ['', Validators.required],
      shipTypeId: [null, Validators.required]})
  }

  addShip(): void {
    // Log de ruwe formwaarden
    console.log('Formulierwaarden:', this.shipForm.value);
  
    const newShip: Ship = {
      imgUrl: this.shipForm.value.imgUrl,        // 1. imgUrl moet naar imgUrl
      shipTypeId: this.shipForm.value.shipTypeId, // 2. shipTypeId
      size: this.shipForm.value.size,            // 3. size moet naar size
      carryingDangerous: !!this.shipForm.value.carryingDangerous
    };
  
    // Log het ship-object
    console.log('Nieuw schip object:', newShip);
    console.log('JSON verzonden naar backend:', JSON.stringify(newShip, null, 2));
  
    this.shipService.addShip(newShip).subscribe(
      () => {
        console.log('✅ Schip succesvol aangemaakt!');
        alert('Ship successfully created!');
        this.router.navigate(['/account']);
        this.shipForm.reset();
      },
      (error) => {
        console.error('❌ Fout bij het aanmaken van schip:', error);
        alert('Error creating ship!');
      }
    );
  
    this.ships.push(newShip);
    console.log('📦 Nieuw schip toegevoegd aan lokale lijst:', this.ships);
  
    this.shipForm.reset();
  }
  
  
  
  
  

}
