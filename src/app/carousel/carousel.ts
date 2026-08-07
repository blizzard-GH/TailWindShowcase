import { Component, input } from '@angular/core';

@Component({
  selector: 'app-carousel',
  imports: [],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
})
export class Carousel {
  title = input<string>();
  description = input<string>();
  imageUrl = input<string>();
}
