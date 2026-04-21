import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { SearchService } from 'src/app/core/services/search.service';

@Component({
  selector: 'header-component',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  searchForm = new FormGroup({
    searchQuery: new FormControl('')
  });

  switchKey = false;

  constructor(
    private searchService: SearchService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  search() {
    const query = this.searchForm.value.searchQuery || '';
    this.searchService.updateSearch(query);
    if (query !== '') {
      this.switchKey = true;
    }
    this.router.navigate(['/catalog']);
  }

  resetSearch() {
    this.searchForm.reset();
    this.searchService.updateSearch('');
    this.router.navigate(['/catalog']);
    this.switchKey = false;
  }
}
