import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { CaLinkedDocumentInsertRequestDTO } from "src/sm_client/app/common/dataservice/dto/caLinkedDocumentInsertRequestDTO.model";
import { CorrectiveActionVerifyRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionVerifyRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { GDefectCodeFromProcessCodeAndDefLocRequestDTO } from "src/sm_client/app/common/dataservice/dto/gDefectCodeFromProcessCodeAndDefLocRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { NcCaCoLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCaCoLetterRequestDTO.model";
import { NcCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataGetRequestDTO.model";
import { NcCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataSaveRequestDTO.model";
import { NcLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncLetterRequestDTO.model";
import { NclineDListDTO } from "src/sm_client/app/common/dataservice/dto/nclineDListDTO.model";
import { NcPopup75DetailDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncPopup75DetailDataSaveRequestDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { NcSerialCreateDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateDTO.model";
import { NcSerialCreateListDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateListDTO.model";
import { NCTypeTaskPLanTemplateRequestDTO } from "src/sm_client/app/common/dataservice/dto/nCTypeTaskPLanTemplateRequestDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { ReassignNcRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignNcRequestDTO.model";
import { StandardDispositionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardDispositionListRequestDTO.model";
import { ValidatePartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model";
import { NcTaskPlanUpdateDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanUpdateDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { DefectCodeFindFormRequestDTO } from "src/sm_client/app/common/dataservice/dto/defectCodeFindFormRequestDTO.model";
import { SimpleCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/simpleCodeRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { NclineListDTO } from "src/sm_client/app/common/dataservice/dto/nclineListDTO.model";
import { NcTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";
import { GetProcessCodesRequestDTO } from "src/sm_client/app/common/dataservice/dto/getProcessCodesRequestDTO.model";
import { UpdateTraceableQtyRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateTraceableQtyRequestDTO.model";
import { NcTraceableHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTraceableHistoryRequestDTO.model";
import { NcProcessToNextStatusResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusResponseDTO.model";
import { Observable } from "rxjs";
import { NcTaskPlanListDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanListDTO.model";

@Injectable({
    providedIn: "root"
})
export class NcDiscrepancyService {
    constructor(private angularDataService: AngularDataService) {
    }

    verifyCorrectiveAction(request: CorrectiveActionVerifyRequestDTO) {
        return this.angularDataService.verifyCorrectiveAction(request).pipe(map(result => result.body));
    }

    insertCaLinkedDocument(request: CaLinkedDocumentInsertRequestDTO) {
        return this.angularDataService.insertCaLinkedDocument(request).pipe(map(result => result.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    reassignNc(request: ReassignNcRequestDTO) {
        return this.angularDataService.reassignNc(request).pipe(map(result => result.body));
    }

    getNcSerialMaster(request: NcBaseDTO) {
        return this.angularDataService.getNcSerialMaster(request).pipe(map(result => result.body));
    }

    getAllocatedBasedOnLetter(request: NcSerialCreateDTO) {
        return this.angularDataService.getAllocatedBasedOnLetter(request).pipe(map(result => result.body));
    }

    saveNcDiscrepancy(request: NclineListDTO) {
        return this.angularDataService.saveNcDiscrepancy(request).pipe(map(result => result.body));
    }

    getDefectCodesBasedOnProcCodeForNc(request: GDefectCodeFromProcessCodeAndDefLocRequestDTO) {
        return this.angularDataService.getDefectCodesBasedOnProcCodeForNc(request).pipe(map(result => result.body));
    }

    getDefectCodeBasedOnDefLocationForNc(request: GDefectCodeFromProcessCodeAndDefLocRequestDTO) {
        return this.angularDataService.getDefectCodeBasedOnDefLocationForNc(request).pipe(map(result => result.body));
    }

    saveNcSerialCreatePerLetterPerTraceability(request: NcSerialCreateListDTO) {
        return this.angularDataService.saveNcSerialCreatePerLetterPerTraceability(request).pipe(map(result => result.body));
    }

    deleteNcSerialCreate(request: NcSerialCreateListDTO) {
        return this.angularDataService.deleteNcSerialCreate(request).pipe(map(result => result.body));
    }

    validatePartNum(request: ValidatePartNumberRequestDTO) {
        return this.angularDataService.validatePartNum(request).pipe(map(result => result.body));
    }

    validateSerialAllotment(request: NcBaseDTO) {
        return this.angularDataService.validateSerialAllotment(request).pipe(map(result => result.body));
    }

    processToNextNcStatus(request: NcProcessToNextStatusRequestDTO): Observable<NcProcessToNextStatusResponseDTO> {
        return this.angularDataService.processToNextNcStatus(request).pipe(map(result => result.body));
    }

    getNcRecord(request: NonconformanceGetRequestDTO) {
        return this.angularDataService.getNcRecord(request).pipe(map(result => result.body));
    }

    getApprovalData(request: ApprovalGroupRequestDTO) {
        return this.angularDataService.getApprovalData(request).pipe(map(result => result.body));
    }

    getNextStatusAssignTo(request: NcProcessToNextStatusRequestDTO) {
        return this.angularDataService.getNextStatusAssignTo(request).pipe(map(result => result.body));
    }

    checkModifyNcline(request: NcLetterRequestDTO) {
        return this.angularDataService.checkModifyNcline(request).pipe(map(result => result.body));
    }

    getNcCaCoLetter(request: NcCaCoLetterRequestDTO) {
        return this.angularDataService.getNcCaCoLetter(request).pipe(map(result => result.body));
    }

    getTaskPlanTemplate(request: NcBaseDTO) {
        return this.angularDataService.getNcTaskPlanTemplate(request).pipe(map(result => result.body));
    }

    getNcTypeTaskPlanTemplates(request: NCTypeTaskPLanTemplateRequestDTO) {
        return this.angularDataService.getNcTypeTaskPlanTemplates(request).pipe(map(result => result.body));
    }

    getSavedCustomElementDataForNc(request: NcCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForNc(request).pipe(map(result => result.body));
    }

    saveCustomElementDataForNc(request: NcCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForNc(request).pipe(map(result => result.body));
    }

    getAllCustomElements(request: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(request).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(request: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(request).pipe(map(result => result.body));
    }

    getNcPopup75Data(request: NcBaseDTO) {
        return this.angularDataService.getNcPopup75Data(request).pipe(map(result => result.body));
    }

    saveUpdateNcPopup75DetailData(request: NcPopup75DetailDataSaveRequestDTO) {
        return this.angularDataService.saveUpdateNcPopup75DetailData(request).pipe(map(result => result.body));
    }

    getStandardDispositionList(request: StandardDispositionListRequestDTO) {
        return this.angularDataService.getStandardDispositionList(request);
    }

    getInactiveDefectCode(request: DefectCodeFindFormRequestDTO) {
        return this.angularDataService.getInactiveDefectCode(request).pipe(map(result => result.body));
    }

    getDefectCodeBasedOnFactoryForNc(request: GDefectCodeFromProcessCodeAndDefLocRequestDTO) {
        return this.angularDataService.getDefectCodeBasedOnFactoryForNc(request).pipe(map(result => result.body));
    }

    getDefectCodeBasedOnType(request: SimpleCodeRequestDTO) {
        return this.angularDataService.getDefectCodeBasedOnType(request).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    nonconformanceGetNcType(request: NcTypeRequestDTO) {
        return this.angularDataService.nonconformanceGetNcType(request).pipe(map(result => result.body));
    }

    updateNcTraceQty(request: UpdateTraceableQtyRequestDTO) {
        return this.angularDataService.updateNcTraceQty(request).pipe(map(result => result.body));
    }

    getNcTraceableHistory(request: NcTraceableHistoryRequestDTO) {
        return this.angularDataService.getNcTraceableHistory(request).pipe(map(result => result.body));
    }

    getStandardDispData(useNcFactoryRelationship: boolean, factoryCode: string) {
        return this.angularDataService.getStandardDispData(useNcFactoryRelationship, factoryCode).pipe(map(result => result.body));
    }

    saveNcTaskPlans(request: NcTaskPlanUpdateDTO): Observable<NcTaskPlanListDTO> {
        return this.angularDataService.saveNcTaskPlans(request).pipe(map(result => result.body));
    }

    getSerialAssignGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang["QUANTITY"],
                "dataType":  "number"
            },
            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                "caption":      lang["SERIAL_NUMBER"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "caption":      lang["LOT_CODE"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "caption":      lang["HEAT_CODE"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "caption":      lang["DATE_CODE"],
                "allowEditing": false
            }
        ];
        return columns;
    }

    getTraceGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang["QUANTITY"],
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang["HEAT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang["DATE_CODE"],
                "width":     110
            }

        ];
        return columns;
    }

    getAssignGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang["QUANTITY"],
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang["HEAT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang["DATE_CODE"],
                "width":     110
            }
        ];
        return columns;
    }

    getStandardDispoGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "caption":   lang["STANDARD_TEXT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'standardDispMtsn',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'attachmentGrp',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'standardDispMtsn',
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

    getLlBomGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'llPartNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'llPnRev',
                "caption":   lang["DESIGN_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'llRefDesignator',
                "caption":   lang["REFERENCE_NUMBER"]
            }
        ];
        return columns;
    }
    getTaskPlanGridTemplateUpperColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateName',
                "caption":   lang["TASK_PLAN_TEMPLATES_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateDesc',
                "caption":   lang["TASK_PLAN_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang["TASK_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang["TASK_SEQUENCE"]
            },
            {
                "alignment": 'center',
                "dataField": 'taskSquence',
                "caption":   lang["TASK_SEQUENCE"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

    findProcessCodeList(params: GetProcessCodesRequestDTO) {
        return this.angularDataService.findProcessCodeList(params);
    }
}
