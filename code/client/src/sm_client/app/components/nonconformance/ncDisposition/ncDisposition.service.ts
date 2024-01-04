import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import $log from 'hlog';
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NclineDListDTO } from "src/sm_client/app/common/dataservice/dto/nclineDListDTO.model";
import { ReassignNcRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignNcRequestDTO.model";
import { NcSerialCreateDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateDTO.model";
import { UpdateTraceSplitRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateTraceSplitRequestDTO.model";
import { NcSerialDispListDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialDispListDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { NCTypeTaskPLanTemplateRequestDTO } from "src/sm_client/app/common/dataservice/dto/nCTypeTaskPLanTemplateRequestDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { SaveMultipleReceiverForNcRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveMultipleReceiverForNcRequestDTO.model";
import { NcClsLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncClsLetterRequestDTO.model";
import { StandardDispositionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardDispositionListRequestDTO.model";
import { CaStdLinesRequestDTO } from "src/sm_client/app/common/dataservice/dto/caStdLinesRequestDTO.model";
import { NcCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataGetRequestDTO.model";
import { NcCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataSaveRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { SimpleCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/simpleCodeRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { NcDispositionManagerSaveRequestDto } from "src/sm_client/app/common/dataservice/dto/ncDispositionManagerSaveRequestDTO.model";
import { DispositionManagerRequestDTO } from "src/sm_client/app/common/dataservice/dto/dispositionManagerRequestDTO.model";
import { NonconformanceDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model";
import { NcTaskPlanUpdateDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanUpdateDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { NcTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";
import { TcBOMDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMDrilldownRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { NcLetterAndLineRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncLetterAndLineRequestDTO.model";
import { ValidatePartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model";
import { NcTraceableHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTraceableHistoryRequestDTO.model";
import { Observable } from "rxjs";
import { NcTaskPlanListDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanListDTO.model";

@Injectable({
    providedIn: "root"
})
export class NcDispositionService {
    constructor(private angularDataService: AngularDataService) {
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    saveNcDisposition(request: NclineDListDTO) {
        return this.angularDataService.saveNcDisposition(request).pipe(map(result => result.body));
    }

    reassignNc(request: ReassignNcRequestDTO) {
        return this.angularDataService.reassignNc(request).pipe(map(result => result.body));
    }

    getAllocatedBasedOnLetter(request: NcSerialCreateDTO) {
        return this.angularDataService.getAllocatedBasedOnLetterForDisp(request).pipe(map(result => result.body));
    }

    performSplitTraceability(request: UpdateTraceSplitRequestDTO) {
        return this.angularDataService.performSplitTraceability(request).pipe(map(result => result.body));
    }

    saveNcSerialDispPerLetterPerTracebility(request: NcSerialDispListDTO) {
        return this.angularDataService.saveNcSerialDispPerLetterPerTracebility(request).pipe(map(result => result.body));
    }

    deleteNcSerialDisp(request: NcSerialDispListDTO) {
        return this.angularDataService.deleteNcSerialDisp(request).pipe(map(result => result.body));
    }

    getTaskPlanTemplate(request: NcBaseDTO) {
        return this.angularDataService.getNcTaskPlanTemplate(request).pipe(map(result => result.body));
    }
    getNcTypeTaskPlanTemplates(request: NCTypeTaskPLanTemplateRequestDTO) {
        return this.angularDataService.getNcTypeTaskPlanTemplates(request).pipe(map(result => result.body));
    }

    processToNextNcStatus(request: NcProcessToNextStatusRequestDTO) {
        return this.angularDataService.processToNextNcStatus(request).pipe(map(result => result.body));
    }

    getNcValidateDispositionCodes(request: NonconformanceGetRequestDTO) {
        return this.angularDataService.getNcValidateDispositionCodes(request).pipe(map(result => result.body));
    }

    getApprovalData(request: ApprovalGroupRequestDTO) {
        return this.angularDataService.getApprovalData(request).pipe(map(result => result.body));
    }

    getNextStatusAssignTo(request: NcProcessToNextStatusRequestDTO) {
        return this.angularDataService.getNextStatusAssignTo(request).pipe(map(result => result.body));
    }

    getNcMutipleReceivers(params: SaveMultipleReceiverForNcRequestDTO) {
        return this.angularDataService.getNcMutipleReceivers(params).pipe(map(result => result.body));
    }

    checkModifyNclineD(request: NcLetterAndLineRequestDTO) {
        return this.angularDataService.checkModifyNclineD(request).pipe(map(result => result.body));
    }

    getNcClsLetter(request: NcClsLetterRequestDTO) {
        return this.angularDataService.getNcClsLetter(request).pipe(map(result => result.body));
    }

    getStandardDispositionList(params: StandardDispositionListRequestDTO) {
        return this.angularDataService.getStandardDispositionList(params);
    }

    getAssociatedWorkOrders(params: NcBaseDTO) {
        return this.angularDataService.getAssociatedWorkOrders(params).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(map(result => result.body));
    }

    getConfirmationChildNcSaving(params: NclineDListDTO) {
        return this.angularDataService.getConfirmationChildNcSaving(params).pipe(map(result => result.body));
    }

    validatePartNum(params: ValidatePartNumberRequestDTO) {
        return this.angularDataService.validatePartNum(params).pipe(map(result => result.body));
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
            },
            {
                "alignment": 'center',
                "dataField": 'ncTransactSn',
                "caption":   '',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   '',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   '',
                "visible":   false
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

    getStandardText(request: CaStdLinesRequestDTO) {
        return this.angularDataService.getStandardText(request).pipe(map(result => result.body));
    }

    getSavedCustomElementDataForNc(request: NcCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForNc(request).pipe(map(result => result.body));
    }

    saveCustomElementDataForNc(request: NcCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForNc(request).pipe(map(result => result.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(map(result => result.body));
    }

    nonconformanceGetNcType(params: NcTypeRequestDTO) {
        return this.angularDataService.nonconformanceGetNcType(params).pipe(map(result => result.body));
    }

    getTraceableBOMDrilldown(params: TcBOMDrilldownRequestDTO) {
        return this.angularDataService.getTraceableBOMDrilldown(params).pipe(map(result => result.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(result => result.body));
    }

    // BEGIN FROM DISPOSITION MANAGER
    getDefectCodes(data: SimpleCodeRequestDTO) {
        return this.angularDataService.nonconformanceDefectCodes(data).pipe(map(result => result.body));
    }

    getDispositionCodes(data: SimpleCodeRequestDTO) {
        return this.angularDataService.nonconformanceDispositionCodes(data).pipe(map(result => result.body));
    }

    getDispositionManagerData(data: NonconformanceGetRequestDTO) {
        return this.angularDataService.getDispositionManagerData(data).pipe(map(result => result.body));
    }

    getMemoAudit(data: MemoRequestDTO) {
        return this.angularDataService.getMemoAudit(data).pipe(map(result => result.body));
    }

    getDispositionManagerAuditData(data: NonconformanceGetRequestDTO) {
        return this.angularDataService.getDispositionManagerAuditData(data).pipe(map(result => result.body));
    }

    getNcTraceableHistory(data: NcTraceableHistoryRequestDTO) {
        return this.angularDataService.getNcTraceableHistory(data).pipe(map(result => result.body));
    }

    getStandardDispData(useNcFactoryRelationship: boolean, factoryCode: string) {
        return this.angularDataService.getStandardDispData(useNcFactoryRelationship, factoryCode).pipe(map(result => result.body));
    }

    insertDispositionManagerData(data: NcDispositionManagerSaveRequestDto) {
        $log.info('insertDispositionManagerData: data', data);
        return this.angularDataService.insertDispositionManagerData(data).pipe(map(result => result.body));
    }

    saveDispositionManager(data: DispositionManagerRequestDTO, cleanup: boolean = false) {
        $log.info('saveDispositionManagerData: data', data);
        return this.angularDataService.saveDispositionManagerData(data, cleanup).pipe(map(result => result.body));
    }

    saveExistingNonConformance(data: NonconformanceDTO, cleanup: boolean = false) {
        if (cleanup) {
            return this.angularDataService.nonconformanceUpdate(data, cleanup).pipe(map(result => result.body));
        } else {
            return this.angularDataService.nonconformanceUpdate(data, cleanup).pipe(map(result => result.body));
        }
    }

    insertDisposition(data: NcDispositionManagerSaveRequestDto) {
        $log.info('insertDisposition: data', data);
        return this.angularDataService.insertDisposition(data).pipe(map(result => result.body));
    }

    updateDispositionLine(data: NcDispositionManagerSaveRequestDto) {
        $log.info('updateDispositionLine: data', data);
        return this.angularDataService.updateDispositionLine(data).pipe(map(result => result.body))
    }

    getNcDispositionManagerColumns (lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["LETTER_LINE"],
                "dataField":    'ncLine'
            }, {
                "alignment":    'center',
                "dataField":    'actionCompleteBool',
                "caption":      lang["ACTION_COMPLETE"],
                "allowEditing": true,
                "dataType":     'boolean'
            }, {
                "alignment":    'center',
                "dataField":    'inspectionCompleteBool',
                "caption":      lang["INSPECTION_COMPLETE"],
                "allowEditing": true,
                "dataType":     'boolean'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["COMPLETED_BY"],
                "dataField":    'actionCompletedBy'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "dataType":     'datetime',
                "format":       'MM/dd/yyyy hh:mm:ss a',
                "caption":      lang["DATE_COMPLETED"],
                "dataField":    'dateActionCompleted'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["INSPECTED_BY"],
                "dataField":    'inspectedBy'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "dataType":     'datetime',
                "format":       'MM/dd/yyyy hh:mm:ss a',
                "caption":      lang["DATE_INSPECTED"],
                "dataField":    'dateInspected'
            }
        ];
    }

    getNcDispositionManagerAuditColumns (lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["REVISION"],
                "dataField":    'revision'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["DISPOSITION_CODE"],
                "dataField":    'disposition'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["LETTER_LINE"],
                "dataField":    'ncLine'
            }, {
                "alignment":    'center',
                "dataField":    'actionCompleteBool',
                "caption":      lang["ACTION_COMPLETE"],
                "allowEditing": false,
                "dataType":     'boolean'
            }, {
                "alignment":    'center',
                "dataField":    'inspectionCompleteBool',
                "caption":      lang["INSPECTION_COMPLETE"],
                "allowEditing": false,
                "dataType":     'boolean'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["COMPLETED_BY"],
                "dataField":    'actionCompletedBy'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "dataType":  'datetime',
                "format":    'MM/dd/yyyy hh:mm:ss a',
                "caption":      lang["DATE_COMPLETED"],
                "dataField":    'dateActionCompleted'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["INSPECTED_BY"],
                "dataField":    'inspectedBy'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "dataType":  'datetime',
                "format":    'MM/dd/yyyy hh:mm:ss a',
                "caption":      lang["DATE_INSPECTED"],
                "dataField":    'dateInspected'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang["WHO_MODIFIED"],
                "dataField":    'whoModified'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "dataType":  'datetime',
                "format":    'MM/dd/yyyy hh:mm:ss a',
                "caption":      lang["DATE_MODIFIED"],
                "dataField":    'dateModified'
            }
        ];
    }

    // END FROM DISPOSITION MANAGER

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

    saveNcTaskPlans(request: NcTaskPlanUpdateDTO, hideLoadPanel: boolean = false): Observable<NcTaskPlanListDTO> {
        return this.angularDataService.saveNcTaskPlans(request, hideLoadPanel).pipe(map(result => result.body));
    }
}
