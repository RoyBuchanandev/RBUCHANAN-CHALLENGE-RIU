import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Card {
  image: string;
  date: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-card-section',
  imports: [CommonModule],
  templateUrl: './card-section.html',
  styleUrl: './card-section.css',
})
export class CardSectionComponent {
  @Input() cards: Card[] = [];
}