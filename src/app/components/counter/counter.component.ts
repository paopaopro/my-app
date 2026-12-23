import { NgIf, NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'counter',
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent {
  public counter: number = 5;
  public names: string[] = ["Juan", "Pedro", "Maria", "Alejando", "Roberto"];

  constructor(){
    
  }

  /*public increment(): void{
    this.counter++;
  }

  public decrement(): void{
    this.counter--;
  }*/

  public updateCounterBy(value: number): void{
    this.counter += value;
    const elemento = document.getElementById("id");
    elemento?.remove();
  }
}
