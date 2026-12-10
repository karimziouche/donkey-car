import { Component, computed, inject,signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { CarService } from '../../services/car.service';

@Component({
  imports: [RouterLink],
  selector: 'app-car-detail',
  styleUrl: './car-detail.scss',
  templateUrl: './car-detail.html',
})
export class CarDetail {
  private route = inject(ActivatedRoute);
  private carService =inject(CarService);

  car = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => this.carService.getCar(Number(params.get('id'))))
    )
  );

  startDate = signal('');
  endDate = signal('');

  days = computed(() => {
    if (!this.startDate() || !this.endDate()) return 0;
    const start = new Date(this.startDate()).getTime();
    const end = new Date(this.endDate()).getTime();
    const diff = Math.round((end -start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  });

  total = computed(() => this.days() * (this.car()?.pricePerDay ?? 0));
}
