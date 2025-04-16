import { Component } from '@angular/core';
import { Ship } from '../../models/ship.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { HttpHeaders } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { ShipService } from '../../services/ship.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-ship',
  imports: [ReactiveFormsModule, CommonModule],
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

  addShip(): void{
    const newShip: Ship = {
      size: this.shipForm.value.size,
      imgUrl: this.shipForm.value.imgUrl,
      carryingDangerous: this.shipForm.value.carryingDangerous,
      shipTypeId: this.shipForm.value.shipTypeId
    }
    console.log('Product JSON:', JSON.stringify(newShip));
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',  
      'Authorization': 'Bearer ' + this.authService.getToken  
    });

    this.shipService.addShip(newShip).subscribe(
      () => {
        alert('Ship successfully created!');
        this.router.navigate(['/account']);
        this.shipForm.reset();
      },
      (error) => {
        console.error('Error adding ship:', error);
        alert('Error creating ship!');
      }
    );
  
    this.ships.push(newShip);
    this.shipForm.reset();
  }

}
