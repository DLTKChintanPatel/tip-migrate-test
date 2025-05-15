import { Injectable } from "@angular/core";
import { map, catchError } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Observable, Subscription, throwError } from "rxjs";
import { ObservableFactoryService } from "src/sm_client/app/sharedTools/observableFactory.service";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ReassignNcRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignNcRequestDTO.model";
import { NclineCListDTO } from "src/sm_client/app/common/dataservice/dto/nclineCListDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { NcLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncLetterRequestDTO.model";
import { NcCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataGetRequestDTO.model";
import { NcCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataSaveRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class NcCauseCorrectiveActionService {
    /** Array to track all subscriptions for cleanup */
    private subscriptions: Subscription[] = [];
    
    constructor(
        private angularDataService: AngularDataService,
        private observableFactory: ObservableFactoryService
    ) {
    }
    
    /**
     * Cleans up all managed subscriptions when service is destroyed or component calls cleanup
     */
    cleanup(): void {
        if (this.subscriptions.length > 0) {
            console.debug(`Cleaning up ${this.subscriptions.length} subscriptions in NcCauseCorrectiveActionService`);
            this.observableFactory.cleanupSubscriptions(this.subscriptions);
        }
    }

    getMemoText(request: MemoRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.getMemo(request),
            'getMemoText',
            this.subscriptions
        );
    }

    reassignNc(request: ReassignNcRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.reassignNc(request),
            'reassignNc',
            this.subscriptions
        );
    }

    saveCaCoForNc(request: NclineCListDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.saveCaCoForNc(request),
            'saveCaCoForNc',
            this.subscriptions
        );
    }

    processToNextNcStatus(request: NcProcessToNextStatusRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.processToNextNcStatus(request),
            'processToNextNcStatus',
            this.subscriptions
        );
    }

    getApprovalData(request: ApprovalGroupRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.getApprovalData(request),
            'getApprovalData',
            this.subscriptions
        );
    }

    getNextStatusAssignTo(request: NcProcessToNextStatusRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.getNextStatusAssignTo(request),
            'getNextStatusAssignTo',
            this.subscriptions
        );
    }

    checkModifyNclineC(request: NcLetterRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.checkModifyNclineC(request),
            'checkModifyNclineC',
            this.subscriptions
        );
    }

    getSavedCustomElementDataForNc(request: NcCustomDataGetRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.getSavedCustomElementDataForNc(request),
            'getSavedCustomElementDataForNc',
            this.subscriptions
        );
    }

    saveCustomElementDataForNc(request: NcCustomDataSaveRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.saveCustomElementDataForNc(request),
            'saveCustomElementDataForNc',
            this.subscriptions
        );
    }

    getAllCustomElements(params: CustomElementGetRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.getAllCustomElements(params),
            'getAllCustomElements',
            this.subscriptions
        );
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.updateRecordsToElementsRelation(params),
            'updateRecordsToElementsRelation',
            this.subscriptions
        );
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO): Observable<any> {
        return this.observableFactory.createServiceMethod(
            this.angularDataService.getSupplierDefaultContacts(request),
            'getSupplierDefaultContacts',
            this.subscriptions
        );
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
