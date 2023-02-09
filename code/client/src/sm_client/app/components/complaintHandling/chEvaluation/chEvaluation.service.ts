import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { CaLinkedDocumentDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/caLinkedDocumentDeleteRequestDTO.model";
import { CaLinkedDocumentInsertRequestDTO } from "src/sm_client/app/common/dataservice/dto/caLinkedDocumentInsertRequestDTO.model";
import { CaLinkedDocumentUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/caLinkedDocumentUpdateRequestDTO.model";
import { ChCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataGetRequestDTO.model";
import { ChCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataSaveRequestDTO.model";
import { ChEvaluationListDTO } from "src/sm_client/app/common/dataservice/dto/chEvaluationListDTO.model";
import { ChLetterListRequestDTO } from "src/sm_client/app/common/dataservice/dto/chLetterListRequestDTO.model";
import { ChProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/chProcessToNextStatusRequestDTO.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { ChSerialProductDTO } from "src/sm_client/app/common/dataservice/dto/chSerialProductDTO.model";
import { ChSerialProductListDTO } from "src/sm_client/app/common/dataservice/dto/chSerialProductListDTO.model";
import { CorrectiveActionRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionRequestDTO.model";
import { CorrectiveActionVerifyRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionVerifyRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { GetItemMasterQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { ReassignChRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignChRequestDTO.model";
import { ValidatePartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class ChEvaluationService {
    constructor(private angularDataService: AngularDataService){

    }

    verifyCorrectiveAction(params: CorrectiveActionVerifyRequestDTO) {
        return this.angularDataService.verifyCorrectiveAction(params).pipe(map(response => response.body));
    }

    insertCaLinkedDocument(params: CaLinkedDocumentInsertRequestDTO) {
        return this.angularDataService.insertCaLinkedDocument(params).pipe(map(response => response.body));
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

    getChLetterList(params: ChLetterListRequestDTO) {
        return this.angularDataService.getChLetterList(params).pipe(map(response => response.body));
    }

    getNextStatusAssignTo(params: ChProcessToNextStatusRequestDTO) {
        return this.angularDataService.getNextStatusAssignToCh(params).pipe(map(response => response.body));
    }

    getApprovalData(params: ApprovalGroupRequestDTO) {
        return this.angularDataService.getApprovalData(params).pipe(map(response => response.body));
    }

    // loadComplaintCodeBasedOnChTypeForCh(params){
    //     return this.angularDataService.loadComplaintCodeBasedOnChTypeForCh(params).pipe(map(response => response.body));
    // }

    // loadProductGroupBasedOnChTypeForCh(params){
    //     return this.angularDataService.loadProductGroupBasedOnChTypeForCh(params).pipe(map(response => response.body));
    // }

    // loadProductSubGroupBasedOnChTypeForCh(params){
    //     return this.angularDataService.loadProductSubGroupBasedOnChTypeForCh(params).pipe(map(response => response.body));
    // }

    reassignCh(params: ReassignChRequestDTO) {
        return this.angularDataService.reassignCh(params).pipe(map(response => response.body));
    }

    // getChSerialMaster(params) {
    //     return this.angularDataService.getChSerialMaster(params).pipe(map(response => response.body));
    // }

    getAllocatedBasedOnLetterForProduct(params: ChSerialProductDTO) {
        return this.angularDataService.getAllocatedBasedOnLetterForProduct(params).pipe(map(response => response.body));
    }

    getAllocatedBasedOnLetterForEvaluation(params: ChSerialProductDTO) {
        return this.angularDataService.getAllocatedBasedOnLetterForEvaluation(params).pipe(map(response => response.body));
    }

    saveChSerialProductPerLetterPerTracebility(params: ChSerialProductListDTO) {
        return this.angularDataService.saveChSerialProductPerLetterPerTracebility(params).pipe(map(response => response.body));
    }

    deleteChSerialProduct(params: ChSerialProductListDTO) {
        return this.angularDataService.deleteChSerialProduct(params).pipe(map(response => response.body));
    }

    saveChEvaluation(params: ChEvaluationListDTO) {
        return this.angularDataService.saveChEvaluation(params).pipe(map(response => response.body));
    }

    // getDefectCodesBasedOnProcCodeForCh(params) {
    //     return this.angularDataService.getDefectCodesBasedOnProcCodeForCh(params).pipe(map(response => response.body));
    // }

    validatePartNum(params: ValidatePartNumberRequestDTO) {
        return this.angularDataService.validatePartNum(params).pipe(map(response => response.body));
    }

    validateSerialAllotment(params: NcBaseDTO) {
        return this.angularDataService.validateSerialAllotment(params).pipe(map(response => response.body));
    }

    processToNextChStatus(params: ChProcessToNextStatusRequestDTO) {
        return this.angularDataService.processToNextChStatus(params).pipe(map(response => response.body));
    }

    getChRecord(params: ChRecordGetRequestDTO) {
        return this.angularDataService.getChRecord(params).pipe(map(response => response.body));
    }

    // checkModifyChline(params) {
    //     return this.angularDataService.checkModifyChline(params).pipe(map(response => response.body));
    // }

    getItemMasterList ( params: GetItemMasterQueryRequestDTO ) {
        return this.angularDataService.getItemMasterList( params ).pipe(map(response => response.body));
    }

    getWorkOrder ( params: WorkOrderRequestDTO ) {
        return this.angularDataService.getWorkOrder( params ).pipe(map(response => response.body));
    }

    getSavedCustomElementDataForCh ( params: ChCustomDataGetRequestDTO ) {
        return this.angularDataService.getSavedCustomElementDataForCh( params ).pipe(map(response => response.body));
    }

    saveCustomElementDataForCh ( params: ChCustomDataSaveRequestDTO ) {
        return this.angularDataService.saveCustomElementDataForCh( params ).pipe(map(response => response.body));
    }

    getAllCustomElements ( params: CustomElementGetRequestDTO ) {
        return this.angularDataService.getAllCustomElements( params ).pipe(map(response => response.body));
    }

    updateRecordsToElementsRelation ( params: EnableCustomDataCaptureRequestDTO ) {
        return this.angularDataService.updateRecordsToElementsRelation( params ).pipe(map(response => response.body));
    }

    getCorrectRecord(params: CorrectiveActionRequestDTO, hideLoadPanel?: boolean) {
        return this.angularDataService.getCorrectRecord(params, hideLoadPanel).pipe(map(response => response.body));
    }

    updateSaveCaLinkedDocument(params: CaLinkedDocumentUpdateRequestDTO) {
        return this.angularDataService.updateSaveCaLinkedDocument(params).pipe(map(response => response.body));
    }

    deleteCaLinkedDocument(params: CaLinkedDocumentDeleteRequestDTO) {
        return this.angularDataService.deleteCaLinkedDocument(params).pipe(map(response => response.body));
    }

    getSerialAssignGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'sn',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "dataType":  'number',
                "caption":   lang["NCSN"],
                "cellTemplate":     "serialAssignNcSnViewTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "dataType":  'string',
                "caption":   lang["NC_STATUS"],
            }
        ];
        return columns;
    }

    getTraceGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'sn',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"],
                "width":     110
            }
        ];
        return columns;
    }

    getLetterListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'chLetter',
                "dataType":  'string',
                "caption":   lang["LETTER"],
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang["QUANTITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'complaintCode',
                "dataType":  'string',
                "caption":   lang["COMPLAINT_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'complaintCodeDescription',
                "dataType":  'string',
                "caption":   lang["DESCRIPTION"],
            }
        ];
        return columns;
    }

    getAssignGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'sn',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"],
                "width":     110
            }
        ];
        return columns;
    }

    getStandardDispoGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "dataType":  'string',
                "caption":   lang["STANDARD_TEXT_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "dataType":  'string',
                "caption":   lang["STANDARD_TEXT_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang["BUSINESS_UNIT"],
            },
            {
                "alignment": 'center',
                "dataField": 'standardDispMtsn',
                "dataType":  'number',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'attachmentGrp',
                "dataType":  'number',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'standardDispMtsn',
                "dataType":  'number',
                "visible":   false
            }

        ];
        return columns;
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
    // getStandardText(params){
    //     return this.angularDataService.getStandardText(params).pipe(map(response => response.body));
    // }

    // getStandardTextGridColumns(lang: Map<string, string>): TipGridColumn[] {
    //     let columns: TipGridColumn[] = [
    //         {
    //             alignment: 'center',
    //             dataField: 'messagenum',
    //             caption: lang["STANDARD_TEXT_CODE"],
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'businessUnit',
    //             caption: lang["BUSINESS_UNIT"],
    //         }
    //     ];
    //     return columns;
    // }
}