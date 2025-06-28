import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { SmartSearchService, NlsSearchRequest, NlsSearchResponse } from './smart-search.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

describe('SmartSearchService', () => {
  let service: SmartSearchService;
  let mockAngularDataService: jasmine.SpyObj<AngularDataService>;
  let mockUserData: any;

  beforeEach(() => {
    const angularDataServiceSpy = jasmine.createSpyObj('AngularDataService', ['nlsSearch', 'nlsHistory', 'getUser']);
    
    mockUserData = {
      loginId: 'testUser',
      businessUnit: 'testBU'
    };

    TestBed.configureTestingModule({
      providers: [
        SmartSearchService,
        { provide: AngularDataService, useValue: angularDataServiceSpy }
      ]
    });

    service = TestBed.inject(SmartSearchService);
    mockAngularDataService = TestBed.inject(AngularDataService) as jasmine.SpyObj<AngularDataService>;
    
    // Setup default user data mock
    mockAngularDataService.getUser.and.returnValue({
      getUserData: () => mockUserData
    });
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('search method', () => {
    it('should create correct request object', () => {
      const expectedRequest: NlsSearchRequest = {
        query: 'test query',
        moduleType: 'NC',
        userId: 'testUser',
        businessUnit: 'testBU'
      };

      const mockResponse = {
        body: {
          queryId: '123',
          queryParams: { test: 'params' },
          messageType: 'success',
          fromCache: false
        }
      };

      mockAngularDataService.nlsSearch.and.returnValue(of(mockResponse));

      service.search('test query', 'NC').subscribe();

      expect(mockAngularDataService.nlsSearch).toHaveBeenCalledWith(expectedRequest);
    });

    it('should trim whitespace from query', () => {
      const mockResponse = {
        body: {
          queryId: '123',
          queryParams: { test: 'params' },
          messageType: 'success',
          fromCache: false
        }
      };

      mockAngularDataService.nlsSearch.and.returnValue(of(mockResponse));

      service.search('  test query  ', 'NC').subscribe();

      const calledRequest = mockAngularDataService.nlsSearch.calls.mostRecent().args[0];
      expect(calledRequest.query).toBe('test query');
    });

    it('should return successful response', () => {
      const mockResponseBody: NlsSearchResponse = {
        queryId: '123',
        queryParams: { test: 'params' },
        messageType: 'success',
        fromCache: false
      };

      const mockResponse = { body: mockResponseBody };
      mockAngularDataService.nlsSearch.and.returnValue(of(mockResponse));

      service.search('test query', 'NC').subscribe(response => {
        expect(response).toEqual(mockResponseBody);
      });
    });

    it('should handle invalid response structure', () => {
      const mockResponse = { body: null };
      mockAngularDataService.nlsSearch.and.returnValue(of(mockResponse));

      service.search('test query', 'NC').subscribe(response => {
        expect(response.messageType).toBe('error');
        expect(response.message).toContain('Search failed');
      });
    });

    it('should handle missing response body', () => {
      const mockResponse = {};
      mockAngularDataService.nlsSearch.and.returnValue(of(mockResponse));

      service.search('test query', 'NC').subscribe(response => {
        expect(response.messageType).toBe('error');
        expect(response.message).toContain('Search failed');
      });
    });

    it('should handle 400 Bad Request error', () => {
      const error = { status: 400 };
      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      service.search('test query', 'NC').subscribe(response => {
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Invalid search query. Please check your input and try again.');
      });
    });

    it('should handle 401 Unauthorized error', () => {
      const error = { status: 401 };
      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      service.search('test query', 'NC').subscribe(response => {
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Authentication required. Please log in and try again.');
      });
    });

    it('should handle 403 Forbidden error', () => {
      const error = { status: 403 };
      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      service.search('test query', 'NC').subscribe(response => {
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('You do not have permission to perform this search.');
      });
    });

    it('should handle 429 Too Many Requests error', () => {
      const error = { status: 429 };
      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      service.search('test query', 'NC').subscribe(response => {
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Too many requests. Please wait a moment and try again.');
      });
    });

    it('should handle 500 Server Error', () => {
      const error = { status: 500 };
      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      service.search('test query', 'NC').subscribe(response => {
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Server error. Please try again later.');
      });
    });

    it('should handle timeout error', () => {
      const error = { name: 'TimeoutError' };
      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      service.search('test query', 'NC').subscribe(response => {
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Search timed out. Please try a simpler query.');
      });
    });

    it('should handle unknown error', () => {
      const error = { status: 0 };
      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      service.search('test query', 'NC').subscribe(response => {
        expect(response.messageType).toBe('error');
        expect(response.message).toBe('Search failed. Please try again.');
      });
    });
  });

  describe('getRecentQueries method', () => {
    it('should create correct request parameters', () => {
      const expectedParams = {
        userId: 'testUser',
        moduleType: 'NC'
      };

      const mockResponse = {
        body: {
          questions: [
            { question: 'query1' },
            { question: 'query2' }
          ]
        }
      };

      mockAngularDataService.nlsHistory.and.returnValue(of(mockResponse));

      service.getRecentQueries('NC').subscribe();

      expect(mockAngularDataService.nlsHistory).toHaveBeenCalledWith(expectedParams);
    });

    it('should return array of question strings', () => {
      const mockResponse = {
        body: {
          questions: [
            { question: 'query1' },
            { question: 'query2' },
            { question: 'query3' }
          ]
        }
      };

      mockAngularDataService.nlsHistory.and.returnValue(of(mockResponse));

      service.getRecentQueries('NC').subscribe(queries => {
        expect(queries).toEqual(['query1', 'query2', 'query3']);
      });
    });

    it('should handle empty questions array', () => {
      const mockResponse = {
        body: {
          questions: []
        }
      };

      mockAngularDataService.nlsHistory.and.returnValue(of(mockResponse));

      service.getRecentQueries('NC').subscribe(queries => {
        expect(queries).toEqual([]);
      });
    });

    it('should handle missing questions property', () => {
      const mockResponse = {
        body: {}
      };

      mockAngularDataService.nlsHistory.and.returnValue(of(mockResponse));

      service.getRecentQueries('NC').subscribe(queries => {
        expect(queries).toEqual([]);
      });
    });

    it('should handle missing body property', () => {
      const mockResponse = {};

      mockAngularDataService.nlsHistory.and.returnValue(of(mockResponse));

      service.getRecentQueries('NC').subscribe(queries => {
        expect(queries).toEqual([]);
      });
    });

    it('should handle error response', () => {
      const error = new Error('Network error');
      mockAngularDataService.nlsHistory.and.returnValue(throwError(error));

      service.getRecentQueries('NC').subscribe(queries => {
        expect(queries).toEqual([]);
      });
    });
  });

  describe('error message handling', () => {
    beforeEach(() => {
      spyOn(console, 'error'); // Suppress console.error in tests
    });

    it('should log errors to console', () => {
      const error = new Error('Test error');
      mockAngularDataService.nlsSearch.and.returnValue(throwError(error));

      service.search('test query', 'NC').subscribe();

      expect(console.error).toHaveBeenCalledWith('Smart search error:', error);
    });

    it('should log history errors to console', () => {
      const error = new Error('History error');
      mockAngularDataService.nlsHistory.and.returnValue(throwError(error));

      service.getRecentQueries('NC').subscribe();

      expect(console.error).toHaveBeenCalledWith('Error loading recent queries:', error);
    });
  });

  describe('user data integration', () => {
    it('should use current user data for requests', () => {
      mockUserData.loginId = 'newUser';
      mockUserData.businessUnit = 'newBU';

      const mockResponse = {
        body: {
          queryId: '123',
          queryParams: {},
          messageType: 'success',
          fromCache: false
        }
      };

      mockAngularDataService.nlsSearch.and.returnValue(of(mockResponse));

      service.search('test', 'NC').subscribe();

      const calledRequest = mockAngularDataService.nlsSearch.calls.mostRecent().args[0];
      expect(calledRequest.userId).toBe('newUser');
      expect(calledRequest.businessUnit).toBe('newBU');
    });

    it('should handle missing user data gracefully', () => {
      mockAngularDataService.getUser.and.returnValue({
        getUserData: () => ({})
      });

      const mockResponse = {
        body: {
          queryId: '123',
          queryParams: {},
          messageType: 'success',
          fromCache: false
        }
      };

      mockAngularDataService.nlsSearch.and.returnValue(of(mockResponse));

      service.search('test', 'NC').subscribe();

      const calledRequest = mockAngularDataService.nlsSearch.calls.mostRecent().args[0];
      expect(calledRequest.userId).toBeUndefined();
      expect(calledRequest.businessUnit).toBeUndefined();
    });
  });

  describe('request validation', () => {
    it('should handle empty query string', () => {
      const mockResponse = {
        body: {
          queryId: '123',
          queryParams: {},
          messageType: 'success',
          fromCache: false
        }
      };

      mockAngularDataService.nlsSearch.and.returnValue(of(mockResponse));

      service.search('', 'NC').subscribe();

      const calledRequest = mockAngularDataService.nlsSearch.calls.mostRecent().args[0];
      expect(calledRequest.query).toBe('');
    });

    it('should handle whitespace-only query string', () => {
      const mockResponse = {
        body: {
          queryId: '123',
          queryParams: {},
          messageType: 'success',
          fromCache: false
        }
      };

      mockAngularDataService.nlsSearch.and.returnValue(of(mockResponse));

      service.search('   ', 'NC').subscribe();

      const calledRequest = mockAngularDataService.nlsSearch.calls.mostRecent().args[0];
      expect(calledRequest.query).toBe('');
    });

    it('should handle various module types', () => {
      const moduleTypes = ['NC', 'IP', 'DM', 'CA'];
      const mockResponse = {
        body: {
          queryId: '123',
          queryParams: {},
          messageType: 'success',
          fromCache: false
        }
      };

      mockAngularDataService.nlsSearch.and.returnValue(of(mockResponse));

      moduleTypes.forEach(moduleType => {
        service.search('test', moduleType).subscribe();
        const calledRequest = mockAngularDataService.nlsSearch.calls.mostRecent().args[0];
        expect(calledRequest.moduleType).toBe(moduleType);
      });
    });
  });
});