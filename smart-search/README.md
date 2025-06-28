# SmartSearch Component

A reusable Angular component for natural language search functionality in TIP applications.

## Overview

The SmartSearch component provides an intuitive interface for users to search using natural language queries. It integrates with the TIP backend's Natural Language Service (NLS) to convert plain English questions into structured database queries.

## Features

- **Natural Language Processing**: Converts user queries like "Show high priority NCs from last week" into structured search parameters
- **Recent Query History**: Automatically tracks and displays recent searches for quick re-use
- **Example Queries**: Provides module-specific example queries to guide users
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Accessibility**: Full WCAG compliance with screen reader support and keyboard navigation
- **Loading States**: Clear visual feedback during search operations
- **Error Handling**: User-friendly error messages with recovery suggestions
- **Module Support**: Works with NC, IP, DM, CA, AM and other TIP modules

## Installation & Integration

### 1. Import the Module

Add the SmartSearchModule to your feature module:

```typescript
import { SmartSearchModule } from './smart-search/smart-search.module';

@NgModule({
  imports: [
    // ... other imports
    SmartSearchModule.forFeature()
  ],
  // ... rest of module configuration
})
export class YourFeatureModule { }
```

### 2. Add to Template

Add the component to your template (e.g., above the existing query builder):

```html
<div class="col-md-12 mb-3">
  <tip-smart-search 
    [lang]="vari[0]" 
    [moduleType]="'NC'"
    [placeholder]="'Ask about nonconformances in plain English...'"
    (searchResult)="onSmartSearchResult($event)"
    (searchError)="onSmartSearchError($event)">
  </tip-smart-search>
</div>
```

### 3. Handle Events

Add event handlers to your component:

```typescript
onSmartSearchResult(result: any): void {
  console.log('Smart search result:', result);
  
  // Pass the AI-generated parameters to existing query flow
  this.queryNc({
    params: result.params,
    querySource: result.querySource || 'NLS'
  });
  
  // Optional: Show success feedback
  if (result.fromCache) {
    console.log('Results loaded from cache');
  }
}

onSmartSearchError(error: string): void {
  console.error('Smart search error:', error);
  
  // Show user-friendly error message
  this.showNotification(error, 'error');
}
```

## Component API

### Inputs

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `moduleType` | `string` | `''` | Module identifier (NC, IP, DM, etc.) |
| `lang` | `any` | `{}` | Language/localization object |
| `placeholder` | `string` | `undefined` | Custom placeholder text |
| `exampleQueries` | `string[]` | `[]` | Custom example queries |

### Outputs

| Event | Payload | Description |
|-------|---------|-------------|
| `searchResult` | `SearchResultEvent` | Emitted when search completes successfully |
| `searchError` | `string` | Emitted when search fails |

### SearchResultEvent Interface

```typescript
interface SearchResultEvent {
  params: any;           // Generated query parameters
  querySource: string;   // Always 'NLS'
  fromCache: boolean;    // Whether result came from cache
  queryId: string;       // Unique query identifier
  cost?: number;         // AI service cost (if available)
  tokens?: {             // Token usage (if available)
    prompt: number;
    completion: number;
  };
}
```

## Supported Modules

### NC (Nonconformance)
- Example queries: "Show high priority NCs created last week"
- Supported fields: ncNumber, ncStatus, ncType, nc_pn, ncSummary, etc.

### IP (Inspection Process)
- Example queries: "Show failed inspections for part A12345"
- Supported fields: ipNumber, ipStatus, ipType, ip_pn, etc.

### DM (Document Management)
- Example queries: "Show documents modified this week"
- Supported fields: dmNumber, dmStatus, dmType, dmTitle, etc.

## Example Queries by Module

### NC Module
```
"Show all high priority NCs created last week"
"Find NCs assigned to me with status NEW"
"What NCs are there for part number A12345?"
"Show open NCs with due date in the next 3 days"
"Find all NCs with traceability information"
```

### IP Module
```
"Show inspections for part A12345"
"Find failed inspections from last week"
"Show my pending inspections"
"Find inspections due today"
```

### DM Module
```
"Show documents modified this week"
"Find documents assigned to me"
"Show pending approval documents"
"Find documents by author John Smith"
```

## Styling

The component uses Bootstrap 3.4.1 classes and follows TIP's design patterns:

- **Primary Color**: `#3693F8` (TIP blue)
- **Responsive**: Works on all screen sizes
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Animation**: Smooth transitions and loading states
- **Theme Support**: Adapts to light/dark themes

## Customization

### Custom Example Queries

```typescript
// In your component
customExamples = [
  'Show critical issues from today',
  'Find items assigned to my team',
  'Display overdue tasks'
];
```

```html
<tip-smart-search 
  [exampleQueries]="customExamples"
  ...>
</tip-smart-search>
```

### Custom Placeholder

```html
<tip-smart-search 
  [placeholder]="'Search your data with natural language...'"
  ...>
</tip-smart-search>
```

### Language Customization

Pass a language object with custom text:

```typescript
customLang = {
  SEARCH: 'Buscar',
  EXAMPLES: 'Ejemplos',
  RECENT_SEARCHES: 'Búsquedas Recientes',
  // ... other translations
};
```

## Error Handling

The component handles various error scenarios:

- **400 Bad Request**: Invalid search query
- **401 Unauthorized**: Authentication required
- **403 Forbidden**: Insufficient permissions
- **429 Too Many Requests**: Rate limiting
- **500+ Server Errors**: Backend issues
- **Network Errors**: Connection problems

All errors are converted to user-friendly messages.

## Performance

- **Query Caching**: Identical queries are cached for 24 hours
- **Debounced Input**: Prevents excessive API calls
- **Lazy Loading**: Recent queries loaded on demand
- **Optimized Rendering**: Uses trackBy functions for lists

## Security

- **Input Validation**: All queries are validated and sanitized
- **XSS Prevention**: HTML content is properly escaped
- **CSRF Protection**: Uses existing TIP security tokens
- **Rate Limiting**: Prevents abuse of AI services

## Browser Support

- **Chrome**: 70+
- **Firefox**: 65+
- **Safari**: 12+
- **Edge**: 79+
- **IE**: Not supported (Bootstrap 3.4.1 limitation)

## Dependencies

- Angular 8+
- Bootstrap 3.4.1
- Font Awesome 4.7+
- RxJS 6+

## Development

### Building

```bash
npm run build
```

### Testing

```bash
npm run test
```

### Linting

```bash
npm run lint
```

## Support

For issues or questions, contact the TIP development team or refer to the main TIP documentation.

## License

This component is part of the TIP application and follows the same licensing terms.