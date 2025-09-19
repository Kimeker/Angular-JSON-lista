import { Component } from '@angular/core';
import { CardServiceService } from '../card-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list',
  imports: [CommonModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent {

  arrStock :any;

  constructor(private cardService: CardServiceService) {}

  ngOnInit() {
    this.cardService.getStock().subscribe((data) => {
      console.log(data);
      this.arrStock = data;
    });
  }

}
