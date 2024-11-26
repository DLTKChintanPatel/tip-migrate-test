import {AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {TipGridColumn, TipGridConfig} from '../../tipBasicComponents/grid/grid.types';
import { Enums } from '../../common/enums-angular';
import {AngularDataService} from '../../../common/dataservice/angularDataService.service';
import {GridComponent, gridDoubleClick} from "../../tipBasicComponents/grid/grid.component";
import {NclineListDTO} from "../../../common/dataservice/dto/nclineListDTO.model";
import {map} from "rxjs/operators";
import {NcCreateAndUpdateRequestDTO} from "../../../common/dataservice/dto/ncCreateAndUpdateRequestDTO.model";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {UIRouter} from "@uirouter/core";
import {StateInfoService} from "../../../common/stateInfoService/stateInfoService.service";
import {StandardDispositionListRequestDTO} from "../../../common/dataservice/dto/standardDispositionListRequestDTO.model";
import {DmCustomDataGetRequestDTO} from "../../../common/dataservice/dto/dmCustomDataGetRequestDTO.model";
import {RiCustomDataGetRequestDTO} from "../../../common/dataservice/dto/riCustomDataGetRequestDTO.model";
import {ChCustomDataGetRequestDTO} from "../../../common/dataservice/dto/chCustomDataGetRequestDTO.model";
import {NcTypeRequestDTO} from "../../../common/dataservice/dto/ncTypeRequestDTO.model";
import {CustomElementGetRequestDTO} from "../../../common/dataservice/dto/customElementGetRequestDTO.model";
import {firstValueFrom} from "../../../utils/observableUtils";
import {hideModal, showModal} from "../../../utils/htmlComponentUtils";
import {NcLineItem} from "../../nonconformance/nonconformanceCommon.controller";
import {GtRepair} from "../../../common/dataservice/domain/gtRepair.model";
import {NcTypeExtDTO} from "../../../common/dataservice/dto/ncTypeExtDTO.model";
import {RICriteriaRecordDTO} from "../../../common/dataservice/dto/rICriteriaRecordDTO.model";
import {RiTransactDTO} from "../../../common/dataservice/dto/riTransactDTO.model";
import {SnTransactionsDTO} from "../../../common/dataservice/dto/snTransactionsDTO.model";
import {CustomElementDTO} from "../../../common/dataservice/dto/customElementDTO.model";
import {ChCustomData} from "../../../common/dataservice/domain/chCustomData.model";
import {RiCustomData} from "../../../common/dataservice/domain/riCustomData.model";
import {DmCustomData} from "../../../common/dataservice/domain/dmCustomData.model";
import {Ncline} from "../../../common/dataservice/domain/ncline.model";
import {AttachmentCopyRequestDTO} from "../../../common/dataservice/dto/attachmentCopyRequestDTO.model";
import $log from "hlog";
import {MemoRequestDTO} from "../../../common/dataservice/dto/memoRequestDTO.model";
import {Nonconform} from "../../../common/dataservice/domain/nonconform.model";
import {ChSerialEvaluation} from "../../../common/dataservice/domain/chSerialEvaluation.model";
import { ChEvaluationDTO } from 'src/sm_client/app/common/dataservice/dto/chEvaluationDTO.model';
import { ExtendedChRecordType } from '../../complaintHandling/complaintHandlingCommon.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';

export type LinkedNcCreationParams = {
    parentLines?: LinkedNcCreationLineLetterType[];
    serialList?: SerialListType; /// TODO Need to update as per screen need
    ncDataField?: string;
    parentModule?: string;
    letterFieldName?: string;
    parentRecord?: LinkedNcCreationParentRecordType;
    propertyMap?: Map<string, string>;
    allowLetterSelect?: boolean;
    defaultLine?: LinkedNcCreationLineLetterType;
    isSerialized: boolean;
    lotControlled?: boolean;
    selectLinesNotSerialNumbers?: boolean;
    selectedFailedCriteria?: RICriteriaRecordDTO[];
    transactionList?: RiTransactDTO[];
    screenName?: string;
    isFromSfe?: boolean;
    moduleFk?: number;
    moduleRev?: number;
    moduleSn?: number;
    screenNameforCustomData?: string;
    moduleName?: string;
    currentModule?: string;
    inspOrigin?: string;
    ncType?: string;
}


export type LinkedNcCreationLetterTypeForCh = LinkedNcCreationLetterCommonType & ChEvaluationDTO & {
    processCode?: string,
    defectLocation?: string,
    ncInvestigation?: string;
}

//TODO Migration: make module specific letter type (like LinkedNcCreationLetterTypeForCh) and add to this type as union
export type LinkedNcCreationLineLetterType = LinkedNcCreationLetterTypeForCh;

export type LinkedNcCreationLetterCommonType =  NcLineItem & {
    letter?: string
    defectCode?: string
    ncDesc?: string,
}

export type LinkedNcCreationParentRecordType = (GtRepair | ExtendedChRecordType) & {[key: string]: any}; // TODO Migration: add other record types when they are migrated

export type LinkedNcRecordCreateDataInfo = {
    ncRecordParams: NcCreateAndUpdateRequestDTO;
    parentLines: LinkedNcCreationLineLetterType[];
    selectedLetters: LinkedNcCreationLineLetterType[];
    letterFieldName: string;
    parentRecord: LinkedNcCreationParentRecordType;
    selectLinesNotSerialNumbers: boolean;
    selectedFailedCriteria: RICriteriaRecordDTO[];
    transactionList: RiTransactDTO[];
    inspOrigin: string;
};

export type AttachmentSettingsType = {
    rStatus?: string;
    attachmentGrp?: number;
    businessUnit?: string;
    moduleType?: string;
};

export type SerialMasterRecordType = {
    modLinkFrom?: string;
    modLinkTransactSn?: number;
    businessUnit?: string;
    traceCode?: string;
    lotCode?: string;
    heatCode?: string;
    dateCode?: string;
    serialNumber?: string;
    quantity?: number;
};

export type LinkedNcEmittedEventsType = {
    ncRecord: Nonconform;
    selectedLetters: SerialListType & LinkedNcCreationLineLetterType[];
}

export type SerialListType = ChSerialEvaluation[] & SnTransactionsDTO[] & RiTransactDTO[];

@Component({
  selector: 'tip-linked-nc-creation-prompt',
  templateUrl: './linkedNcCreationPrompt.html'
})

export class TipLinkedNcCreationPromptComponent implements OnInit, AfterViewInit {
	@Input() lang: any;
    @Output() cancelCreationUnlock = new EventEmitter();
    @Output() createLinkedNcCallback: EventEmitter<LinkedNcEmittedEventsType> = new EventEmitter<LinkedNcEmittedEventsType>();

    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    stateInfoService: StateInfoService;
    currentStateName: string;

    ncTypeGridContainerLinkedNc: string = "ncTypeGridContainerLinkedNc";
    letterDataGridContainer: string = "serialListDataGridContainer";
    warningMessage: string;

    ncTypeListGridConfig: TipGridConfig<NcTypeExtDTO>;
    letterDataGridConfig: TipGridConfig<ChSerialEvaluation | SnTransactionsDTO>;

    parentLines: LinkedNcCreationLineLetterType[];
    serialList: SerialListType; /// TODO add type as per screen requirement
    ncDataField: string;
    parentModule: string;
    letterFieldName: string;
    parentRecord: LinkedNcCreationParentRecordType;
    propertyMap: Map<string, string>;
    allowLetterSelect: boolean;
    defaultLine: LinkedNcCreationLineLetterType;
    isSerialized: boolean;
    lotControlled: boolean;
    selectLinesNotSerialNumbers: boolean;
    selectedFailedCriteria: RICriteriaRecordDTO[];
    transactionList: RiTransactDTO[];
    screenName: string;
    isFromSfe: boolean;
    moduleFk: number;
    moduleRev: number;
    moduleSn: number;
    screenNameforCustomData: string;
    moduleName: string;
    inspOrigin: string;

    selectedLetters: SerialListType & LinkedNcCreationLineLetterType[];
    ncLineList: Ncline[];
    ncTypeStandDiscrepancyText: string;
    attachmentGrp: number;
    memoTextCall: number;
    attachmentGrpBU: string;
    customElementsData: ChCustomData[] & RiCustomData[] & DmCustomData[];
    customDataDivArray: number[];
    customElements: CustomElementDTO[];
    ncTypeListGridData: NcTypeExtDTO[];
    lettersForCreateNCListData: SerialListType;
    ncTypeCode: string;

    @ViewChild('letterSelectForNc', { static: false }) letterSelectForNcElement: ElementRef;
    @ViewChild('ncTypeModal', { static: false }) ncTypeModalElement: ElementRef;

    @ViewChild('letterDataGrid') letterDataGrid: GridComponent;
    @ViewChild('ncTypeListGrid') ncTypeListGrid: GridComponent;

	constructor(tipSharedService: TipSharedService) {
        this.userData = tipSharedService.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.uiRouter = tipSharedService.uiRouter;
        this.stateInfoService = tipSharedService.stateInfoService;
	}

    ngOnInit(): void {
        this.warningMessage = "";
        this.currentStateName = this.stateInfoService.getCurrentState();
        this.letterDataGridConfig = this.getLetterDataGridConfig();
    }

    ngAfterViewInit(): void {
        for (let id of [this.ncTypeModalElement, this.letterSelectForNcElement]) {
            ($(id.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
            ($(id.nativeElement).find('.modal-content') as any).draggable({ "handle": '.modal-header' });
            $(id.nativeElement).on('show.bs.modal', function() {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
        }
    }

    cancelBeforeCreate(): void {
        if (this.cancelCreationUnlock) {
            this.cancelCreationUnlock.emit();
        }
    }

    openLinkedNcCreationPrompt(params: LinkedNcCreationParams): void {
        this.ncTypeCode = params.ncType;
        this.setup(params);
        this.createNc();
    }

    isOkDisable(gridDataList: any[]) : boolean {
        return !(gridDataList?.length > 0);
    }

    setup( params : LinkedNcCreationParams ) : void {
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        this.parentLines = params.parentLines;
        this.serialList = params.serialList;
        this.ncDataField = params.ncDataField;
        this.parentModule = params.currentModule;
        this.letterFieldName = params.letterFieldName;
        this.parentRecord = params.parentRecord;
        this.propertyMap = params.propertyMap;
        this.allowLetterSelect = params.allowLetterSelect;
        this.defaultLine = params.defaultLine;
        this.isSerialized = params.isSerialized;
        this.lotControlled = params.lotControlled;
        this.selectLinesNotSerialNumbers = params.selectLinesNotSerialNumbers;
        this.selectedFailedCriteria = params.selectedFailedCriteria;
        this.transactionList = params.transactionList;
        this.screenName = params.screenName;
        this.isFromSfe = params.isFromSfe;
        this.moduleFk = params.moduleFk;
        this.moduleRev = params.moduleRev;
        this.moduleSn = params.moduleSn;
        this.screenNameforCustomData = params.screenNameforCustomData;
        this.moduleName = params.moduleName;
        this.inspOrigin = params.inspOrigin;
    }

    isNullOrEmpty(field) : boolean {
        return field == '' || field == null || field == 0;

    }

    createNc() : void {
        if (this.allowLetterSelect) {
            this.lettersForCreateNCListData = [];
            if (this.serialList && this.serialList.length > 0) {
                for (let i = 0; i < this.serialList.length; i++) {
                    if (!this.serialList[i][this.ncDataField]) { //TODO
                        this.lettersForCreateNCListData.push(this.serialList[i]);
                    }
                }
            }
            if (this.lettersForCreateNCListData.length > 1) {
                //view Multi select letter modal
                showModal(this.letterSelectForNcElement.nativeElement);
                let gridInstance = this.letterDataGrid.getGridInstance();
                if (!gridInstance.columnOption(this.letterFieldName)) {
                    let newColumn : TipGridColumn = {
                        "alignment": 'center',
                        "dataField": this.letterFieldName,
                        "caption":   this.lang.LETTER
                    };
                    let columns : TipGridColumn[] = gridInstance.option("columns") as TipGridColumn[];
                    columns.push(newColumn);
                    gridInstance.refresh();
                }
            } else if (this.lettersForCreateNCListData.length == 1) {
                this.selectedLetters = this.lettersForCreateNCListData;
                this.initNC();
            } else {
                this.warningMessage = this.lang.LINKED_NC_ALREADY_EXIST;
                this.showWarningMessage(this.warningMessage).then(() => {
                    this.cancelBeforeCreate();
                });
            }
        } else if (this.serialList && this.serialList.length > 0) {
            for (let serial of this.serialList) {
                if (serial[this.ncDataField]) {
                    this.warningMessage = this.lang.LINKED_NC_ALREADY_EXIST;
                    this.showWarningMessage(this.warningMessage).then(() => {
                        this.cancelBeforeCreate();
                    });
                    return;
                }
            }
            this.selectedLetters = this.selectLinesNotSerialNumbers ? this.parentLines : this.serialList;
            this.initNC();
        } else {
            if (this.defaultLine[this.ncDataField]) {
                this.warningMessage = this.lang.LINKED_NC_ALREADY_EXIST;
                this.showWarningMessage(this.warningMessage).then(() => {
                    this.cancelBeforeCreate();
                });
            } else {
                let selectedLetter = [];
                selectedLetter.push(this.defaultLine);
                this.selectedLetters = selectedLetter;
                this.initNC();
            }
        }
    }

    getLetterDataGridConfig() : TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.letterDataGridContainer);
        gridConfig.columns = this.getLetterDataGridColumns(this.lang);
        gridConfig.selection = {
            "mode": "multiple"
        };
        return gridConfig;
    }

    insertLetterForNC() : void {
        let rows = this.getSelectedRow();
        if (rows) {
            this.selectedLetters = rows;
            this.initNC();
        }
        hideModal(this.letterSelectForNcElement.nativeElement);
    }

    getSelectedRow(): LinkedNcCreationLineLetterType[] {
        let rows: LinkedNcCreationLineLetterType[] = this.letterDataGrid.getGridInstance().getSelectedRowsData();
        return rows;
    }

    initNC() : void {
        let params : NcTypeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "modLinkFrom":  this.parentModule
        };
        if (this.parentModule == "SN" && this.screenName == "TRACEABLE_ELEMENT_TRANSACTIONS") {
            params.typeSrClass = "P";
        }
        if(!this.isNullOrEmpty(this.ncTypeCode)) {
            params.typeCode = this.ncTypeCode;
        }
        this.angularDataService.getNcTypeList(params).pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.showWarningMessage(this.warningMessage);
            } else {
                this.ncTypeListGridData = data.ncTypeList;
                if (this.parentModule == "SN" && this.isFromSfe) {
                    this.ncTypeListGridData = data.ncTypeList.filter(function(obj) {
                        if (obj.appliesToSfeSn == 'T') {
                            return obj;
                        }
                    });
                }
                if (this.ncTypeListGridData.length > 1) {
                    showModal(this.ncTypeModalElement.nativeElement);
                } else if (this.ncTypeListGridData.length == 1) {
                    this.createNcWithNcType(this.ncTypeListGridData[0]);
                } else {
                    this.showWarningMessage(this.lang.NO_TYPES_AVAILABLE);
                }
            }
        });
    }

    selectedNcType() : void {
        let rows = this.ncTypeListGrid.getGridInstance().getSelectedRowsData();
        if (rows.length > 0) {
            this.createNcWithNcType(rows[0]);
        }
        hideModal(this.ncTypeModalElement.nativeElement);
    }

    /**Load custom element in screen */
    loadCustomElements() : Promise<void> {
        let params :  CustomElementGetRequestDTO = {
            "moduleFk":     this.moduleFk,
            "moduleRev":    this.moduleRev,
            "moduleSn":     this.moduleSn,
            "businessUnit": this.parentRecord ? this.parentRecord.businessUnit : "",
            "moduleName":   this.moduleName,
            "screenName":   this.screenNameforCustomData
        };
        this.customElements = [];
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body))).then(data => {
                let message = data.message;
                if (!message) {
                    this.customDataDivArray = [];
                    if (data.elements && data.elements.length > 0) {
                        this.customElements = data.elements;
                        for (let i = 0; i < data.elements.length; i++) {
                            if (data.elements[i].canFlowOver == "T") {
                                this.customDataDivArray.push(data.elements[i].elementId);
                            }
                        }
                    }
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    loadCustomElementsData(): Promise<void> {
        this.customElementsData = [];
        //No need to call if there are no custom elements in screen
        if (this.parentRecord && this.customDataDivArray && this.customDataDivArray.length > 0) {
            if (this.moduleName == "CH" && this.parentRecord.chsn) {
                let params : ChCustomDataGetRequestDTO = {
                    "elementId":    this.customDataDivArray,
                    "chsn":         this.parentRecord.chsn,
                    "screenName":   this.screenNameforCustomData,
                    "businessUnit": this.parentRecord.businessUnit ? this.parentRecord.businessUnit : ""
                };
                return firstValueFrom(this.angularDataService.getSavedCustomElementDataForCh(params).pipe(map(response => response.body))).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.lang[message] ? this.lang[message] : message;
                        this.showWarningMessage(this.warningMessage);
                    } else {
                        if (data.customElementsData) {
                            this.customElementsData = data.customElementsData;
                        }
                    }
                });
            } else if (this.moduleName == "RI" && this.parentRecord.risn) {
                let params : RiCustomDataGetRequestDTO = {
                    "elementId":    this.customDataDivArray,
                    "risn":         this.parentRecord.risn,
                    "screenName":   this.screenNameforCustomData,
                    "businessUnit": this.parentRecord.businessUnit ? this.parentRecord.businessUnit : ""
                };
                return firstValueFrom(this.angularDataService.getSavedCustomElementDataForRi(params).pipe(map(response => response.body))).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.lang[message] ? this.lang[message] : message;
                        this.showWarningMessage(this.warningMessage);
                    } else {
                        if (data.customElementsData) {
                            this.customElementsData = data.customElementsData;
                        }
                    }
                });
            } else if (this.moduleName == "DM" && this.parentRecord.dmsn) {
                let params : DmCustomDataGetRequestDTO = {
                    "elementId":    this.customDataDivArray,
                    "dmsn":         this.parentRecord.dmsn,
                    "screenName":   this.screenNameforCustomData,
                    "businessUnit": this.parentRecord.businessUnit ? this.parentRecord.businessUnit : ""
                };
                return firstValueFrom(this.angularDataService.getSavedCustomElementDataForDM(params).pipe(map(response => response.body))).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.lang[message] ? this.lang[message] : message;
                        this.showWarningMessage(this.warningMessage);
                    } else {
                        if (data.customElementsData) {
                            this.customElementsData = data.customElementsData;
                        }
                    }
                });
            } else {
                return Promise.resolve();
            }
        } else {
            return Promise.resolve();
        }
    }

    saveCustomElementsAttachment(): Promise<void> {
        if (this.customElementsData && this.customElementsData.length > 0) {
            let processPromiseList = [];
            for (let index = 0; index < this.customElementsData.length; index++) {
                this.attachmentGrp = 0;
                if (this.customElementsData[index].attachmentGrp > 0) {
                    let promise = this.copyAttachmentGrpFrmCustomData(this.customElementsData[index], this.moduleName).then(()=>{
                        this.customElementsData[index].attachmentGrp = this.attachmentGrp;
                    });
                    processPromiseList.push(promise);
                }
            }
            return Promise.all(processPromiseList).then(()=>{});
        } else {
            return Promise.resolve();
        }
    }

    copyAttachmentGrpFrmCustomData (element, moduleType: string) : Promise<void> {
        let customDataFromAttachSettings : AttachmentSettingsType = {
            "moduleType":    "G",
            "businessUnit":  "",
            "attachmentGrp": 0
        };
        let customDataToAttachSettings : AttachmentSettingsType = {
            "moduleType":    "NC",
            "businessUnit":  this.userData.businessUnit,
            "attachmentGrp": 0
        };

        customDataFromAttachSettings.businessUnit = element.businessUnit;
        customDataFromAttachSettings.moduleType = moduleType || "NC";
        customDataFromAttachSettings.attachmentGrp = element.attachmentGrp || 0;

        if ( customDataFromAttachSettings.attachmentGrp != 0 ) {
            let copyAttachmentsDTO : AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO": {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = customDataFromAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = customDataFromAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = customDataFromAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = customDataToAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = customDataToAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = customDataToAttachSettings.attachmentGrp;

            return firstValueFrom(this.angularDataService.copyAttachments( copyAttachmentsDTO ))
                .then( result => {
                    this.attachmentGrp = result;
                } );
        }
        return Promise.resolve();
    }

    createNcWithNcType(ncType: NcTypeExtDTO) : void {
        if (this.parentModule == 'SN' && this.screenName == "TRACEABLE_ELEMENT_TRANSACTIONS") {
            if (ncType.forceSerialUse == 'T' && this.parentRecord.workOrder) {
                if (!this.parentRecord.serialnum) {
                    this.warningMessage = this.lang.NC_REQUIRES_SERIAL_NUMBERS;
                    this.showWarningMessage(this.lang.NC_REQUIRES_SERIAL_NUMBERS);
                    return;
                }
            }
        }

        this.memoTextCall = 0;
        this.ncTypeStandDiscrepancyText = "";
        this.attachmentGrp = 0;
        this.attachmentGrpBU = "";

        this.loadCustomElements().then(() => {
            this.loadCustomElementsData().then(() => {
                this.saveCustomElementsAttachment().then(() => {
                    //Return if no parentRecordSelected
                    let ncRecordParams : NcCreateAndUpdateRequestDTO = {
                        "loginId":                 this.userData.loginId,
                        "isLotControlled":         this.lotControlled,
                        "isNcCreating":            true,
                        "isNcUpdating":            false,
                        "userAcceptedAllWarnings": true,
                        "isSerialized":            this.isSerialized,
                        "businessUnit":            this.userData.businessUnit,
                        "ncsn":                    0,
                        "nonconformance":          {
                            "ncType":               ncType.typeCode,
                            "ncTypeRev":            ncType.typeRev,
                            "ncStatus":             'NEW',
                            "businessUnit":         this.userData.businessUnit,
                            "ncsn":                 this.parentRecord.ncsn, //This is valid only if NC is created from NC
                            "ncRecNum":             this.parentRecord[this.propertyMap.get("ncRecNum")] ? this.parentRecord[this.propertyMap.get("ncRecNum")] : '',
                            "ncPn":                 this.parentRecord[this.propertyMap.get("ncPn")] ? this.parentRecord[this.propertyMap.get("ncPn")] : '',
                            "ncPnRev":              this.parentRecord[this.propertyMap.get("ncPnRev")] ? this.parentRecord[this.propertyMap.get("ncPnRev")] : '',
                            "ncPnDesc":             this.parentRecord[this.propertyMap.get("partDescription")] ? this.parentRecord[this.propertyMap.get("partDescription")] : '',
                            "ncSupplier":           this.parentRecord[this.propertyMap.get("ncSupplier")] ? this.parentRecord[this.propertyMap.get("ncSupplier")] : '',
                            "siteCode":             this.parentRecord[this.propertyMap.get("siteCode")] ? this.parentRecord[this.propertyMap.get("siteCode")] : '',
                            "workOrder":            this.parentRecord[this.propertyMap.get("workOrder")] ? this.parentRecord[this.propertyMap.get("workOrder")] : '',
                            "ncCommodity":          this.parentRecord[this.propertyMap.get("ncCommodity")] ? this.parentRecord[this.propertyMap.get("ncCommodity")] : '',
                            "ncContract":           this.parentRecord[this.propertyMap.get("ncContract")] ? this.parentRecord[this.propertyMap.get("ncContract")] : '',
                            "ncModelNumber":        this.parentRecord[this.propertyMap.get("ncModelNumber")] ? this.parentRecord[this.propertyMap.get("ncModelNumber")] : '',
                            "ncProject":            this.parentRecord[this.propertyMap.get("ncProject")] ? this.parentRecord[this.propertyMap.get("ncProject")] : '',
                            "ncPo":                 this.parentRecord[this.propertyMap.get("ncPo")] ? this.parentRecord[this.propertyMap.get("ncPo")] : '',
                            "ncQtyNc":              this.allowLetterSelect ? this.selectedLetters.length : this.parentRecord[this.propertyMap.get("ncQtyNc")] ? this.parentRecord[this.propertyMap.get("ncQtyNc")] : 1,
                            "ncLotQty":             this.parentRecord[this.propertyMap.get("ncLotQty")] ? this.parentRecord[this.propertyMap.get("ncLotQty")] : 1,
                            "ncQtyInsp":            this.parentRecord[this.propertyMap.get("ncQtyInsp")] ? this.parentRecord[this.propertyMap.get("ncQtyInsp")] : 1,
                            "ncLn":                 this.parentRecord[this.propertyMap.get("ncLn")] ? this.parentRecord[this.propertyMap.get("ncLn")] : 0, //PO Line Number
                            "releaseNum":           this.parentRecord[this.propertyMap.get("releaseNum")] ? this.parentRecord[this.propertyMap.get("vreleaseNum")] : 0,
                            "mslLevel":             this.parentRecord[this.propertyMap.get("mslLevel")] ? this.parentRecord[this.propertyMap.get("mslLevel")] : '',
                            "ncPartCriticality":    this.parentRecord[this.propertyMap.get("ncPartCriticality")] ? this.parentRecord[this.propertyMap.get("ncPartCriticality")] : '',
                            "ncPriority":           this.parentRecord[this.propertyMap.get("ncPriority")] ? this.parentRecord[this.propertyMap.get("ncPriority")] : '',
                            "modLinkFrom":          this.parentModule,
                            "modLinkSn":            this.parentRecord[this.propertyMap.get("modLinkSn")] ? this.parentRecord[this.propertyMap.get("modLinkSn")] : 0,
                            "ncWhoResp":            this.userData.loginId,
                            "ncLocation":           this.parentRecord[this.propertyMap.get("ncLocation")] ? this.parentRecord[this.propertyMap.get("ncLocation")] : '',
                            "ncFactoryCode":        this.parentRecord[this.propertyMap.get("ncFactoryCode")] ? this.parentRecord[this.propertyMap.get("ncFactoryCode")] : '',
                            "fracasIdentifier":     this.parentRecord[this.propertyMap.get("fracasIdentifier")] ? this.parentRecord[this.propertyMap.get("fracasIdentifier")] : '',
                            "ncProgramcode":        this.parentRecord[this.propertyMap.get("ncProgramCode")] ? this.parentRecord[this.propertyMap.get("ncProgramCode")] : '',
                            "ncSummary":            this.parentRecord[this.propertyMap.get("ncSummary")] ? this.parentRecord[this.propertyMap.get("ncSummary")] : '',
                            "ncBuyer":              this.parentRecord[this.propertyMap.get("ncBuyer")] ? this.parentRecord[this.propertyMap.get("ncBuyer")] : '',
                            "ncSupPn":              this.parentRecord[this.propertyMap.get("ncSupPn")] ? this.parentRecord[this.propertyMap.get("ncSupPn")] : '',
                            "mfgPartNumber":        this.parentRecord[this.propertyMap.get("mfgPartNumber")] ? this.parentRecord[this.propertyMap.get("mfgPartNumber")] : '',
                            "ncDrawNum":            this.parentRecord[this.propertyMap.get("ncDrawNum")] ? this.parentRecord[this.propertyMap.get("ncDrawNum")] : '',
                            "ncDrawRev":            this.parentRecord[this.propertyMap.get("ncDrawRev")] ? this.parentRecord[this.propertyMap.get("ncDrawRev")] : '',
                            "workCenter":           this.parentRecord[this.propertyMap.get("workCenter")] ? this.parentRecord[this.propertyMap.get("workCenter")] : '',
                            "planner":              this.parentRecord[this.propertyMap.get("planner")] ? this.parentRecord[this.propertyMap.get("planner")] : '',
                            "lotNumber":            this.parentRecord[this.propertyMap.get("lotNumber")] ? this.parentRecord[this.propertyMap.get("lotNumber")] : '',
                            "productGroup":         this.parentRecord[this.propertyMap.get("productGroup")] ? this.parentRecord[this.propertyMap.get("productGroup")] : '',
                            "productSubgroup":      this.parentRecord[this.propertyMap.get("productSubgroup")] ? this.parentRecord[this.propertyMap.get("productSubgroup")] : '',
                            "customerNumber":       this.parentRecord[this.propertyMap.get("customerNumber")] ? this.parentRecord[this.propertyMap.get("customerNumber")] : '',
                            "salesOrderNumber":     this.parentRecord[this.propertyMap.get("salesOrderNumber")] ? this.parentRecord[this.propertyMap.get("salesOrderNumber")] : '',
                            "salesOrderLineNumber": this.parentRecord[this.propertyMap.get("salesOrderLineNumber")] ? this.parentRecord[this.propertyMap.get("salesOrderLineNumber")] : '',
                            "workSupervisor":       this.parentRecord[this.propertyMap.get("workSupervisor")] ? this.parentRecord[this.propertyMap.get("workSupervisor")] : '',
                            "operationCode":        this.parentRecord[this.propertyMap.get("stepOrder")] ? this.parentRecord[this.propertyMap.get("operationCode")] : '',
                            "stepOrder":            this.parentRecord[this.propertyMap.get("operationCode")] ? this.parentRecord[this.propertyMap.get("stepOrder")] : '',
                            "stepOrderSub":         this.parentRecord[this.propertyMap.get("stepOrderSub")] ? this.parentRecord[this.propertyMap.get("stepOrderSub")] : '',
                            "ncToolNum":            this.parentRecord[this.propertyMap.get("ncToolNum")] ? this.parentRecord[this.propertyMap.get("ncToolNum")] : '',
                            "gtCommRefNum":         this.parentRecord[this.propertyMap.get("gtCommRefNum")] ? this.parentRecord[this.propertyMap.get("gtCommRefNum")] : '',
                            "ncToolDesc":           this.parentRecord[this.propertyMap.get("ncToolDesc")] ? this.parentRecord[this.propertyMap.get("ncToolDesc")] : ''
                        },
                        "serialMaster":       this.isSerialized || this.lotControlled  ? this.generateSerialList() : [],
                        "customElementsData": this.customElementsData || [],
                        "fromModuleName":     this.moduleName,
                        "hasFlowOverData":    true
                    };

                    if (this.parentModule == 'GT' && this.screenName == "GT_REPAIR") {
                        if (ncType.activateGtFieldSection == 'F' ) {
                            ncRecordParams.nonconformance.ncToolNum =  '';
                            ncRecordParams.nonconformance.gtCommRefNum = '';
                        }
                    }

                    if (ncType.discrepancyDesc && this.memoTextCall == 0) {
                        let promise = this.handleDefaultDiscrepanyDesc(ncType.discrepancyDesc).then(() => {
                            for (let index = 0; index < this.parentLines.length; index++) {
                                if (this.isNullOrEmpty(this.parentLines[index].ncDesc)) {
                                    this.parentLines[index].ncDesc = this.ncTypeStandDiscrepancyText;
                                    if (this.attachmentGrp > 0 ) {
                                        this.parentLines[index].attachmentGrp = this.attachmentGrp;
                                        this.parentLines[index].businessUnit = this.attachmentGrpBU;
                                    }
                                }
                            }
                            this.createNcWithNcTypeRouting(ncType, ncRecordParams);
                        });
                    } else {
                        this.createNcWithNcTypeRouting(ncType, ncRecordParams);
                    }
                });
            });
        });
    }

    handleDefaultDiscrepanyDesc( discrepancyDesc: string ) : Promise<void>{
        let params : StandardDispositionListRequestDTO = {
            "shortDesc":    discrepancyDesc,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };

        return firstValueFrom(this.angularDataService.getStandardDispositionList(params))
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    let dispositionDataListGridData = data.dispositionRecordList;
                    this.attachmentGrp = dispositionDataListGridData[0].attachmentGrp;
                    this.attachmentGrpBU = dispositionDataListGridData[0].businessUnit;
                    return this.getStandardDispoMemoText(dispositionDataListGridData[0])
                        .then(()=>{
                            this.memoTextCall = this.memoTextCall + 1;
                        });
                }
            });
    }

    getStandardDispoMemoText ( selectedRowData ) : Promise<void> {
        let standardDispoMemoReqDto : MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standDispMtsn,
            "businessUnit": selectedRowData.businessUnit
        };

        if ( standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0 ) {
            return firstValueFrom(this.angularDataService.getStandardRemarkMemo( standardDispoMemoReqDto ))
                .then( data => {
                    this.ncTypeStandDiscrepancyText = data.text;
                } );
        } else {
            this.ncTypeStandDiscrepancyText = '';
            return Promise.resolve()
        }
    }

    createNcWithNcTypeRouting(ncType : NcTypeExtDTO, ncRecordParams : NcCreateAndUpdateRequestDTO ) : void {
        let ncDataInfo : LinkedNcRecordCreateDataInfo = {
            "ncRecordParams":              ncRecordParams,
            "parentLines":                 this.parentLines,
            "selectedLetters":             this.selectedLetters,
            "letterFieldName":             this.letterFieldName,
            "selectLinesNotSerialNumbers": this.selectLinesNotSerialNumbers,
            "selectedFailedCriteria":      this.selectedFailedCriteria,
            "parentRecord":                this.parentRecord,
            "transactionList":             this.transactionList,
            "inspOrigin":                  this.inspOrigin
        };

        if (this.parentModule == 'RI') {
            //For RI
            setTimeout(() => {
                this.goToState('app.nonconformance.ncidentification', { "ncType": ncType, "stateToReturn": this.currentStateName, "fromModule": "RI", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
            }, 0);
        } else if (this.parentModule == 'GT' && this.screenName == "GT_REPAIR") {
            //For GT REPAIR
            setTimeout(() => {
                this.goToState('app.nonconformance.ncidentification', { "ncType": ncType, "stateToReturn": this.currentStateName, "fromModule": "GT_REPAIR", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
            }, 0);
        } else if (this.parentModule == 'GT' && this.screenName == "GT_PROCESS") {
            //For GT REPAIR
            setTimeout(() => {
                this.goToState('app.nonconformance.ncidentification', { "ncType": ncType, "stateToReturn": this.currentStateName, "fromModule": "GT_PROCESS", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
            }, 0);
        } else if (this.parentModule == 'DM') {
            //For DM
            setTimeout(() => {
                this.goToState('app.nonconformance.ncidentification', { "ncType": ncType, "stateToReturn": this.currentStateName, "fromModule": "DM", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
            }, 0);
        } else if (this.parentModule == 'SN' && this.screenName == "TRACEABLE_ELEMENT_TRANSACTIONS") {
            //For SN
            setTimeout(() => {
                this.goToState('app.nonconformance.ncidentification', { "ncType": ncType, "stateToReturn": this.currentStateName, "fromModule": "SN", "ncDataInfo": ncDataInfo, "isCreateFromOtherMod": true  });
            }, 0);
        } else  if (this.parentModule == 'CH') {
            this.goToState('app.nonconformance.ncidentification', { 
                ncType: ncType, 
                stateToReturn: this.currentStateName, 
                fromModule: "CH", 
                ncDataInfo: ncDataInfo, 
                isCreateFromOtherMod: true  
            });
        } else {
            //TODO - Need to handle other module similar to RI
            this.angularDataService.saveNcIdentification(ncRecordParams).pipe(map(response => response.body)).subscribe(data => {
                if (!data.message && data.nonconformance && data.nonconformance.ncsn) {
                    this.handleCreatedNcRecord(data.nonconformance);
                } else {
                    this.warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                    if (this.warningMessage) {
                        this.showWarningMessage(this.warningMessage);
                    } else {
                        this.warningMessage = this.lang.UNABLE_TO_CREATE_NC_DUE_TO_UNKNOWN_ERROR;
                        this.showWarningMessage(this.warningMessage);
                    }
                }
            });
        }
    }

    /// TODO serialList need to typecast as per screen requirement
    generateSerialList() : SerialMasterRecordType []{
        let serialMaster = [];
        if (!this.selectLinesNotSerialNumbers) {
            if (this.selectedLetters) {
                for (let j = 0; j < this.selectedLetters.length; j++) {
                    let serialMasterRecord : SerialMasterRecordType = {
                        "businessUnit": this.userData.businessUnit,
                        "quantity":     this.selectedLetters[j].qtySn ? this.selectedLetters[j].qtySn : 1,
                        "serialNumber": this.selectedLetters[j].sn,
                        "dateCode":     this.selectedLetters[j].dateCode,
                        "heatCode":     this.selectedLetters[j].heatCode,
                        "lotCode":      this.selectedLetters[j].lotCode,
                        "traceCode":    this.selectedLetters[j].traceCode,
                    };
                    if (this.parentModule == 'RI') {
                        serialMasterRecord.modLinkTransactSn = this.selectedLetters[j].riTransactSn;
                        serialMasterRecord.modLinkFrom = this.parentModule;
                    }
                    serialMaster.push(serialMasterRecord);
                }
            }
        } else {
            for (let j = 0; j < this.serialList.length; j++) {
                let serialMasterRecord : SerialMasterRecordType = {
                    "businessUnit": this.userData.businessUnit,
                    "quantity":     this.serialList[j].qtySn ? this.serialList[j].qtySn : 1,
                    "serialNumber": this.serialList[j].sn,
                    "dateCode":     this.serialList[j].dateCode,
                    "heatCode":     this.serialList[j].heatCode,
                    "lotCode":      this.serialList[j].lotCode,
                    "traceCode":    this.serialList[j].traceCode,
                };
                if (this.parentModule == 'RI') {
                    serialMasterRecord.modLinkTransactSn = this.serialList[j].riTransactSn;
                    serialMasterRecord.modLinkFrom = this.parentModule;
                }
                serialMaster.push(serialMasterRecord);
            }
        }
        return serialMaster;
    }

    handleCreatedNcRecord(ncRecord : Nonconform ) : void {
        this.ncLineList = [];
        for (let j = 0; j < this.parentLines.length; j++) {
            if (this.selectLinesNotSerialNumbers ||
                (this.selectedLetters[0] && this.parentLines[j][this.letterFieldName] == this.selectedLetters[0][this.letterFieldName])) {
                this.ncLineList.push(this.getNcLineItem(ncRecord.ncsn, j, this.userData.businessUnit,
                    this.parentLines[j].processCode, this.parentLines[j].defectLocation, this.parentLines[j].defectCode,
                    this.parentLines[j].ncDesc, this.parentLines[j].ncInvestigation));
            }
        }
        if (this.ncLineList.length > 0) {
            let param_B: NclineListDTO = {
                "ncLineList":   this.ncLineList,
                "ncsn":         ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            this.angularDataService.saveNcDiscrepancy(param_B).pipe(map(response => response.body))
                .subscribe(data1 => {
                    let message = data1.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.lang[message] ? this.lang[message] : message;
                        }
                        this.showWarningMessage(this.warningMessage);
                    } else {
                        if(this.createLinkedNcCallback) {
                            this.createLinkedNcCallback.emit({ncRecord: ncRecord, selectedLetters: this.selectedLetters});
                        }
                    }
                });
        } else {
            if(this.createLinkedNcCallback) {
                this.createLinkedNcCallback.emit({ncRecord: ncRecord, selectedLetters: this.selectedLetters});
            }
        }
    }

    getNcTypeListGridConfigs() : TipGridConfig<NcTypeExtDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncTypeGridContainerLinkedNc);
        gridConfig.columns = this.getNcTypeListGridColumns(this.lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, false);
                if (gridDoubleClick(e)) {
                    this.selectedNcType();
                }
            }
        };
        return gridConfig;
    }

    getNcTypeListGridColumns(lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang['NC_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang['NC_TYPE_DESCRIPTION']
            }
        ];
        return columns;
    }

    getNcLineItem(ncsn, currentNumber, businessUnit, processCode, defectLocation, defectCode, ncDesc, ncInvestigation) {
        return {
            "attachmentGrp": 0,
            "attachmentGrpInvestigation": 0,
            "businessUnit": businessUnit,
            "canumber": "",
            "causeCode": "",
            "causeCodeDescription": "",
            "childDocNcsn": 0,
            "complainCode": "",
            "defectCode": defectCode ? defectCode : '',
            "defectCodeDescription": "",
            "defectLocation": defectLocation ? defectLocation : '',
            "defectQty": 0,
            "detailTaskPlanReq": "F",
            "dispPn": "",
            "dispPnSn": "",
            "disposition": "",
            "investigationMtsn": 0,
            "isAttachmentRevised": "F",
            "isInvestAttachmentRevised": "F",
            "isInvestTextRevised": ncInvestigation ? 'T' : 'F',
            "isLetterDeleted": "F",
            "isPopupRevised": "F",
            "isTextRevised": ncDesc ? 'T' : 'F',
            "lineQty": 0,
            "loginid": null,
            "modLinkFrom": null,
            "modLinkSn": 0,
            "ncDesc": ncDesc ? ncDesc : '',
            "ncInvestigation": ncInvestigation ? ncInvestigation : '',
            "ncLetter": this.getLetterFromNumber(currentNumber),
            "ncLetterOrd": 0,
            "nclineMtsn": 0,
            "ncsn": ncsn,
            "ndate": null,
            "popupComplete": "F",
            "preDispCodeDescription": "",
            "processCode": processCode ? processCode : '',
            "processCodeDescription": "",
            "referenceDesignator": null,
            "revision": 1
        };
    }

    getLetterDataGridColumns (lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'sn',
                "caption":   lang['SERIAL_NUMBER']
            }
        ];
        return columns;
    }

    getLetterFromNumber(currentNumber: number) : string {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    goToState(url: string, params) : void {
        if (url) {
            this.uiRouter.stateService.go(url, params);
        }
    }

    showWarningMessage(msg) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), new Enums().MESSAGE_DIALOG_BOX.OK)
    }

    getVariMessage( keyFori18nTranslation) : string {
        let vari = this.lang;
        /** Trim the key first and then
         * if it exists in property file return value  else return key
         **/
        let translatedi18nPropertyValue = "";
        if (keyFori18nTranslation) {
            translatedi18nPropertyValue = keyFori18nTranslation.trim();
            if (vari[translatedi18nPropertyValue]) {
                translatedi18nPropertyValue = vari[translatedi18nPropertyValue];
            }
        }
        return translatedi18nPropertyValue;
    }
}
