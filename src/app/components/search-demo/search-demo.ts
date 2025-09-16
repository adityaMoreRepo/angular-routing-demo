import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-demo',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './search-demo.html',
  styleUrl: './search-demo.css'
})
export class SearchDemo implements OnInit {
  searchQuery: string = '';
  searchType: string = 'all';
  currentQuery: string = '';
  currentType: string = '';
  searchResults: any[] = [];

  // Mock search results
  private mockData = [
    { id: 1, title: 'Angular Tutorial', type: 'tutorial', content: 'Learn Angular basics' },
    { id: 2, title: 'React Guide', type: 'tutorial', content: 'React development guide' },
    { id: 3, title: 'Vue.js Tips', type: 'article', content: 'Vue.js best practices' },
    { id: 4, title: 'JavaScript Fundamentals', type: 'tutorial', content: 'JS basics' },
    { id: 5, title: 'TypeScript Advanced', type: 'article', content: 'Advanced TS concepts' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    // Read query parameters from URL
    this.route.queryParams.subscribe(params => {
      this.currentQuery = params['q'] || '';
      this.currentType = params['type'] || 'all';

      // Update form fields
      this.searchQuery = this.currentQuery;
      this.searchType = this.currentType;

      // Perform search if there's a query
      if (this.currentQuery) {
        this.performSearch();
      }
    });
  }

  performSearch() {
    if (!this.currentQuery.trim()) {
      this.searchResults = [];
      return;
    }

    this.searchResults = this.mockData.filter(item => {
      const matchesQuery = item.title.toLowerCase().includes(this.currentQuery.toLowerCase()) ||
        item.content.toLowerCase().includes(this.currentQuery.toLowerCase());
      const matchesType = this.currentType === 'all' || item.type === this.currentType;
      return matchesQuery && matchesType;
    });
  }

  onSearch() {
    // Navigate with query parameters
    this.router.navigate(['/routing/search'], {
      queryParams: {
        q: this.searchQuery,
        type: this.searchType
      }
    });
  }

  clearSearch() {
    this.searchQuery = '';
    this.searchType = 'all';
    this.router.navigate(['/routing/search']);
  }

  // Helper method to get current URL with query params
  getCurrentUrl() {
    return this.router.url;
  }

  goBack() {
    this.router.navigate(['/routing']);
  }
}
