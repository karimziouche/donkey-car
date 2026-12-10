import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CarService } from '../../services/car.service';
import { CarCard } from '../../components/car-card/car-card';

@Component({
  imports: [CarCard],
  selector: 'app-catalogue',
  styleUrl: './catalogue.scss',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  private carService = inject(CarService);
  cars = toSignal(this.carService.getCars(), { initialValue: [] })
}
