import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { ChCcaListDTO } from "src/sm_client/app/common/dataservice/dto/chCcaListDTO.model";
import { ChCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataGetRequestDTO.model";
import { ChCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataSaveRequestDTO.model";
import { ChProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/chProcessToNextStatusRequestDTO.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ReassignChRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignChRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class ChCauseCorrectiveActionService {
    constructor(private angularDataService: AngularDataService) {
        
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(response => response.body));
    }

    // saveChCaCoDiscrepancy(request) {
    //     return this.angularDataService.saveCauseCorrectiveAction(request).pipe(map(response => response.body));
    // }

    reassignCh(request: ReassignChRequestDTO) {
        return this.angularDataService.reassignCh(request).pipe(map(response => response.body));
    }

    saveCaCoForCh(request: ChCcaListDTO) {
        return this.angularDataService.saveCaCoForCh(request).pipe(map(response => response.body));
    }

    processToNextChStatus(request: ChProcessToNextStatusRequestDTO) {
        return this.angularDataService.processToNextChStatus(request).pipe(map(response => response.body));
    }

    getChRecord(request: ChRecordGetRequestDTO) {
        return this.angularDataService.getChRecord(request).pipe(map(response => response.body));
    }

    getApprovalData(request: ApprovalGroupRequestDTO) {
        return this.angularDataService.getApprovalData(request).pipe(map(response => response.body));
    }

    getNextStatusAssignTo(request: ChProcessToNextStatusRequestDTO) {
        return this.angularDataService.getNextStatusAssignToCh(request).pipe(map(response => response.body));
    }

    // checkModifyChlineC(request) {
    //     return this.angularDataService.checkModifyChlineC(request).pipe(map(response => response.body));
    // }

    getSavedCustomElementDataForCh ( request: ChCustomDataGetRequestDTO ) {
        return this.angularDataService.getSavedCustomElementDataForCh( request ).pipe(map(response => response.body));
    }

    saveCustomElementDataForCh ( request: ChCustomDataSaveRequestDTO ) {
        return this.angularDataService.saveCustomElementDataForCh( request ).pipe(map(response => response.body));
    }

    getAllCustomElements ( params: CustomElementGetRequestDTO ) {
        return this.angularDataService.getAllCustomElements( params ).pipe(map(response => response.body));
    }

    updateRecordsToElementsRelation ( params: EnableCustomDataCaptureRequestDTO ) {
        return this.angularDataService.updateRecordsToElementsRelation( params ).pipe(map(response => response.body));
    }

    getLoginIdGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "dataType":  'string',
                "caption":   lang["APPROVAL_GROUP"],
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "dataType":  'string',
                "caption":   lang["LOGIN_ID"],
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "dataType":  'string',
                "caption":   lang["FIRST_NAME"],
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "dataType":  'string',
                "caption":   lang["LAST_NAME"],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang["BUSINESS_UNIT"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'string',
                "caption":   lang["DATE_MODIFIED"],
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang["WHO_MODIFIED"],
            }

        ];
        return columns;
    }

}