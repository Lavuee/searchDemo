import { Component, Input, OnChanges } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-results',
  imports: [CommonModule, HttpClientModule],
  templateUrl: './search-results.html',
  styleUrl: './search-results.css',
})
export class SearchResults implements OnChanges {
  @Input() query: string = '';
  results: any[] = [];
  loading: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnChanges() {
    if (this.query.trim()) {
      this.fetchResults(this.query);
    } else {
      this.results = [];
    }
}
  fetchResults(query: string) {
    this.loading = true;
    const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`;
    this.http.get(url).subscribe((res: any) => {
      this.results = res.items?.map((item: any) => ({
        title: item.volumeInfo.title,
        url: item.volumeInfo.infoLink,
        description: item.volumeInfo.description || 'No description available.'
      })) || [];
      this.loading = false;
    });
  }
}