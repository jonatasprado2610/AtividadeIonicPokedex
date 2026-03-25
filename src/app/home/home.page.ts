import { Component } from '@angular/core';
import * as confettiModule from 'canvas-confetti';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage {

  lancarConfetes() {
    const confetti = (confettiModule as any).default ?? confettiModule;
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
  }

}