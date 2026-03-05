import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  // --- Modern Way (Signals) ---
  title = input<string>();
  description = input<string>();
  imageUrl = input<string>();

  /* 
    --- Legacy Way (Decorators) ---
    If you were using an older Angular version, it would look like this:
    
    @Input() title: string = '';
    @Input() description: string = '';
    @Input() imageUrl: string = '';
    
    (Note: You would also need to import 'Input' from '@angular/core')
  */
}
