import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Entry {
  name: string;
  description: string;
  category: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  entries: Entry[] = [];
  name = '';
  description = '';
  category = '';
  searchQuery = '';

  ngOnInit() {
    const raw = localStorage.getItem('entries');
    this.entries = raw ? JSON.parse(raw) : [];
  }

  saveEntry() {
    if (!this.name.trim() || !this.description.trim() || !this.category.trim()) {
      alert('Please fill all fields');
      return;
    }
    this.entries.push({
      name: this.name.trim(),
      description: this.description.trim(),
      category: this.category.trim()
    });
    this.syncStorage();
    this.name = this.description = this.category = '';
    setTimeout(() => alert('Entry saved successfully!'), 300);
  }

  deleteEntry(entry: Entry) {
    const i = this.entries.indexOf(entry);
    if (i > -1) {
      this.entries.splice(i, 1);
      this.syncStorage();
    }
  }

  duplicateEntry(entry: Entry) {
    this.entries.push({ ...entry });
    this.syncStorage();
  }

  private syncStorage() {
    localStorage.setItem('entries', JSON.stringify(this.entries));
  }

  get filteredEntries(): Entry[] {
    const q = this.searchQuery?.toLowerCase() ?? '';
    if (!q) return this.entries;
    return this.entries.filter(e =>
      e.name.toLowerCase().includes(q) || e.category.toLowerCase().includes(q)
    );
  }
}
