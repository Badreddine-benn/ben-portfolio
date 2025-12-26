import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { Component01 } from './component01/component01';
import { Component02 } from './component02/component02';
import { Component03 } from './component03/component03';
import { Component04 } from './component04/component04';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Component01, Component02, Component03, Component04, MatToolbarModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
