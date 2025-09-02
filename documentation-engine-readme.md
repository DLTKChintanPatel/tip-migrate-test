# Documentation Parsing & Integration Engine

A comprehensive system for parsing, indexing, and analyzing documentation from multiple sources including Confluence, Notion, Markdown files, and API specifications.

## Features

### Core Parsing Capabilities
- **Multi-format Support**: Confluence, Notion, Markdown, OpenAPI/Swagger specifications
- **Intelligent Content Extraction**: Structured parsing with section detection, code snippet extraction, and metadata capture
- **Link Analysis**: Internal/external link detection and categorization
- **Tag Management**: Automatic tag extraction and categorization

### Search & Indexing
- **Full-text Search**: Fast text-based search with relevance scoring
- **Faceted Search**: Filter by document type, tags, date ranges
- **Semantic Analysis**: Content understanding and relationship mapping
- **Search Suggestions**: Query suggestions and auto-complete

### Quality Assessment
- **Completeness Scoring**: Evaluates document structure and content coverage
- **Accuracy Metrics**: Link validation, code snippet verification, freshness analysis
- **Clarity Analysis**: Readability scoring and formatting consistency checks
- **Maintenance Tracking**: Version control awareness and update frequency

### Version Management
- **Change Detection**: Automatic detection of document updates
- **Version History**: Track document evolution over time
- **Synchronization**: Automated sync with source systems
- **Conflict Resolution**: Handle concurrent updates gracefully

## Architecture

### Backend (Java/Spring)
```
com.tiptech.documentationengine/
├── core/                    # Main orchestration engine
├── parsers/                 # Format-specific parsers
│   ├── ConfluenceParser
│   ├── NotionParser
│   ├── MarkdownParser
│   └── ApiSpecParser
├── indexing/               # Search and indexing services
├── quality/                # Quality analysis and scoring
├── dto/                    # Data transfer objects
└── api/                    # REST API controllers
```

### Frontend (Angular/TypeScript)
```
app/documentation-engine/
├── components/             # UI components
├── services/              # API integration services
├── models/                # TypeScript interfaces
└── pipes/                 # Data transformation pipes
```

## API Endpoints

### Document Parsing
- `POST /api/documentation/parse` - Parse documents from sources
- `GET /api/documentation/source-types` - Get supported source types

### Search
- `GET /api/documentation/search` - Basic search with query parameters
- `POST /api/documentation/search/advanced` - Advanced search with filters

### Statistics
- `GET /api/documentation/stats` - Get documentation statistics
- `GET /api/documentation/health` - Health check endpoint

### Synchronization
- `POST /api/documentation/sync` - Synchronize all sources

## Configuration

### Document Sources
Configure document sources with authentication and connection details:

```json
{
  "id": "confluence-main",
  "url": "https://company.atlassian.net/wiki/spaces/DOC",
  "type": "CONFLUENCE",
  "credentials": {
    "username": "user@company.com",
    "token": "api-token"
  },
  "enabled": true,
  "businessUnit": "Engineering"
}
```

### Supported Source Types
- **CONFLUENCE**: Atlassian Confluence pages and spaces
- **NOTION**: Notion pages and databases
- **MARKDOWN**: GitHub/GitLab markdown files and repositories
- **API_SPEC**: OpenAPI/Swagger specifications (JSON/YAML)

## Quality Metrics

The system evaluates documentation quality across four dimensions:

### Completeness (30% weight)
- Presence of title, introduction, conclusion
- Section count and structure
- Code examples and metadata

### Accuracy (25% weight)
- Broken link detection
- Code snippet validation
- Freshness of content

### Clarity (25% weight)
- Readability scoring (Flesch Reading Ease)
- Consistent formatting
- Appropriate sentence length

### Maintenance (20% weight)
- Version control integration
- Change log presence
- Update frequency

## Usage Examples

### Basic Search
```typescript
const searchRequest = {
  query: 'authentication API',
  offset: 0,
  limit: 20,
  sortBy: 'relevance'
};

documentService.searchDocuments(searchRequest)
  .subscribe(results => {
    console.log(`Found ${results.totalCount} documents`);
  });
```

### Parse Documents
```typescript
const sources = [
  {
    id: 'api-docs',
    url: 'https://api.company.com/openapi.json',
    type: 'API_SPEC'
  }
];

documentService.parseDocuments(sources)
  .subscribe(result => {
    console.log(`Parsed ${result.successCount} documents`);
  });
```

### Quality Analysis
```typescript
documentService.getDocumentStats()
  .subscribe(stats => {
    console.log(`Average quality: ${stats.averageQualityScore}%`);
    console.log(`Total documents: ${stats.totalDocuments}`);
  });
```

## Integration with TIP System

The Documentation Engine integrates seamlessly with the existing TIP architecture:

- **Authentication**: Uses existing Spring Security framework
- **Database**: Leverages established connection patterns
- **UI Components**: Built with DevExtreme components for consistency
- **Business Units**: Respects multi-tenant access controls

## Performance Considerations

- **Concurrent Parsing**: Multiple documents parsed in parallel
- **Caching**: In-memory caching for frequently accessed content
- **Indexing**: Optimized search indexes for fast retrieval
- **Batch Operations**: Bulk processing for large document sets

## Security Features

- **Authentication Required**: All API endpoints require valid authentication
- **Business Unit Isolation**: Documents segregated by business unit
- **Credential Management**: Secure storage of third-party API credentials
- **Access Control**: Role-based access to documentation sources

## Monitoring & Logging

- **Comprehensive Logging**: All operations logged with context
- **Health Checks**: Built-in health monitoring endpoints
- **Performance Metrics**: Response times and success rates tracked
- **Error Tracking**: Detailed error reporting and analysis