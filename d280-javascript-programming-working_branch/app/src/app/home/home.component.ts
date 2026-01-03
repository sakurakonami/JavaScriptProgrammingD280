import { Component, AfterViewInit, EventEmitter, Output } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [CommonModule, HttpClientModule],
})
export class HomeComponent implements AfterViewInit {
  private readonly apiUrl = 'https://api.worldbank.org/v2/country';

  countryName = '';
  countryCapital = '';
  countryIncome = '';
  countryRegion = '';
  countryLatitude = '';
  countryLongitude = '';

  @Output() countrySelected = new EventEmitter<string>();

  constructor(private http: HttpClient) {}

  ngAfterViewInit() {
    this.setupMapClickListener();
  }

  setupMapClickListener() {
    const worldMap = document.getElementById('worldMap');

    if (!worldMap) {
      console.error('World map element not found!');
      return;
    }

    worldMap.addEventListener('click', (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (target.tagName === 'path' && target.id) {
        console.log(`Country selected: ${target.id}`);
        this.fetchCountryData(target.id);
        this.countrySelected.emit(target.id);
      } else {
        console.warn('Invalid map element clicked.');
      }
    });
  }

  fetchCountryData(countryId: string) {
    const url = `${this.apiUrl}/${countryId}?format=json`;

    this.http.get<any>(url).subscribe(
      (response) => {
        if (response && response[1] && response[1][0]) {
          const country = response[1][0];
          this.updateCountryDetails(country);
        } else {
          alert('Country data could not be retrieved. Please try again.');
          console.warn('Invalid response:', response);
        }
      },
      (error) => {
        console.error('Error fetching country data:', error);
        alert('An error occurred while fetching country data.');
      }
    );
  }

  private updateCountryDetails(country: any) {
    this.countryName = country.name || 'N/A';
    this.countryCapital = country.capitalCity || 'N/A';
    this.countryIncome = country.incomeLevel?.value || 'N/A';
    this.countryRegion = country.region?.value || 'N/A';
    this.countryLatitude = country.latitude || 'N/A';
    this.countryLongitude = country.longitude || 'N/A';

    console.log(
      `Country Details - Name: ${this.countryName},
      Capital: ${this.countryCapital},
      Income: ${this.countryIncome}`
    );
  }
}
