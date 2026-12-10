import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { CarService } from '../../services/car.service';
import { CarCard } from '../../components/car-card/car-card';

@Component({
  imports: [RouterLink, CarCard],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  private carService = inject(CarService);
  private router = inject(Router);

  cars = toSignal(this.carService.getCars(), { initialValue: [] });
  featuredCars = computed(() => this.cars().slice(0, 3));

  startDate = signal('');
  endDate = signal('');

  search(): void {
    this.router.navigate(['/voitures'], {
      queryParams: { start: this.startDate(), end: this.endDate() },
    });
  }
}
