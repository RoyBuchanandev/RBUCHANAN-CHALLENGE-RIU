import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carousel',
  imports: [CommonModule],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
})
export class CarouselComponent {
  items = [
    {
      image: '/assets/images/carousel_evening_entertainment.png',
      title: 'Lorem ipsum',
      subtitle: 'Lorem ipsum',
      description: 'Lorem ipsum dolor sit amet consectetur.'
    },
    {
      image: '/assets/images/hero_luxury_pool.png',
      title: 'Lorem ipsum',
      subtitle: 'Lorem ipsum',
      description: 'Lorem ipsum dolor sit amet consectetur.'
    },
    {
      image: '/assets/images/card_beach_resort.png',
      title: 'Lorem ipsum',
      subtitle: 'Lorem ipsum',
      description: 'Lorem ipsum dolor sit amet consectetur.'
    },
    {
      image: '/assets/images/card_hotel_room.png',
      title: 'Lorem ipsum',
      subtitle: 'Lorem ipsum',
      description: 'Lorem ipsum dolor sit amet consectetur.'
    },
    {
      image: '/assets/images/carousel_evening_entertainment.png',
      title: 'Lorem ipsum',
      subtitle: 'Lorem ipsum',
      description: 'Lorem ipsum dolor sit amet consectetur.'
    },
    {
      image: '/assets/images/hero_luxury_pool.png',
      title: 'Lorem ipsum',
      subtitle: 'Lorem ipsum',
      description: 'Lorem ipsum dolor sit amet consectetur.'
    }
  ];
}
