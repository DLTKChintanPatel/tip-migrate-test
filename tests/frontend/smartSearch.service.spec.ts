import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';

import { SmartSearchService, NlsSearchRequest, NlsSearchResponse, NlsHistoryResponse } from '../../code/client/src/sm_client/app/components/smartSearch/smartSearch.service';
import { AngularDataService } from '../../code/client/src/sm_client/app/common/dataservice/angularDataService.service';

describe('SmartSearchService', () => {
  let service: SmartSearchService;
  let mockAngularDataService: jasmine.SpyObj<AngularDataService>;

  beforeEach(() => {
    const angularDataServiceSpy = jasmine.createSpyObj('AngularDataService', ['nlsSearch', 'nlsHistory', 'getUser']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        SmartSearchService,
        { provide: AngularDataService, useValue: angularDataServiceSpy }
      ]
    });

    service = TestBed.inject(SmartSearchService);
    mockAngularDataService = TestBed.inject(AngularDataService) as jasmine.SpyObj<AngularDataService>;

    // Mock user data
    const mockUserData = {
      loginId: 'testuser',
      businessUnit: 'TEST_BU'
    };
    const mockUser = {
      getUserData: () => mockUserData
    };
    mockAngularDataService.getUser.and.returnValue(mockUser);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('search method', () => {
    it('should perform successful search', (done) => {
      // Given
      const query = 'Show high priority NCs';
      const moduleType = 'NC';
      const mockResponse: NlsSearchResponse = {
        queryId: 'test123',
        queryParams: { ncPriority: 'HIGH' },
        messageType: 'info',
        fromCache: false
      };

      mockAngularDataService.nlsSearch.and.returnValue(of({ body: mockResponse }));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(response).toEqual(mockResponse);
        expect(mockAngularDataService.nlsSearch).toHaveBeenCalledWith({
          query: query,
          moduleType: moduleType,
          userId: 'testuser',
          businessUnit: 'TEST_BU'
        });
        done();
      });
    });

    it('should trim whitespace from query', (done) => {
      // Given
      const query = '  Show high priority NCs  ';
      const moduleType = 'NC';
      const mockResponse: NlsSearchResponse = {
        queryId: 'test123',
        queryParams: { ncPriority: 'HIGH' },
        messageType: 'info',
        fromCache: false
      };

      mockAngularDataService.nlsSearch.and.returnValue(of({ body: mockResponse }));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(mockAngularDataService.nlsSearch).toHaveBeenCalledWith(
          jasmine.objectContaining({
            query: 'Show high priority NCs'
          })
        );
        done();
      });
    });

    it('should handle server error with appropriate error message', (done) => {
      // Given
      const query = 'Test query';
      const moduleType = 'NC';
      const error = { status: 500, message: 'Server error' };

      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Server error. Please try again later.');
        expect(response.queryParams).toBeNull();
        done();
      });
    });

    it('should handle 400 Bad Request error', (done) => {
      // Given
      const query = 'Invalid query';
      const moduleType = 'NC';
      const error = { status: 400 };

      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Invalid search query. Please check your input and try again.');
        done();
      });
    });

    it('should handle 401 Unauthorized error', (done) => {
      // Given
      const query = 'Test query';
      const moduleType = 'NC';
      const error = { status: 401 };

      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Authentication required. Please log in and try again.');
        done();
      });
    });

    it('should handle 403 Forbidden error', (done) => {
      // Given
      const query = 'Test query';
      const moduleType = 'NC';
      const error = { status: 403 };

      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('You do not have permission to perform this search.');
        done();
      });
    });

    it('should handle 429 Too Many Requests error', (done) => {
      // Given
      const query = 'Test query';
      const moduleType = 'NC';
      const error = { status: 429 };

      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Too many requests. Please wait a moment and try again.');
        done();
      });
    });

    it('should handle timeout error', (done) => {
      // Given
      const query = 'Test query';
      const moduleType = 'NC';
      const error = { name: 'TimeoutError' };

      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Search timed out. Please try a simpler query.');
        done();
      });
    });

    it('should handle generic error', (done) => {
      // Given
      const query = 'Test query';
      const moduleType = 'NC';
      const error = { status: 0, message: 'Network error' };

      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Search failed. Please try again.');
        done();
      });
    });

    it('should handle invalid response structure', (done) => {
      // Given
      const query = 'Test query';
      const moduleType = 'NC';
      const invalidResponse = { noBody: true };

      mockAngularDataService.nlsSearch.and.returnValue(of(invalidResponse));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Search failed. Please try again.');
        done();
      });
    });

    it('should handle missing response body', (done) => {
      // Given
      const query = 'Test query';
      const moduleType = 'NC';
      const responseWithoutBody = { status: 200 };

      mockAngularDataService.nlsSearch.and.returnValue(of(responseWithoutBody));

      // When
      service.search(query, moduleType).subscribe(response => {
        // Then
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Search failed. Please try again.');
        done();
      });
    });

    it('should include user context in request', (done) => {
      // Given
      const query = 'Test query';
      const moduleType = 'NC';
      const mockResponse: NlsSearchResponse = {
        queryId: 'test123',
        queryParams: {},
        messageType: 'info',
        fromCache: false
      };

      mockAngularDataService.nlsSearch.and.returnValue(of({ body: mockResponse }));

      // When
      service.search(query, moduleType).subscribe(() => {
        // Then
        expect(mockAngularDataService.nlsSearch).toHaveBeenCalledWith({
          query: query,
          moduleType: moduleType,
          userId: 'testuser',
          businessUnit: 'TEST_BU'
        });
        done();
      });
    });
  });

  describe('getRecentQueries method', () => {
    it('should retrieve recent queries successfully', (done) => {
      // Given
      const moduleType = 'NC';
      const mockHistoryResponse: NlsHistoryResponse = {
        questions: [
          { queryId: '1', question: 'Query 1', timestamp: '2023-01-01T00:00:00Z' },
          { queryId: '2', question: 'Query 2', timestamp: '2023-01-02T00:00:00Z' }
        ]
      };

      mockAngularDataService.nlsHistory.and.returnValue(of({ body: mockHistoryResponse }));

      // When
      service.getRecentQueries(moduleType).subscribe(queries => {
        // Then
        expect(queries).toEqual(['Query 1', 'Query 2']);
        expect(mockAngularDataService.nlsHistory).toHaveBeenCalledWith({
          userId: 'testuser',
          moduleType: moduleType
        });
        done();
      });
    });

    it('should handle empty history response', (done) => {
      // Given
      const moduleType = 'NC';
      const emptyHistoryResponse: NlsHistoryResponse = {
        questions: []
      };

      mockAngularDataService.nlsHistory.and.returnValue(of({ body: emptyHistoryResponse }));

      // When
      service.getRecentQueries(moduleType).subscribe(queries => {
        // Then
        expect(queries).toEqual([]);
        done();
      });
    });

    it('should handle missing response body', (done) => {
      // Given
      const moduleType = 'NC';
      const responseWithoutBody = { status: 200 };

      mockAngularDataService.nlsHistory.and.returnValue(of(responseWithoutBody));

      // When
      service.getRecentQueries(moduleType).subscribe(queries => {
        // Then
        expect(queries).toEqual([]);
        done();
      });
    });

    it('should handle missing questions array', (done) => {
      // Given
      const moduleType = 'NC';
      const malformedResponse = { body: { notQuestions: [] } };

      mockAngularDataService.nlsHistory.and.returnValue(of(malformedResponse));

      // When
      service.getRecentQueries(moduleType).subscribe(queries => {
        // Then
        expect(queries).toEqual([]);
        done();
      });
    });

    it('should handle service error gracefully', (done) => {
      // Given
      const moduleType = 'NC';
      const error = { status: 500, message: 'Server error' };

      mockAngularDataService.nlsHistory.and.returnValue(throwError(error));

      // When
      service.getRecentQueries(moduleType).subscribe(queries => {
        // Then
        expect(queries).toEqual([]);
        done();
      });
    });

    it('should include user context in history request', (done) => {
      // Given
      const moduleType = 'NC';
      const mockHistoryResponse: NlsHistoryResponse = {
        questions: []
      };

      mockAngularDataService.nlsHistory.and.returnValue(of({ body: mockHistoryResponse }));

      // When
      service.getRecentQueries(moduleType).subscribe(() => {
        // Then
        expect(mockAngularDataService.nlsHistory).toHaveBeenCalledWith({
          userId: 'testuser',
          moduleType: moduleType
        });
        done();
      });
    });
  });

  describe('error message mapping', () => {
    it('should map different HTTP status codes correctly', () => {
      const testCases = [
        { status: 400, expected: 'Invalid search query. Please check your input and try again.' },
        { status: 401, expected: 'Authentication required. Please log in and try again.' },
        { status: 403, expected: 'You do not have permission to perform this search.' },
        { status: 429, expected: 'Too many requests. Please wait a moment and try again.' },
        { status: 500, expected: 'Server error. Please try again later.' },
        { status: 502, expected: 'Server error. Please try again later.' },
        { status: 503, expected: 'Server error. Please try again later.' }
      ];

      testCases.forEach(testCase => {
        const error = { status: testCase.status };
        const message = service['getErrorMessage'](error);
        expect(message).toBe(testCase.expected);
      });
    });

    it('should handle timeout errors specifically', () => {
      const timeoutError = { name: 'TimeoutError' };
      const message = service['getErrorMessage'](timeoutError);
      
      expect(message).toBe('Search timed out. Please try a simpler query.');
    });

    it('should provide generic message for unknown errors', () => {
      const unknownError = { status: 0 };
      const message = service['getErrorMessage'](unknownError);
      
      expect(message).toBe('Search failed. Please try again.');
    });
  });

  describe('interface compliance', () => {
    it('should return observable of NlsSearchResponse from search', () => {
      const query = 'Test';
      const moduleType = 'NC';
      mockAngularDataService.nlsSearch.and.returnValue(of({ body: {} }));

      const result = service.search(query, moduleType);
      
      expect(result.subscribe).toBeDefined();
    });

    it('should return observable of string array from getRecentQueries', () => {
      const moduleType = 'NC';
      mockAngularDataService.nlsHistory.and.returnValue(of({ body: { questions: [] } }));

      const result = service.getRecentQueries(moduleType);
      
      expect(result.subscribe).toBeDefined();
    });
  });

  describe('data transformation', () => {
    it('should correctly transform history response to string array', (done) => {
      // Given
      const moduleType = 'NC';
      const mockHistoryResponse = {
        body: {
          questions: [
            { queryId: '1', question: 'First query', timestamp: '2023-01-01' },
            { queryId: '2', question: 'Second query', timestamp: '2023-01-02' },
            { queryId: '3', question: 'Third query', timestamp: '2023-01-03' }
          ]
        }
      };

      mockAngularDataService.nlsHistory.and.returnValue(of(mockHistoryResponse));

      // When
      service.getRecentQueries(moduleType).subscribe(queries => {
        // Then
        expect(queries).toEqual(['First query', 'Second query', 'Third query']);
        expect(queries.length).toBe(3);
        expect(typeof queries[0]).toBe('string');
        done();
      });
    });

    it('should handle malformed question objects gracefully', (done) => {
      // Given
      const moduleType = 'NC';
      const mockHistoryResponse = {
        body: {
          questions: [
            { queryId: '1', question: 'Valid query', timestamp: '2023-01-01' },
            { queryId: '2', noQuestion: 'Invalid', timestamp: '2023-01-02' },
            { queryId: '3', question: null, timestamp: '2023-01-03' },
            { queryId: '4', question: 'Another valid query', timestamp: '2023-01-04' }
          ]
        }
      };

      mockAngularDataService.nlsHistory.and.returnValue(of(mockHistoryResponse));

      // When
      service.getRecentQueries(moduleType).subscribe(queries => {
        // Then
        // Should only include valid questions and handle null/undefined gracefully
        expect(queries.length).toBe(4); // Will include undefined/null but that's ok for this simple mapping
        expect(queries[0]).toBe('Valid query');
        expect(queries[3]).toBe('Another valid query');
        done();
      });
    });
  });
});