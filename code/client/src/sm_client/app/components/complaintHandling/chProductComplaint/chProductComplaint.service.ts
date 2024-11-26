import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { CaLinkedDocumentInsertRequestDTO } from "src/sm_client/app/common/dataservice/dto/caLinkedDocumentInsertRequestDTO.model";
import { ChBaseDTO } from "src/sm_client/app/common/dataservice/dto/chBaseDTO.model";
import { ChCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataGetRequestDTO.model";
import { ChCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataSaveRequestDTO.model";
import { ChLetterListRequestDTO } from "src/sm_client/app/common/dataservice/dto/chLetterListRequestDTO.model";
import { ChProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/chProcessToNextStatusRequestDTO.model";
import { ChProductComplaintListDTO } from "src/sm_client/app/common/dataservice/dto/chProductComplaintListDTO.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { ChSerialProductDTO } from "src/sm_client/app/common/dataservice/dto/chSerialProductDTO.model";
import { ChSerialProductListDTO } from "src/sm_client/app/common/dataservice/dto/chSerialProductListDTO.model";
import { CorrectiveActionVerifyRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionVerifyRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ReassignChRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignChRequestDTO.model";
import { ValidatePartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { Get5WhyPopupRequestDTO } from "src/sm_client/app/common/dataservice/dto/get5WhyPopupRequestDTO.model";
import { ChClsLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/chClsLetterRequestDTO.model";
import { ChClsLetterResponseDTO } from "src/sm_client/app/common/dataservice/dto/chClsLetterResponseDTO.model";
import { Observable } from "rxjs";
import { ChClosureDTO } from "src/sm_client/app/common/dataservice/dto/chClosureDTO.model";
import { ChClosureListDTO } from "src/sm_client/app/common/dataservice/dto/chClosureListDTO.model";

@Injectable({
    providedIn: 'root'
})
export class ChProductComplaintService {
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

    saveChSerialProductPerLetterPerTracebility(params: ChSerialProductListDTO) {
        return this.angularDataService.saveChSerialProductPerLetterPerTracebility(params).pipe(map(response => response.body));
    }

    deleteChSerialProduct(params: ChSerialProductListDTO) {
        return this.angularDataService.deleteChSerialProduct(params).pipe(map(response => response.body));
    }

    saveChProductComplaint(params: ChProductComplaintListDTO) {
        return this.angularDataService.saveChProductComplaint(params).pipe(map(response => response.body));
    }

    // getDefectCodesBasedOnProcCodeForCh(params) {
    //     return this.angularDataService.getDefectCodesBasedOnProcCodeForCh(params).pipe(map(response => response.body));
    // }

    validatePartNum(params: ValidatePartNumberRequestDTO) {
        return this.angularDataService.validatePartNum(params).pipe(map(response => response.body));
    }

    validateSerialAllotment(params: ChBaseDTO) {
        return this.angularDataService.validateSerialAllotmentForCh(params).pipe(map(response => response.body));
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

    getItemMaster ( params: ItemMasterRequestDTO ) {
        return this.angularDataService.getItemMaster( params ).pipe(map(response => response.body) );
    }

    getWorkOrder ( params: WorkOrderRequestDTO ) {
        return this.angularDataService.getWorkOrder( params ).pipe(map(response => response.body) );
    }

    getSavedCustomElementDataForCh ( params: ChCustomDataGetRequestDTO ) {
        return this.angularDataService.getSavedCustomElementDataForCh( params ).pipe(map(response => response.body) );
    }

    saveCustomElementDataForCh ( params: ChCustomDataSaveRequestDTO ) {
        return this.angularDataService.saveCustomElementDataForCh( params ).pipe(map(response => response.body) );
    }

    getAllCustomElements ( params: CustomElementGetRequestDTO ) {
        return this.angularDataService.getAllCustomElements( params ).pipe(map(response => response.body) );
    }

    updateRecordsToElementsRelation ( params: EnableCustomDataCaptureRequestDTO ) {
        return this.angularDataService.updateRecordsToElementsRelation( params ).pipe(map(response => response.body) );
    }

    getStandardDispData(useChFactoryRelationship: boolean, factoryCode: string) {
        return this.angularDataService.getStandardDispData(useChFactoryRelationship, factoryCode).pipe(map(response => response.body));
    }

    getChClsLetter(params: ChClsLetterRequestDTO): Observable<ChClsLetterResponseDTO> {
        return this.angularDataService.getChClsLetter(params).pipe(map(result => result.body));
    }

    saveChClsLetter(request: ChClosureDTO): Observable<ChClosureListDTO> {
        return this.angularDataService.saveChClsLetter(request).pipe(map(result => result.body));
    }

    getSerialAssignGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'sn',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"],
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

    // getStandardTextGridColumns(lang) {
    //     let columns = [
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