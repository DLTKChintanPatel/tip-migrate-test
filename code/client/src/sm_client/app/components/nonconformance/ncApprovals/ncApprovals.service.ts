import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map, shareReplay } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { NcApprovalsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncApprovalsListRequestDTO.model";
import { NCApprovalCommentsRequestDTO } from "src/sm_client/app/common/dataservice/dto/nCApprovalCommentsRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NcSortApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSortApprovalRequestDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";


@Injectable({
    providedIn: "root"
})
export class NcApprovalsService {
    // Cache storage with key-based expiry
    // Cache storage with expiration and request coalescing
    private cacheMap = new Map<string, { observable: Observable<any>, expiry: number }>();
    private readonly CACHE_TIME = 30000; // 30 seconds
    
    /**
     * Generic caching helper for API requests
     * Handles request coalescing and cache expiration
     * 
     * @param cacheKey The cache key to use
     * @param requestFn Function that returns the observable to cache
     * @param cacheTime Optional custom cache time in ms
     * @returns The cached or fresh Observable
     */
    private getCachedRequest<T>(cacheKey: string, requestFn: () => Observable<T>, cacheTime?: number): Observable<T> {
        const now = Date.now();
        const expiryTime = cacheTime || this.CACHE_TIME;
        
        // Check if we have a valid cache entry
        if (this.cacheMap.has(cacheKey)) {
            const cache = this.cacheMap.get(cacheKey);
            // If cache entry is still valid, return it
            if (cache.expiry > now) {
                return cache.observable as Observable<T>;
            }
            // Otherwise remove expired entry
            this.cacheMap.delete(cacheKey);
        }
        
        // Create and cache the observable
        const response = requestFn().pipe(
            shareReplay({ bufferSize: 1, refCount: false })
        );
        
        // Store the observable and its expiration time
        this.cacheMap.set(cacheKey, {
            observable: response,
            expiry: now + expiryTime
        });
        
        return response;
    }
    
    constructor(private angularDataService: AngularDataService) {
    }

    /**
     * Creates a cache key based on request parameters
     */
    private createCacheKey(method: string, params: any): string {
        return `${method}:${JSON.stringify(params)}`;
    }
    
    /**
     * Clears the cache for a specific method or the entire cache
     */
    /**
     * Cleans up and clears the cache for a specific method or the entire cache
     * @param method Optional method name to clear specific caches
     */
    clearCache(method?: string): void {
        if (method) {
            // Clear only entries starting with the method name
            const keysToRemove = Array.from(this.cacheMap.keys())
                .filter(key => key.startsWith(`${method}:`));
            
            keysToRemove.forEach(key => this.cacheMap.delete(key));
        } else {
            // Clear the entire cache
            this.cacheMap.clear();
        }
    }
    
    /**
     * Service cleanup method - should be called when service is destroyed
     * in a real service-level destroy hook (not present in Angular services by default)
     */
    cleanup(): void {
        this.clearCache();
    }

    /**
     * Gets approvals data with caching for repeated calls
     */
    getNCApprovalsData(param: NcApprovalsListRequestDTO) {
        // No caching here as this data changes frequently
        return this.angularDataService.getNCApprovals(param)
            .pipe(map(result => result.body));
    }

    /**
     * Gets memo text with caching - memo text rarely changes once retrieved
     */
    getMemoText(request: MemoRequestDTO) {
        const cacheKey = this.createCacheKey('getMemoText', request);
        return this.getCachedRequest(
            cacheKey,
            () => this.angularDataService.getMemo(request).pipe(map(result => result.body))
        );
    }

    /**
     * Updates approval comment - no caching as this is a write operation
     */
    updateApprovalComment(request: NCApprovalCommentsRequestDTO) {
        // Clear any cached memo text
        this.clearCache('getMemoText');
        return this.angularDataService.updateNCApprovalComment(request)
            .pipe(map(result => result.body));
    }

    /**
     * Sorts approvals - no caching as this is a write operation
     */
    sortApprovals(request: NcSortApprovalRequestDTO) {
        return this.angularDataService.sortNcApprovals(request)
            .pipe(map(result => result.body));
    }

    /**
     * Creates or updates NC approval - no caching as this is a write operation
     */
    createOrUpdateNcApproval(param: NcProcessToNextStatusRequestDTO) {
        // Clear approval data caches since they'll be stale after this
        this.clearCache('getApprovalData');
        this.clearCache('getNCApprovalsData');
        
        return this.angularDataService.createOrUpdateNcApproval(param)
            .pipe(map(result => result.body));
    }

    /**
     * Validates approved group with caching
     */
    validateApprovedGrp(param: ValidateApprovedGrpRequestDTO) {
        // Only cache when not including password (authorization check without password is cacheable)
        if (!param.passwd) {
            const cacheKey = this.createCacheKey('validateApprovedGrp', param);
            return this.getCachedRequest(
                cacheKey,
                () => this.angularDataService.validateApprovedGrp(param).pipe(map(result => result.body))
            );
        }
        
        // Don't cache requests with password
        return this.angularDataService.validateApprovedGrp(param)
            .pipe(map(result => result.body));
    }

    /**
     * Process to next NC status - no caching as this is a write operation
     */
    processToNextNcStatus(request: NcProcessToNextStatusRequestDTO) {
        // Clear caches for status-related data
        this.clearCache('getNextStatusAssignTo');
        this.clearCache('getNCApprovalsData');
        
        return this.angularDataService.processToNextNcStatus(request)
            .pipe(map(result => result.body));
    }

    /**
     * Gets NC record with caching
     */
    getNcRecord(request: NonconformanceGetRequestDTO) {
        // Don't cache this data as it's core to the module and needs to be fresh
        return this.angularDataService.getNcRecord(request)
            .pipe(map(result => result.body));
    }

    /**
     * Gets approval data with caching
     */
    getApprovalData(request: ApprovalGroupRequestDTO) {
        const cacheKey = this.createCacheKey('getApprovalData', request);
        return this.getCachedRequest(
            cacheKey,
            () => this.angularDataService.getApprovalData(request).pipe(map(result => result.body))
        );
    }

    /**
     * Gets next status assignTo data with caching
     */
    getNextStatusAssignTo(request: NcProcessToNextStatusRequestDTO) {
        const cacheKey = this.createCacheKey('getNextStatusAssignTo', request);
        return this.getCachedRequest(
            cacheKey,
            () => this.angularDataService.getNextStatusAssignTo(request).pipe(map(result => result.body))
        );
    }

    /**
     * Gets supplier default contacts with caching - typically static data
     */
    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        const cacheKey = this.createCacheKey('getSupplierDefaultContacts', request);
        // Use extended cache time (60 seconds) for reference data
        return this.getCachedRequest(
            cacheKey,
            () => this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body)),
            this.CACHE_TIME * 2
        );
    }

    getApprovalsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang["REVISION"]
            },
            {
                "alignment":    'center',
                "dataField":    'presp',
                "caption":      lang["RESP_FOR_APPROVAL"],
                "cellTemplate": "prespDrillDown"
            },
            {
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "dataType":  'datetime',
                "format":    'MM/dd/yyyy hh:mm:ss a',
                "caption":   lang["TRANSACTION_COMPLETED"]
            },
            {
                "alignment":    'center',
                "dataField":    'approvedby',
                "caption":      lang["TRANSACTED_BY"],
                "cellTemplate": "approvedbyDrillDown"
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "caption":   lang["APPROVAL_STATUS"],
            },
            {
                "alignment":          'center',
                "dataField":          'markNoNaAppr',
                "caption":            lang["N_A_NOT_ALLOWED"],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.markNoNaAppr == 'T') ? true : false;
                    return cellvalue;
                }
            }
        ];
        return columns;
    }

    getLoginIdGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang["APPROVAL_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang["LOGIN_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang["FIRST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang["LAST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "format":    'MM/dd/yyyy hh:mm:ss a',
                "caption":   lang["DATE_MODIFIED"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["WHO_MODIFIED"]
            }

        ];
        return columns;
    }
}
