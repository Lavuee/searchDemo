import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchBar } from './search-bar/search-bar';
import { SearchResults } from './search-results/search-results';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SearchBar, SearchResults, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  searchQuery: string = '';

  onSearch(query: string) {
    this.searchQuery = query;
  }


  protected readonly title = signal('exam');
}
