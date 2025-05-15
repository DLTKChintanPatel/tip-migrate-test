import { Injectable } from "@angular/core";
import { map, catchError, finalize, tap } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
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
import { NcCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataGetRequestDTO.model";
import { NcCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataSaveRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { SimpleCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/simpleCodeRequestDTO.model";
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
import { Observable, Subscription, from, EMPTY, throwError } from "rxjs";
import { NcTaskPlanListDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanListDTO.model";
import { ObservableFactoryService } from "src/sm_client/app/sharedTools/observableFactory.service";

@Injectable({
    providedIn: "root"
})
export class NcDispositionService {
    private subscriptions: Subscription[] = [];
    
    constructor(
        private angularDataService: AngularDataService,
        private observableFactory: ObservableFactoryService
    ) {}

    getMemoText(request: MemoRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getMemo(request).pipe(map(result => result.body)),
            'getMemoText',
            this.subscriptions
        );
    }

    saveNcDisposition(request: NclineDListDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.saveNcDisposition(request).pipe(map(result => result.body)),
            'saveNcDisposition',
            this.subscriptions
        );
    }

    reassignNc(request: ReassignNcRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.reassignNc(request).pipe(map(result => result.body)),
            'reassignNc',
            this.subscriptions
        );
    }

    getAllocatedBasedOnLetter(request: NcSerialCreateDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getAllocatedBasedOnLetterForDisp(request).pipe(map(result => result.body)),
            'getAllocatedBasedOnLetter',
            this.subscriptions
        );
    }

    performSplitTraceability(request: UpdateTraceSplitRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.performSplitTraceability(request).pipe(map(result => result.body)),
            'performSplitTraceability',
            this.subscriptions
        );
    }

    saveNcSerialDispPerLetterPerTracebility(request: NcSerialDispListDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.saveNcSerialDispPerLetterPerTracebility(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in saveNcSerialDispPerLetterPerTracebility:', error);
                    return throwError(error);
                })
            ),
            'saveNcSerialDispPerLetterPerTracebility',
            this.subscriptions
        );
    }

    deleteNcSerialDisp(request: NcSerialDispListDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.deleteNcSerialDisp(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in deleteNcSerialDisp:', error);
                    return throwError(error);
                })
            ),
            'deleteNcSerialDisp',
            this.subscriptions
        );
    }

    getTaskPlanTemplate(request: NcBaseDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getNcTaskPlanTemplate(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getTaskPlanTemplate:', error);
                    return throwError(error);
                })
            ),
            'getTaskPlanTemplate',
            this.subscriptions
        );
    }
    getNcTypeTaskPlanTemplates(request: NCTypeTaskPLanTemplateRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getNcTypeTaskPlanTemplates(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getNcTypeTaskPlanTemplates:', error);
                    return throwError(error);
                })
            ),
            'getNcTypeTaskPlanTemplates',
            this.subscriptions
        );
    }

    processToNextNcStatus(request: NcProcessToNextStatusRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.processToNextNcStatus(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in processToNextNcStatus:', error);
                    return throwError(error);
                })
            ),
            'processToNextNcStatus',
            this.subscriptions
        );
    }

    getNcValidateDispositionCodes(request: NonconformanceGetRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getNcValidateDispositionCodes(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getNcValidateDispositionCodes:', error);
                    return throwError(error);
                })
            ),
            'getNcValidateDispositionCodes',
            this.subscriptions
        );
    }

    getApprovalData(request: ApprovalGroupRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getApprovalData(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getApprovalData:', error);
                    return throwError(error);
                })
            ),
            'getApprovalData',
            this.subscriptions
        );
    }

    getNextStatusAssignTo(request: NcProcessToNextStatusRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getNextStatusAssignTo(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getNextStatusAssignTo:', error);
                    return throwError(error);
                })
            ),
            'getNextStatusAssignTo',
            this.subscriptions
        );
    }

    getNcMutipleReceivers(params: SaveMultipleReceiverForNcRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getNcMutipleReceivers(params).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getNcMutipleReceivers:', error);
                    return throwError(error);
                })
            ),
            'getNcMutipleReceivers',
            this.subscriptions
        );
    }

    checkModifyNclineD(request: NcLetterAndLineRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.checkModifyNclineD(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in checkModifyNclineD:', error);
                    return throwError(error);
                })
            ),
            'checkModifyNclineD',
            this.subscriptions
        );
    }

    getNcClsLetter(request: NcClsLetterRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getNcClsLetter(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getNcClsLetter:', error);
                    return throwError(error);
                })
            ),
            'getNcClsLetter',
            this.subscriptions
        );
    }

    getStandardDispositionList(params: StandardDispositionListRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getStandardDispositionList(params).pipe(
                catchError(error => {
                    console.error('Error in getStandardDispositionList:', error);
                    return throwError(error);
                })
            ),
            'getStandardDispositionList',
            this.subscriptions
        );
    }

    getAssociatedWorkOrders(params: NcBaseDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getAssociatedWorkOrders(params).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getAssociatedWorkOrders:', error);
                    return throwError(error);
                })
            ),
            'getAssociatedWorkOrders',
            this.subscriptions
        );
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getSupplierDefaultContacts(params).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getSupplierDefaultContacts:', error);
                    return throwError(error);
                })
            ),
            'getSupplierDefaultContacts',
            this.subscriptions
        );
    }

    getConfirmationChildNcSaving(params: NclineDListDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getConfirmationChildNcSaving(params).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getConfirmationChildNcSaving:', error);
                    return throwError(error);
                })
            ),
            'getConfirmationChildNcSaving',
            this.subscriptions
        );
    }

    validatePartNum(params: ValidatePartNumberRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.validatePartNum(params).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in validatePartNum:', error);
                    return throwError(error);
                })
            ),
            'validatePartNum',
            this.subscriptions
        );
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

    getSavedCustomElementDataForNc(request: NcCustomDataGetRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getSavedCustomElementDataForNc(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getSavedCustomElementDataForNc:', error);
                    return throwError(error);
                })
            ),
            'getSavedCustomElementDataForNc',
            this.subscriptions
        );
    }

    saveCustomElementDataForNc(request: NcCustomDataSaveRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.saveCustomElementDataForNc(request).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in saveCustomElementDataForNc:', error);
                    return throwError(error);
                })
            ),
            'saveCustomElementDataForNc',
            this.subscriptions
        );
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getAllCustomElements(params).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getAllCustomElements:', error);
                    return throwError(error);
                })
            ),
            'getAllCustomElements',
            this.subscriptions
        );
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.updateRecordsToElementsRelation(params).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in updateRecordsToElementsRelation:', error);
                    return throwError(error);
                })
            ),
            'updateRecordsToElementsRelation',
            this.subscriptions
        );
    }

    nonconformanceGetNcType(params: NcTypeRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.nonconformanceGetNcType(params).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in nonconformanceGetNcType:', error);
                    return throwError(error);
                })
            ),
            'nonconformanceGetNcType',
            this.subscriptions
        );
    }

    getTraceableBOMDrilldown(params: TcBOMDrilldownRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getTraceableBOMDrilldown(params).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getTraceableBOMDrilldown:', error);
                    return throwError(error);
                })
            ),
            'getTraceableBOMDrilldown',
            this.subscriptions
        );
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getItemMaster(params).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getItemMaster:', error);
                    return throwError(error);
                })
            ),
            'getItemMaster',
            this.subscriptions
        );
    }

    // BEGIN FROM DISPOSITION MANAGER
    getDefectCodes(data: SimpleCodeRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.nonconformanceDefectCodes(data).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getDefectCodes:', error);
                    return throwError(error);
                })
            ),
            'getDefectCodes',
            this.subscriptions
        );
    }

    getDispositionCodes(data: SimpleCodeRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.nonconformanceDispositionCodes(data).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getDispositionCodes:', error);
                    return throwError(error);
                })
            ),
            'getDispositionCodes',
            this.subscriptions
        );
    }

    getDispositionManagerData(data: NonconformanceGetRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getDispositionManagerData(data).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getDispositionManagerData:', error);
                    return throwError(error);
                })
            ),
            'getDispositionManagerData',
            this.subscriptions
        );
    }

    getMemoAudit(data: MemoRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getMemoAudit(data).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getMemoAudit:', error);
                    return throwError(error);
                })
            ),
            'getMemoAudit',
            this.subscriptions
        );
    }

    getDispositionManagerAuditData(data: NonconformanceGetRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getDispositionManagerAuditData(data).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getDispositionManagerAuditData:', error);
                    return throwError(error);
                })
            ),
            'getDispositionManagerAuditData',
            this.subscriptions
        );
    }

    getNcTraceableHistory(data: NcTraceableHistoryRequestDTO) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getNcTraceableHistory(data).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getNcTraceableHistory:', error);
                    return throwError(error);
                })
            ),
            'getNcTraceableHistory',
            this.subscriptions
        );
    }

    getStandardDispData(useNcFactoryRelationship: boolean, factoryCode: string) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.getStandardDispData(useNcFactoryRelationship, factoryCode).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in getStandardDispData:', error);
                    return throwError(error);
                })
            ),
            'getStandardDispData',
            this.subscriptions
        );
    }

    insertDispositionManagerData(data: NcDispositionManagerSaveRequestDto) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.insertDispositionManagerData(data).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in insertDispositionManagerData:', error);
                    return throwError(error);
                })
            ),
            'insertDispositionManagerData',
            this.subscriptions
        );
    }

    saveDispositionManager(data: DispositionManagerRequestDTO, cleanup: boolean = false) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.saveDispositionManagerData(data, cleanup).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in saveDispositionManager:', error);
                    return throwError(error);
                })
            ),
            'saveDispositionManager',
            this.subscriptions
        );
    }

    saveExistingNonConformance(data: NonconformanceDTO, cleanup: boolean = false) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.nonconformanceUpdate(data, cleanup).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in saveExistingNonConformance:', error);
                    return throwError(error);
                })
            ),
            'saveExistingNonConformance',
            this.subscriptions
        );
    }

    insertDisposition(data: NcDispositionManagerSaveRequestDto) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.insertDisposition(data).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in insertDisposition:', error);
                    return throwError(error);
                })
            ),
            'insertDisposition',
            this.subscriptions
        );
    }

    updateDispositionLine(data: NcDispositionManagerSaveRequestDto) {
        return this.observableFactory.createManagedObservable(
            this.angularDataService.updateDispositionLine(data).pipe(
                map(result => result.body),
                catchError(error => {
                    console.error('Error in updateDispositionLine:', error);
                    return throwError(error);
                })
            ),
            'updateDispositionLine',
            this.subscriptions
        );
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
        return this.observableFactory.createManagedObservable(
            this.angularDataService.saveNcTaskPlans(request, hideLoadPanel).pipe(map(result => result.body)),
            'saveNcTaskPlans',
            this.subscriptions
        );
    }
    
    /**
     * Cleans up all active subscriptions when the service is destroyed
     */
    cleanup(): void {
        if (this.subscriptions.length > 0) {
            console.debug(`Cleaning up ${this.subscriptions.length} subscriptions in NcDispositionService`);
            this.subscriptions.forEach(sub => {
                if (sub && !sub.closed) {
                    sub.unsubscribe();
                }
            });
            this.subscriptions = [];
        }
    }
}
