# SmartSearch Angular Component

## Overview

The SmartSearch component is a complete, reusable Angular component for natural language search functionality in the TIP application. It provides an intuitive interface for users to search using plain English queries, with comprehensive error handling, accessibility features, and responsive design.

## Features

### Core Functionality
- **Natural Language Input**: Users can enter queries in plain English
- **Real-time Search**: Immediate search execution with loading states
- **Recent Queries**: History management with local caching
- **Example Queries**: Module-specific example queries to guide users
- **Keyboard Shortcuts**: Enter to search, Escape to clear
- **Character Counter**: Shows character count for long queries (500 char limit)

### User Experience
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Loading States**: Visual feedback during search operations
- **Error Handling**: User-friendly error messages with fallback handling
- **Dropdown Interfaces**: Expandable panels for history and examples
- **Visual Feedback**: Hover effects, animations, and state indicators

### Accessibility
- **ARIA Labels**: Comprehensive screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **High Contrast Support**: Adapts to user's contrast preferences
- **Reduced Motion**: Respects user's motion preferences
- **Focus Management**: Clear focus indicators and logical tab order

## Component API

### Inputs
```typescript
@Input() moduleType: string = '';        // Module identifier (e.g., 'NC', 'IP')
@Input() lang: any = {};                 // Localization object
@Input() placeholder?: string;           // Custom placeholder text
@Input() exampleQueries?: string[] = []; // Custom example queries
```

### Outputs
```typescript
@Output() searchResult = new EventEmitter<any>();    // Emitted on successful search
@Output() searchError = new EventEmitter<string>();  // Emitted on search error
```

### Public Methods
```typescript
performSearch(): void           // Execute search with current query
selectQuery(query: string): void // Select and execute a specific query
toggleHistory(): void           // Toggle recent queries dropdown
toggleExamples(): void          // Toggle example queries dropdown
clearQuery(): void              // Clear current search query
onKeyPress(event: KeyboardEvent): void // Handle keyboard events
```

## Usage Examples

### Basic Usage
```html
<tip-smart-search 
    [moduleType]="'NC'"
    [lang]="languageObject"
    (searchResult)="onSearchResult($event)"
    (searchError)="onSearchError($event)">
</tip-smart-search>
```

### Advanced Usage with Custom Configuration
```html
<tip-smart-search 
    [moduleType]="'NC'"
    [lang]="vari[0]"
    [placeholder]="'Search nonconformances...'"
    [exampleQueries]="customExamples"
    (searchResult)="handleSearchResult($event)"
    (searchError)="handleSearchError($event)">
</tip-smart-search>
```

## File Structure

```
smart-search/
├── smart-search.component.ts    # Main component logic
├── smart-search.html           # HTML template
├── smart-search.css            # Component styles
└── smart-search.service.ts     # API communication service
```

## Integration Steps

### 1. Add to Components Module
```typescript
// components.module.ts
import { SmartSearchComponent } from './smart-search/smart-search.component';
import { SmartSearchService } from './smart-search/smart-search.service';

@NgModule({
  declarations: [SmartSearchComponent],
  providers: [SmartSearchService],
  exports: [SmartSearchComponent]
})
export class ComponentsModule { }
```

### 2. Extend AngularDataService
```typescript
// Add to angularDataService.service.ts
nlsSearch(request: any): Observable<any> {
  return this.doPut<any>('nls/search', request);
}

nlsHistory(params: any): Observable<any> {
  return this.doGet<any>('nls/history', params);
}
```

## Default Example Queries by Module

### NC (Nonconformance)
- "Show all high priority NCs created last week"
- "Find NCs assigned to me with status NEW"
- "What NCs are there for part number A12345?"
- "Show open NCs with due date in the next 3 days"

### IP (Inspection Process)
- "Show inspections for part A12345"
- "Find failed inspections from last week"
- "Show my pending inspections"

## Accessibility Features

### Screen Reader Support
- All interactive elements have proper ARIA labels
- Dropdown regions are properly labeled
- Loading states announced to screen readers

### Keyboard Navigation
- Tab order follows logical flow
- Enter key executes search
- Escape key clears query
- Focus indicators clearly visible

## Browser Support

### Supported Browsers
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+
- iOS Safari 12+
- Android Chrome 70+