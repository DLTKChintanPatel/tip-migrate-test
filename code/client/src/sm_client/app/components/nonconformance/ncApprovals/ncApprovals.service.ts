import { Injectable } from "@angular/core";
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
import { Observable, Subscription, throwError } from "rxjs";
import { ObservableFactoryService } from "src/sm_client/app/sharedTools/observableFactory.service";
import { catchError } from "rxjs/operators";
import { LoggingService } from "src/sm_client/app/utils/performance/logging.service";

/**
 * Service for managing NC Approvals functionality
 * Provides methods for working with NC approvals data and operations
 */
@Injectable({
    providedIn: "root"
})
export class NcApprovalsService {
    /** Array to track all subscriptions for cleanup */
    private subscriptions: Subscription[] = [];
    
    /** Default timeout for service operations in milliseconds */
    private readonly DEFAULT_TIMEOUT = 60000;

    constructor(
        private angularDataService: AngularDataService,
        private observableFactory: ObservableFactoryService,
        private loggingService: LoggingService
    ) {}

    /**
     * Gets NC approvals data with explicit error handling
     * @param param Request object containing filter parameters
     * @returns Observable with NC approvals data
     */
    getNCApprovalsData(param: NcApprovalsListRequestDTO): Observable<any> {
        try {
            const methodName = 'getNCApprovalsData';
            this.loggingService.debug(`${methodName} called with:`, param);
            
            return this.observableFactory.createServiceMethod(
                this.angularDataService.getNCApprovals(param).pipe(
                    catchError(error => {
                        this.loggingService.error(`${methodName} error:`, error);
                        return throwError(error);
                    })
                ),
                methodName,
                this.subscriptions,
                this.DEFAULT_TIMEOUT
            );
        } catch (error) {
            this.loggingService.error('Error creating getNCApprovalsData observable:', error);
            return throwError(error);
        }
    }

    /**
     * Gets memo text content with explicit error handling
     * @param request Request object with memo ID
     * @returns Observable with memo text data
     */
    getMemoText(request: MemoRequestDTO): Observable<any> {
        try {
            const methodName = 'getMemoText';
            this.loggingService.debug(`${methodName} called with:`, request);
            
            return this.observableFactory.createServiceMethod(
                this.angularDataService.getMemo(request).pipe(
                    catchError(error => {
                        this.loggingService.error(`${methodName} error:`, error);
                        return throwError(error);
                    })
                ),
                methodName,
                this.subscriptions,
                this.DEFAULT_TIMEOUT
            );
        } catch (error) {
            this.loggingService.error('Error creating getMemoText observable:', error);
            return throwError(error);
        }
    }

    /**
     * Updates an approval comment
     * @param request Comment update request data
     * @returns Observable with update operation result
     */
    updateApprovalComment(request: NCApprovalCommentsRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.updateNCApprovalComment(request),
            'updateApprovalComment',
            this.subscriptions
        );
    }

    /**
     * Sorts approval records
     * @param request Sort parameters
     * @returns Observable with sorted approval data
     */
    sortApprovals(request: NcSortApprovalRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.sortNcApprovals(request),
            'sortApprovals',
            this.subscriptions
        );
    }

    /**
     * Creates or updates an NC approval
     * @param param Approval data
     * @returns Observable with operation result
     */
    createOrUpdateNcApproval(param: NcProcessToNextStatusRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.createOrUpdateNcApproval(param),
            'createOrUpdateNcApproval',
            this.subscriptions
        );
    }

    /**
     * Validates an approval group
     * @param param Validation request parameters
     * @returns Observable with validation result
     */
    validateApprovedGrp(param: ValidateApprovedGrpRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.validateApprovedGrp(param),
            'validateApprovedGrp',
            this.subscriptions
        );
    }

    /**
     * Processes an NC to its next status
     * @param request Process request data
     * @returns Observable with processing result
     */
    processToNextNcStatus(request: NcProcessToNextStatusRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.processToNextNcStatus(request),
            'processToNextNcStatus',
            this.subscriptions
        );
    }

    /**
     * Gets nonconformance record data
     * @param request NC record request parameters
     * @returns Observable with NC record data
     */
    getNcRecord(request: NonconformanceGetRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.getNcRecord(request),
            'getNcRecord',
            this.subscriptions
        );
    }

    /**
     * Gets approval group data
     * @param request Approval group request
     * @returns Observable with approval group data
     */
    getApprovalData(request: ApprovalGroupRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.getApprovalData(request),
            'getApprovalData',
            this.subscriptions
        );
    }

    /**
     * Gets assignment info for the next status
     * @param request Status transition request data
     * @returns Observable with assignment data
     */
    getNextStatusAssignTo(request: NcProcessToNextStatusRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.getNextStatusAssignTo(request),
            'getNextStatusAssignTo',
            this.subscriptions
        );
    }

    /**
     * Gets supplier default contacts
     * @param request Supplier contacts request parameters
     * @returns Observable with supplier contact data
     */
    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.getSupplierDefaultContacts(request),
            'getSupplierDefaultContacts',
            this.subscriptions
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

    /**
     * Cleans up all managed subscriptions when service is destroyed or component calls cleanup
     * Uses LoggingService for environment-appropriate logging
     */
    cleanup(): void {
        try {
            if (this.subscriptions.length > 0) {
                this.loggingService.debug(`Cleaning up ${this.subscriptions.length} subscriptions in NcApprovalsService`);
                this.observableFactory.cleanupSubscriptions(this.subscriptions);
            }
        } catch (error) {
            this.loggingService.error('Error during NcApprovalsService cleanup:', error);
        }
    }
}