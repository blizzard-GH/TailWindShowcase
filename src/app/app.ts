import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from './card/card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Card],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Card Gallery');

  // Step 2: Define our mock data
  protected readonly cards = signal([
    {
      title: 'Mountain Adventure',
      description: 'Explore the high peaks and breathe the fresh air.',
      imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Ocean Breeze',
      description: 'Relax by the blue waves and golden sand.',
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Desert Sun',
      description: 'Experience the silence and beauty of the dunes.',
      imageUrl: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=400&q=80'
    }
  ]);
}
