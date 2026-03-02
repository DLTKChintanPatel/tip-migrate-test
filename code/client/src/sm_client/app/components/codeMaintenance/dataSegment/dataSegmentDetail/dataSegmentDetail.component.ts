'use strict'

import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DataSegmentDetailService } from './dataSegmentDetail.service';
import { CustomElementDTOExtendedType, DataSegmentDomain, SfeSpcDataEntryUpdateRequestDTOExtendedType } from '../dataSegment.domain';
import { CleanUpEvents } from '../../../baseComponent.controller';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { DataSegmentCommonController } from '../dataSegmentCommon.controller';
import { DataSegmentService } from '../dataSegment.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GetInventoryRecordForTransactionOutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutRequestDTO.model';
import { TCMInventoryRecordDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventoryRecordDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { SfeSpcDataEntryUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeSpcDataEntryUpdateRequestDTO.model';
import { CustomElementCreateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementCreateRequestDTO.model';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { CustomElementAuditTrailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementAuditTrailRequestDTO.model';
import { FindCustomElementsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findCustomElementsRequestDTO.model';
import { GetCustomElementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getCustomElementRequestDTO.model';
import dxDataGrid, { Column } from 'devextreme/ui/data_grid';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { AssetFamilyFindFormComponent, AssetFamilyFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { InventoryItemNumberFindFormComponent, InventoryItemNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxTextBoxModule } from 'devextreme-angular';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'data-segment-detail',
    templateUrl: './dataSegmentDetail.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        DxTextBoxModule,
        GridComponent,
        AssetNumberFindFormComponent,
        AssetFamilyFindFormComponent,
        InventoryItemNumberFindFormComponent,
        TipQaUiComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class DataSegmentDetail extends DataSegmentCommonController implements OnInit, OnDestroy, AfterViewInit {
    currentInvItemNumberSelectedRecord: TCMInventoryRecordDTO;
    customDataCalcGridInstance: dxDataGrid<any, any>;
    customDataCaptureView: TipQaUiElement[] = [];
    dataSegmentDetailService: DataSegmentDetailService;
    dataSegmentHistoryData: CustomElementDTO[];
    dataSegmentService: DataSegmentService;
    domain: DataSegmentDomain;
    filteredReceiverIntefaceFieldList: string[];
    findFormLoaded: any;
    messageDialogBoxService: MessageDialogBoxService;
    methods: string[];
    methodDesc: string;
    methodDescs: { '%': any; 'F': any; };
    newRecordAssetGroupsGridRowId: number;
    nextTimeLapseId: number;
    numOfCurrentCustomRows: number;
    oldSegmentStyle: string;
    pieceSegmentTypeList: { id: string; name: any; }[];
    previousAssetInputType: string;
    receiverIntefaceFieldList: string[];
    redirectToState: any;
    segmentRecord: SfeSpcDataEntryUpdateRequestDTOExtendedType = {};
    segmentTypeList: { id: string; name: any; }[];
    selectedElementType: { id: string; name: any; } = {id: "", "name": ""};
    duplicates: boolean = false;
    selectedTimeLapseIndex: number;
    submitData: {invItemNumber: string};
    timeLapseRowLookUp: CustomElementDTO[];
    timeLapseRowLookUpCount: number;
    toleranceValidationList: { id: string; name: any; }[]
    updatedRecordAssetRowIndex: number;
    dataSegmentTypeList: any[];
    vari: any[];
    segmentNameMaxLength: number;
    
    //* grid containers
    customDataCalcGridContainer: string;
    dataSegmentHistoryGridContainer: string;
    invItemNumberGridContainer: string;
    pieceLevelDataCaptureGridContainer: string;
    recordAssetGroupsGridContainer:string;
    timeLapseEventListGridConainer: string;

    //* grid components
    @ViewChild('customDataCalcGrid') customDataCalcGridComponent: GridComponent;
    @ViewChild('dataSegmentHistoryGrid') dataSegmentHistoryGridComponent: GridComponent;
    @ViewChild('invItemNumberGrid') invItemNumberGridComponent: GridComponent;
    @ViewChild('pieceLevelDataCaptureGrid') pieceLevelElementsGridComponent: GridComponent;
    @ViewChild('recordAssetGroupsGrid12') recordAssetGroupsGridComponent: GridComponent;
    @ViewChild('timeLapseEventListGrid') timeLapseEventListGridComponent: GridComponent;

    //* grid names
    customDataCalGridGenericName: string;
    dataSegmentHistoryGenericName: string;
    invItemNumberGridGenericName: string;
    pieceLevelElementsGridGenericName: string;
    recordAssetGroupsGridGenericName: string;
    timeLapseEventListGenericName: string;

    //* grid data
    invItemNumberGridData: TCMInventoryRecordDTO[];
    pieceLevelElementsGridData: any[];
    timeLapseEventListData: any[];

    //* grid configs
    customDataCalcGridConfig: TipGridConfig<any>;
    dataSegmentHistoryGridConfig: TipGridConfig<any>;
    invItemNumberGridConfig: TipGridConfig<any>;
    pieceLevelElementsGridConfig: TipGridConfig<any>;
    recordAssetGroupsGridConfig: TipGridConfig<any>;
    timeLapseEventListGridConfig: TipGridConfig<any>;

    //* grid helpers
    customDataCalGridHelper: GridHelper;
    dataSegmentHistoryGridHelper: GridHelper;
    invItemNumberGridHelper: GridHelper;
    pieceLevelElementsGridHelper: GridHelper;
    recordAssetGroupGridHelper: GridHelper;
    timeLapseEventListGridHelper: GridHelper;

    //* flags
    isCustomDataCalculation: boolean;
    editCustomDataRow: boolean;
    initializedAppliesTo: boolean;
    isFirstTimeLapseRow: boolean;
    isTimeLapseNewRow: boolean;
    isTimeLapseRowInsertEditing: boolean;
    gridCanEdit: boolean;
    newRecord: boolean;
    pieceLevelElementsGridCanEdit: boolean;
    readOnly: boolean;
    screenIsViewOnly: boolean;
    showRecordAssetGroupGrid: boolean;

    currentCustomGrid: any[];
    assetNumberGroupGrid: any[];
    assetFamilyGroupGrid: any[];
    previewElement: any;
    selectedElementId: any = {};
    updatedRecordAssetRow: any;
    sortableOptionsCustomDataCaptureView: any;
    segmentElementType: any;

    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(element);
    }

    assetFamilyFindFormComponent = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(element: AssetFamilyFindFormComponent) {
        this.assetFamilyFindFormComponent.componentSetter(element);
    }
    inventoryItemNumberFindFormComponent = new LazyLoadedChildHelper<InventoryItemNumberFindFormComponent>();
    @ViewChild(InventoryItemNumberFindFormComponent) set inventoryItemNumberFindFormInit(element: InventoryItemNumberFindFormComponent) {
        this.inventoryItemNumberFindFormComponent.componentSetter(element);
    }

    constructor(dataSegmentDetailService: DataSegmentDetailService, dataSegmentDomain: DataSegmentDomain, dataSegmentService: DataSegmentService, tipSharedService: TipSharedService, router: Router) {
        super('dataSegmentDetail', tipSharedService, dataSegmentDomain, router);
        super.activate();

        this.dataSegmentDetailService = dataSegmentDetailService;
        this.dataSegmentService = dataSegmentService;
        this.domain = dataSegmentDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=>{
            this.vari = this.angularDataService.returnLanguage();
            this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        });
        this.subscribeToEventQueueService(this.domain, 'SEGMENT_RECORD_CHANGED', ()=>{
            this.configureGrids();
            this.loadData();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', ()=>{
            if(this.isValidCustomElement()) {
                this.addCustomElement();
            }
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', ()=>{
            this.cancelChanges();
        });
        this.subscribeToEventQueueService(this.domain, 'CREATE_SEGMENT', ()=>{
            this.initNew();
        });

        this.initializeVariables();
        this.loadData();
        this.filterSegmentTypeList();
        if(this.navigationService.getCurrentParams()['initNew']){
            this.initNew();
        }

        this.segmentNameMaxLength = 40;
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.dataSegmentHistoryGridHelper   = new GridHelper(this.angularDataService, this.dataSegmentHistoryGridContainer, this.dataSegmentHistoryGenericName, this.dataSegmentHistoryGridComponent.getGridInstance());
        this.configureGrids();
    }
    
    configureGrids(): void {
        this.customDataCalGridHelper = new GridHelper(this.angularDataService, this.customDataCalcGridContainer, this.customDataCalGridGenericName, this.customDataCalcGridComponent.getGridInstance());
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig();
        if(this.invItemNumberGridHelper){
            this.invItemNumberGridHelper        = new GridHelper(this.angularDataService, this.invItemNumberGridContainer, this.invItemNumberGridGenericName, this.invItemNumberGridComponent.getGridInstance());
            this.invItemNumberGridConfig = this.getListInvItemNumberGridConfig(this);
        }
        if(this.pieceLevelElementsGridHelper){
            this.pieceLevelElementsGridHelper   = new GridHelper(this.angularDataService, this.pieceLevelDataCaptureGridContainer, this.pieceLevelElementsGridGenericName, this.pieceLevelElementsGridComponent.getGridInstance());
        }
        this.recordAssetGroupGridHelper = new GridHelper(this.angularDataService, this.recordAssetGroupsGridContainer, this.recordAssetGroupsGridGenericName, this.recordAssetGroupsGridComponent.getGridInstance());
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
        if(this.timeLapseEventListGridHelper){
            this.timeLapseEventListGridHelper   = new GridHelper(this.angularDataService, this.timeLapseEventListGridConainer, this.timeLapseEventListGenericName, this.timeLapseEventListGridComponent.getGridInstance());
        }

        this.loadTimeLapseEventListGrid();
    }

    initializeVariables(){
        this.customDataCalcGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_CUSTOM_DATA_GRID_CONTAINER;
        this.customDataCalGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_CUSTOM_DATA_GENERIC_NAME;
        this.editCustomDataRow = false;
        this.dataSegmentHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_HISTORY_GRID_CONTAINER;
        this.dataSegmentHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_HISTORY_GENERIC_NAME;
        this.invItemNumberGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_INVENTORY_GRID_CONTAINER;
        this.invItemNumberGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME;
        this.invItemNumberGridData = [];
        this.currentInvItemNumberSelectedRecord = {};
        this.pieceLevelDataCaptureGridContainer = "pieceLevelDataCaptureGridContainer";
        this.recordAssetGroupsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER;
        this.recordAssetGroupsGridGenericName =  GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER;
        this.timeLapseEventListGridConainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        this.timeLapseEventListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GENERIC_NAME;
        this.timeLapseEventListData = [];
        
        this.submitData = { invItemNumber: '' };
        this.methods = [ '%', 'F' ];
        this.receiverIntefaceFieldList = [ 'CUSTOM1', 'CUSTOM2', 'CUSTOM3' ];
        this.toleranceValidationList = this.getToleranceValidationList();
        this.filteredReceiverIntefaceFieldList = lodash.cloneDeep(this.receiverIntefaceFieldList);
        this.methodDescs = { '%': this.vari[0].PERCENTAGE, 'F': this.vari[0].FIXED_SIZE };
        this.methodDesc = '';
        this.initializedAppliesTo = false;
        this.findFormLoaded = {
            tipInventoryItemNumberFindForm: false,
            tipAssetNumberFindForm: false,
            tipAssetFamilyFindForm: false
        };
        this.pieceSegmentTypeList = this.dataSegmentService.getPieceSegmentTypeList(this.vari[0]);
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.redirectToState = this.navigationService.getCurrentParams()['redirectToState'];
        this.newRecord = false;
        this.isFirstTimeLapseRow = true;
        this.nextTimeLapseId = 1;
        this.isTimeLapseRowInsertEditing = false;
        this.oldSegmentStyle = null;
        this.domain.disableNavigation = false;
        this.domain.disableReactivate = false;
        this.sortableOptionsCustomDataCaptureView = { //! this is the only usage. is it necessary?
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true
        };
    }

    cleanup(eventType: CleanUpEvents, event: any): boolean  {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (!this.domain.saveDataDisable || this.editCustomDataRow) {
                    // event.preventDefault();
                    doLogout = false;
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    showModal('#warningModal');
                }
                // doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.addCustomElement();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    showWarningMessage(msg: any, decision: any) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    methodChanged() {
        this.methodDesc = this.segmentRecord && this.segmentRecord.method && this.methodDescs[this.segmentRecord.method] ? this.methodDescs[this.segmentRecord.method] : '';
    }

    getToleranceValidationList() {
        return [
            {
                'id':   'N',
                'name': this.vari[0].N_NO_VALIDATION_WARNING
            },
            {
                'id':   'M',
                'name': this.vari[0].M_MESSAGE_WARNING
            },
            {
                'id':   'P',
                'name': this.vari[0].P_PREVENT_COMPLETION_WITHOUT_OVERRIDE
            }
        ];
    }

    loadData() {
        this.newRecord = false;
        if (this.domain.currentSelectedDataSegment) {
            this.segmentRecord = lodash.cloneDeep(this.domain.currentSelectedDataSegment);
            let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
            let segmentType = segmentTypeList.find( x => x.id === this.segmentRecord.elementType );
            this.domain.elementType = segmentType ? segmentType.name : this.segmentRecord.elementType;
            this.domain.label = this.segmentRecord.label;
            this.selectedElementType = this.segmentTypeList.find(x => x.id === this.segmentRecord.elementType);
            if (!this.selectedElementType) {
                this.selectedElementType = { id: "", name: "" };
            }
            
            //*Convert String to JSON object
            if (this.segmentRecord.attributes) {
                let lData = JSON.parse(this.segmentRecord.attributes);
                if (this.selectedElementType.id == 'timeLapseEvent') {
                    this.loadTimeLapseGridData(lData);
                } else {
                    for (var key in lData) {
                        this.segmentRecord[key] = lData[key];
                    }
                }
            }
            this.segmentRecord.appliesToOperation = ((this.domain.currentSelectedDataSegment.appliesToOperation == true || this.domain.currentSelectedDataSegment.appliesToOperation == 'T') ? true : false);
            this.segmentRecord.appliesToAM = ((this.domain.currentSelectedDataSegment.appliesToAM == true || this.domain.currentSelectedDataSegment.appliesToAM == 'T') ? true : false);
            this.segmentRecord.appliesToDM = ((this.domain.currentSelectedDataSegment.appliesToDM == true || this.domain.currentSelectedDataSegment.appliesToDM == 'T') ? true : false);
            this.segmentRecord.appliesToGT = ((this.domain.currentSelectedDataSegment.appliesToGT == true || this.domain.currentSelectedDataSegment.appliesToGT == 'T') ? true : false);
            this.segmentRecord.appliesToSN = ((this.domain.currentSelectedDataSegment.appliesToSN == true || this.domain.currentSelectedDataSegment.appliesToSN == 'T') ? true : false);
            this.segmentRecord.appliesToCA = ((this.domain.currentSelectedDataSegment.appliesToCA == true || this.domain.currentSelectedDataSegment.appliesToCA == 'T') ? true : false);
            this.segmentRecord.appliesToNC = ((this.domain.currentSelectedDataSegment.appliesToNC == true || this.domain.currentSelectedDataSegment.appliesToNC == 'T') ? true : false);
            this.segmentRecord.appliesToCH = ((this.domain.currentSelectedDataSegment.appliesToCH == true || this.domain.currentSelectedDataSegment.appliesToCH == 'T') ? true : false);
            this.segmentRecord.appliesToRI = ((this.domain.currentSelectedDataSegment.appliesToRI == true || this.domain.currentSelectedDataSegment.appliesToRI == 'T') ? true : false);
            this.segmentRecord.appliesToIP = ((this.domain.currentSelectedDataSegment.appliesToIP == true || this.domain.currentSelectedDataSegment.appliesToIP == 'T') ? true : false);
            this.segmentRecord.appliesToSR = ((this.domain.currentSelectedDataSegment.appliesToSR == true || this.domain.currentSelectedDataSegment.appliesToSR == 'T') ? true : false);
            this.segmentRecord.appliesToAPQ = ((this.domain.currentSelectedDataSegment.appliesToAPQ == true || this.domain.currentSelectedDataSegment.appliesToAPQ == 'T') ? true : false);
            this.segmentRecord.appliesToRSK = ((this.domain.currentSelectedDataSegment.appliesToRSK == true || this.domain.currentSelectedDataSegment.appliesToRSK == 'T') ? true : false);
            this.segmentRecord.appliesToFME = ((this.domain.currentSelectedDataSegment.appliesToFME == true || this.domain.currentSelectedDataSegment.appliesToFME == 'T') ? true : false);
            this.segmentRecord.appliesToCM = ((this.domain.currentSelectedDataSegment.appliesToCM == true || this.domain.currentSelectedDataSegment.appliesToCM == 'T') ? true : false);
            this.segmentRecord.appliesToFleetManagement = ((this.domain.currentSelectedDataSegment.appliesToFleetManagement == true || this.domain.currentSelectedDataSegment.appliesToFleetManagement == 'T') ? true : false);
            this.segmentRecord.radioGroupOptions = this.segmentRecord.radioGroupOptions && this.segmentRecord.radioGroupOptions.length > 0 ? this.segmentRecord.radioGroupOptions : "";
            this.segmentRecord.dropDownOptions = this.segmentRecord.dropdownselection && this.segmentRecord.dropdownselection.length > 0 ? this.segmentRecord.dropdownselection : "";
            
            if (this.segmentRecord.elementType == "customDataCalculation") {
                this.domain.customDataCalcGridData = this.segmentRecord.customGrid ? this.segmentRecord.customGrid : [];
                this.numOfCurrentCustomRows = this.domain.customDataCalcGridData.length;
                this.currentCustomGrid = lodash.cloneDeep(this.domain.customDataCalcGridData);
            } else if (this.segmentRecord.elementType == 'recordAsset') {
                this.setAssetInputLabel();
                if (this.showRecordAssetGroupGrid) {
                    this.updatedRecordAssetRowIndex = -1;
                    this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
                    this.domain.recordAssetGroupsGridData = this.segmentRecord.recordAssetGroupsGrid ? this.segmentRecord.recordAssetGroupsGrid : [];
                    if (this.segmentRecord.assetInputType === "assetNumber") {
                        this.assetNumberGroupGrid = this.domain.recordAssetGroupsGridData;
                        this.assetFamilyGroupGrid = [];
                    } else if (this.segmentRecord.assetInputType === "assetFamily") {
                        this.assetFamilyGroupGrid = this.domain.recordAssetGroupsGridData;
                        this.assetNumberGroupGrid = [];
                    }
                    this.previousAssetInputType = this.segmentRecord.assetInputType;
                    if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                        this.findNewRecordAssetGroupRowId();
                    } else {
                        this.newRecordAssetGroupsGridRowId = 1;
                    }
                }
            }
            this.updatePreviewElement();
            this.methodChanged();
            this.oldSegmentStyle = this.segmentRecord.segmentStyle;
        } else {
            this.segmentRecord = {};
            this.oldSegmentStyle = null;
        }
        this.setUserAccess();
    }

    initNew() {
        this.domain.elementType = "";
        this.selectedElementType = { id: "", name: "" };
        this.domain.label = "";
        this.segmentRecord = {};
        this.segmentRecord.guiElementsPk = 0;
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.radioGroupOptions = "";
        this.segmentRecord.dropDownOptions = "";
        this.segmentRecord.mruCapable = "F";
        this.segmentRecord.appliesToOperation = false;
        this.segmentRecord.appliesToAM = false;
        this.segmentRecord.appliesToDM = false;
        this.segmentRecord.appliesToGT = false;
        this.segmentRecord.appliesToSN = false;
        this.segmentRecord.appliesToCA = false;
        this.segmentRecord.appliesToNC = false;
        this.segmentRecord.appliesToCH = false;
        this.segmentRecord.appliesToRI = false;
        this.segmentRecord.appliesToIP = false;
        this.segmentRecord.appliesToSR = false;
        this.segmentRecord.appliesToAPQ = false;
        this.segmentRecord.appliesToRSK = false;
        this.segmentRecord.appliesToFME = false;
        this.segmentRecord.appliesToCM = false;
        this.segmentRecord.appliesToFleetManagement = false;
        this.segmentRecord.machineCapable = "F";
        this.segmentRecord.machineDataRetrievalMethod = "S";
        this.segmentRecord.dataCaptureLevel = "O";
        this.segmentRecord.toleranceValidation = "N";
        this.segmentRecord.segmentStyle = "F";
        this.segmentRecord.segmentStyleFormData = "O";
        this.segmentRecord.segmentStyleHours = "F";
        this.segmentRecord.segmentStyleUse = "F";
        this.screenIsViewOnly = false;
        this.newRecord = true;
        this.isFirstTimeLapseRow = true;
        this.nextTimeLapseId = 1;
        this.isTimeLapseRowInsertEditing = false;
        this.domain.saveDataDisable = false;
        this.timeLapseEventListData = [];
        this.customDataCaptureView = [];
        this.domain.customDataCalcGridData = [];
        this.currentCustomGrid = lodash.cloneDeep(this.domain.customDataCalcGridData);
        this.numOfCurrentCustomRows = this.domain.customDataCalcGridData.length;
        this.dataModified();
        this.initializeAppliesTo();
        this.segmentNameMaxLength = 40;
    }

    filterSegmentTypeList() {
        if (this.segmentRecord) {
            let sortedSegmentTypeList: { id: string; name: any; }[] = [];
            if ((this.segmentRecord.appliesToOperation == 'T' || this.segmentRecord.appliesToOperation == true) &&
                    (this.segmentRecord.appliesToAM == false || this.segmentRecord.appliesToAM != 'T') &&
                    (this.segmentRecord.appliesToDM == false || this.segmentRecord.appliesToDM != 'T') &&
                    (this.segmentRecord.appliesToGT == false || this.segmentRecord.appliesToGT != 'T') &&
                    (this.segmentRecord.appliesToSN == false || this.segmentRecord.appliesToSN != 'T') &&
                    (this.segmentRecord.appliesToCA == false || this.segmentRecord.appliesToCA != 'T') &&
                    (this.segmentRecord.appliesToNC == false || this.segmentRecord.appliesToNC != 'T') &&
                    (this.segmentRecord.appliesToRI == false || this.segmentRecord.appliesToRI != 'T') &&
                    (this.segmentRecord.appliesToIP == false || this.segmentRecord.appliesToIP != 'T') &&
                    (this.segmentRecord.appliesToCH == false || this.segmentRecord.appliesToCH != 'T') &&
                    (this.segmentRecord.appliesToSR == false || this.segmentRecord.appliesToSR != 'T') &&
                    (this.segmentRecord.appliesToAPQ == false || this.segmentRecord.appliesToAPQ != 'T') &&
                    (this.segmentRecord.appliesToRSK == false || this.segmentRecord.appliesToRSK != 'T') &&
                    (this.segmentRecord.appliesToFME == false || this.segmentRecord.appliesToFME != 'T') &&
                    (this.segmentRecord.appliesToCM == false || this.segmentRecord.appliesToCM != 'T') &&
                    (this.segmentRecord.appliesToFleetManagement == false || this.segmentRecord.appliesToFleetManagement != 'T')) {
                if (this.segmentRecord.dataCaptureLevel == 'P') {
                    sortedSegmentTypeList = this.pieceSegmentTypeList.slice();
                } else {
                    sortedSegmentTypeList = this.segmentTypeList.filter(segmentType => segmentType.id !== 'receiverInterface');
                }
            } else {
                sortedSegmentTypeList = this.segmentTypeList.filter(segmentType => segmentType.id != 'spcDataEntry' && segmentType.id != 'customDataCalculation'
                    && segmentType.id != 'timeLapseEvent' && segmentType.id != 'timeControlled' && segmentType.id != "recordAsset");
            }
            if (this.segmentRecord.appliesToFleetManagement == 'T' || this.segmentRecord.appliesToFleetManagement == true) {
                sortedSegmentTypeList = sortedSegmentTypeList.filter(segmentType => segmentType.id != 'sectionHeader');
            }
            if (!this.segmentRecord.appliesToNC && !this.segmentRecord.appliesToRI) {
                sortedSegmentTypeList = sortedSegmentTypeList.filter(segmentType => segmentType.id !== 'receiverInterface');
            }
            this.dataSegmentTypeList = sortedSegmentTypeList.sort((a, b) => (a.name > b.name) ? 1 : -1);
        }
    }

    isSegmentStyleDisabled () {
        switch (this.selectedElementType?.id) {
            case 'checkbox':
            case 'date':
            case 'datetimewithstamp':
            case 'textarea':
            case 'attachmentbarWithTextarea':
            case 'dropdown':
            case 'timeControlled':
            case 'radiogroup':
            case 'timeLapseEvent':
            case 'spcDataEntry':
            case 'customDataCalculation':
            case 'recordAsset':
            case 'receiverInterface':
            case 'sectionHeader':
                return true;
            default:
                return false;
        }
    }

    setUserAccess() {
        this.screenIsViewOnly = true;
        if (this.segmentRecord && !lodash.isEqual(this.segmentRecord, {})) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
            if (this.segmentRecord.rstatus == 'I') {
                this.screenIsViewOnly = true;
            }
        }
        this.gridCanEdit = !this.domain.viewOnly || !this.screenIsViewOnly;
        this.domain.saveDataDisable = true;
    }

    updatePreviewElement() {
        if (this.selectedElementType) {
            this.customDataCaptureView = [];
            this.previewElement = lodash.cloneDeep(this.segmentRecord);
            this.previewElement.elementType = this.selectedElementType.id;

            // Use defaultSegmentLabel for preview if populated, otherwise use label
            if (this.previewElement.defaultSegmentLabel) {
                this.previewElement.label = this.previewElement.defaultSegmentLabel;
            }

            if (this.previewElement.elementType == 'radiogroup') {
                this.prepareRadioOptionsForPreview();
            }
            if (this.selectedElementType.id == "customDataCalculation") {
                this.isCustomDataCalculation = true;
            } else {
                this.isCustomDataCalculation = false;
            }

            if (this.previewElement.elementType === 'input' || this.previewElement.elementType === 'number' ) {
                this.previewElement.isMachineCapable = this.previewElement.machineCapable == 'T';
            }
            if (this.newRecord == true) {
                this.initializeAppliesTo();
            }
            this.previewElement.isReadOnly = true;
            this.previewElement.isVisible = true;
            this.previewElement.canDelete = false;
            if (this.previewElement.elementType === 'timeControlled') {
                this.previewElement.width = 'col-xs-12 col-sm-12 col-md-12';
            }
            if (this.previewElement.elementType == 'attachmentbarWithTextarea') {
                this.previewElement.attachmentSettings = this.getAttachmentSettings();
            } else if (this.previewElement.elementType == "receiverInterface" && !this.newRecord) {
                this.filteredReceiverIntefaceFieldList = lodash.cloneDeep(this.receiverIntefaceFieldList);
            }
            if (this.previewElement.elementType == 'recordAsset') {
                let subElements = [];
                if (this.showRecordAssetGroupGrid && this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                    let groupNames = [];
                    let groupsToShow = [];
                    this.domain.recordAssetGroupsGridData.forEach(record => {
                        if (!groupNames.includes(record.groupName)) {
                            groupNames.push(record.groupName);
                            groupsToShow.push(record);
                        }
                    });
                    for (let i = 0; i < groupsToShow.length; i++) {
                        let elem = lodash.cloneDeep(this.previewElement);
                        elem.required = groupsToShow[i].isRequired == 'T';
                        elem.drawRedBorder = elem.required;
                        let label;
                        if (this.segmentRecord.assetInputType == 'assetNumber') {
                            label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
                        } else if (this.segmentRecord.assetInputType == 'assetFamily') {
                            label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
                        }
                        elem.label = label.replace('%1%', groupsToShow[i].groupName ?  groupsToShow[i].groupName : '');
                        elem.id = this.previewElement.id + "" + i;
                        subElements.push(elem);
                    }
                } else if (this.segmentRecord.assetInputType == "undefined") {
                    let elem = lodash.cloneDeep(this.previewElement);
                    subElements.push(elem);
                }
                this.previewElement.subElements = subElements;
            }
            if(isNullOrUndefined(this.previewElement.dataSource)){
                this.previewElement.dataSource = {};
            }
            this.customDataCaptureView.push(this.previewElement);
            this.loadPieceLevelDataCaptureGrid();
        } else {
            this.customDataCaptureView = [];
            this.previewElement = {};
            this.previewElement.elementType = null;
            this.isCustomDataCalculation = false;
            this.previewElement.isReadOnly = true;
            this.previewElement.isVisible = false;
            this.previewElement.canDelete = false;
            if(isNullOrUndefined(this.previewElement.dataSource)){
                this.previewElement.dataSource = {};
            }
            this.customDataCaptureView.push(this.previewElement);
            this.loadPieceLevelDataCaptureGrid();
        }
    }

    segmentNameLostFocus() {
        //* push the new segment to the lookup
        if (this.timeLapseRowLookUp[this.timeLapseRowLookUpCount]) {
            this.timeLapseRowLookUp[this.timeLapseRowLookUpCount].label = this.segmentRecord.label;
        } else {
            this.timeLapseRowLookUp[this.timeLapseRowLookUpCount] = {
                "guiElementsPk" : -1,
                "label"         : this.segmentRecord.label,
                "elementType"   : "timeLapseEvent"
            };
        }
        if (this.timeLapseEventListData && this.timeLapseEventListData.length > 1) {
            this.saveTimeLapseGridChanges(true).always(() => {
                this.timeLapseEventListGridComponent.getGridInstance().refresh();
            });
        }

        // WR-2329766-JMW-0001.02: Auto-populate Default Segment Label on new record
        if (this.newRecord && this.segmentRecord.label && !this.segmentRecord.defaultSegmentLabel) {
            this.segmentRecord.defaultSegmentLabel = this.segmentRecord.label;
        }
    }

    defaultSegmentStyle () {
        this.segmentRecord.segmentStyle = 'F';
        this.segmentRecord.segmentStyleFormData = 'O';
        this.segmentRecord.segmentStyleHours = 'F';
        this.segmentRecord.segmentStyleUse = 'F';
    }

    segmentStyleChanged() {
        setTimeout(() => {
            if (this.segmentRecord.segmentStyle != this.oldSegmentStyle) {
                this.segmentRecord.segmentStyleFormData = 'O';
                this.segmentRecord.segmentStyleHours = 'F';
                this.segmentRecord.segmentStyleUse = 'F';
                this.oldSegmentStyle = this.segmentRecord.segmentStyle;
            }
        }, 0);
    }

    initializeAppliesTo() {
        if (this.selectedElementType && this.selectedElementType.id == "customDataCalculation") {
            this.segmentRecord.appliesToOperation = true;
        } else if (!this.initializedAppliesTo) {
            this.segmentRecord.appliesToOperation = false;
            this.segmentRecord.appliesToAM = false;
            this.segmentRecord.appliesToDM = false;
            this.segmentRecord.appliesToGT = false;
            this.segmentRecord.appliesToSN = false;
            this.segmentRecord.appliesToCA = false;
            this.segmentRecord.appliesToNC = false;
            this.segmentRecord.appliesToCH = false;
            this.segmentRecord.appliesToRI = false;
            this.segmentRecord.appliesToIP = false;
            this.segmentRecord.appliesToSR = false;
            this.segmentRecord.appliesToAPQ = false;
            this.segmentRecord.appliesToRSK = false;
            this.segmentRecord.appliesToFME = false;
            this.segmentRecord.appliesToCM = false;
            this.segmentRecord.appliesToFleetManagement = false;
        }
        this.initializedAppliesTo = true;
    }

    isAppliesToSelected () {
        return this.segmentRecord &&
                ((this.segmentRecord.appliesToAM != 'F' && this.segmentRecord.appliesToAM != false) ||
                 (this.segmentRecord.appliesToCA != 'F' && this.segmentRecord.appliesToCA != false) ||
                 (this.segmentRecord.appliesToCH != 'F' && this.segmentRecord.appliesToCH != false) ||
                 (this.segmentRecord.appliesToDM != 'F' && this.segmentRecord.appliesToDM != false) ||
                 (this.segmentRecord.appliesToGT != 'F' && this.segmentRecord.appliesToGT != false) ||
                 (this.segmentRecord.appliesToIP != 'F' && this.segmentRecord.appliesToIP != false) ||
                 (this.segmentRecord.appliesToNC != 'F' && this.segmentRecord.appliesToNC != false) ||
                 (this.segmentRecord.appliesToOperation != 'F' && this.segmentRecord.appliesToOperation != false) ||
                 (this.segmentRecord.appliesToRI != 'F' && this.segmentRecord.appliesToRI != false) ||
                 (this.segmentRecord.appliesToSN != 'F' && this.segmentRecord.appliesToSN != false) ||
                 (this.segmentRecord.appliesToSR != 'F' && this.segmentRecord.appliesToSR != false) ||
                 (this.segmentRecord.appliesToAPQ != 'F' && this.segmentRecord.appliesToAPQ != false) ||
                 (this.segmentRecord.appliesToRSK != 'F' && this.segmentRecord.appliesToRSK != false) ||
                 (this.segmentRecord.appliesToFME != 'F' && this.segmentRecord.appliesToFME != false) ||
                 (this.segmentRecord.appliesToCM != 'F' && this.segmentRecord.appliesToCM != false) ||
                 (this.segmentRecord.appliesToFleetManagement != 'F' && this.segmentRecord.appliesToFleetManagement != false));
    }

    isNotAppliesToOperation () {
        return this.segmentRecord &&
                ((this.segmentRecord.appliesToAM != 'F' && this.segmentRecord.appliesToAM != false) ||
                 (this.segmentRecord.appliesToCA != 'F' && this.segmentRecord.appliesToCA != false) ||
                 (this.segmentRecord.appliesToCH != 'F' && this.segmentRecord.appliesToCH != false) ||
                 (this.segmentRecord.appliesToDM != 'F' && this.segmentRecord.appliesToDM != false) ||
                 (this.segmentRecord.appliesToGT != 'F' && this.segmentRecord.appliesToGT != false) ||
                 (this.segmentRecord.appliesToIP != 'F' && this.segmentRecord.appliesToIP != false) ||
                 (this.segmentRecord.appliesToNC != 'F' && this.segmentRecord.appliesToNC != false) ||
                 (this.segmentRecord.appliesToRI != 'F' && this.segmentRecord.appliesToRI != false) ||
                 (this.segmentRecord.appliesToSN != 'F' && this.segmentRecord.appliesToSN != false) ||
                 (this.segmentRecord.appliesToSR != 'F' && this.segmentRecord.appliesToSR != false) ||
                 (this.segmentRecord.appliesToAPQ != 'F' && this.segmentRecord.appliesToAPQ != false) ||
                 (this.segmentRecord.appliesToRSK != 'F' && this.segmentRecord.appliesToRSK != false) ||
                 (this.segmentRecord.appliesToFME != 'F' && this.segmentRecord.appliesToFME != false) ||
                 (this.segmentRecord.appliesToCM != 'F' && this.segmentRecord.appliesToCM != false) ||
                 (this.segmentRecord.appliesToFleetManagement != 'F' && this.segmentRecord.appliesToFleetManagement != false));
    }

    isNotFleetManagement () {
        return this.segmentRecord &&
                ((this.segmentRecord.appliesToAM != 'F' && this.segmentRecord.appliesToAM != false) ||
                 (this.segmentRecord.appliesToCA != 'F' && this.segmentRecord.appliesToCA != false) ||
                 (this.segmentRecord.appliesToCH != 'F' && this.segmentRecord.appliesToCH != false) ||
                 (this.segmentRecord.appliesToDM != 'F' && this.segmentRecord.appliesToDM != false) ||
                 (this.segmentRecord.appliesToGT != 'F' && this.segmentRecord.appliesToGT != false) ||
                 (this.segmentRecord.appliesToIP != 'F' && this.segmentRecord.appliesToIP != false) ||
                 (this.segmentRecord.appliesToNC != 'F' && this.segmentRecord.appliesToNC != false) ||
                 (this.segmentRecord.appliesToRI != 'F' && this.segmentRecord.appliesToRI != false) ||
                 (this.segmentRecord.appliesToSN != 'F' && this.segmentRecord.appliesToSN != false) ||
                 (this.segmentRecord.appliesToSR != 'F' && this.segmentRecord.appliesToSR != false) ||
                 (this.segmentRecord.appliesToAPQ != 'F' && this.segmentRecord.appliesToAPQ != false) ||
                 (this.segmentRecord.appliesToRSK != 'F' && this.segmentRecord.appliesToRSK != false) ||
                 (this.segmentRecord.appliesToFME != 'F' && this.segmentRecord.appliesToFME != false) ||
                 (this.segmentRecord.appliesToCM != 'F' && this.segmentRecord.appliesToCM != false) ||
                 (this.segmentRecord.appliesToOperation != 'F' && this.segmentRecord.appliesToOperation != false));
    }

    dataModified() {
        if (!this.isAppliesToSelected()) {
            this.segmentElementType = null;
        }
        this.domain.saveDataDisable = false;
        this.segmentRecord.dataCaptureLevel = (this.segmentRecord && this.selectedElementType && this.selectedElementType.id == 'customDataCalculation') ? 'O' : this.segmentRecord.dataCaptureLevel;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.filterSegmentTypeList();
    }

    setDfltMachineDataTestName() {
        if (this.segmentRecord && isNullOrEmpty(this.segmentRecord.machineDataTestName) && this.segmentRecord.machineCapable == "T") {
            this.segmentRecord.machineDataTestName = this.segmentRecord.label;
        }

        this.dataModified();
    }

    getAttachmentSettings() {
        let attachmentSetting: TipAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    updateDataSegmentGridListData(updatedSegmentRecord: CustomElementDTOExtendedType) {
        if (updatedSegmentRecord && this.domain.dataSegmentGridData && this.domain.dataSegmentGridData.length > 0) {
            for (var i = 0; i < this.domain.dataSegmentGridData.length; i++) {
                if (this.domain.dataSegmentGridData[i] && this.domain.dataSegmentGridData[i].elementId === updatedSegmentRecord.elementId) {
                    this.domain.dataSegmentGridData[i] = updatedSegmentRecord;
                    break;
                }
            }
        }
    }

    addCustomElement() {
        if (this.selectedElementType.id == 'spcDataEntry') {
            let newElement: SfeSpcDataEntryUpdateRequestDTO = {};
            newElement['moduleName'] = "SN"; //! property does not exist in the DTO
            newElement.guiElementsPk = this.segmentRecord.guiElementsPk;
            newElement.loginId = this.userData.loginId;
            newElement.elementType = this.selectedElementType.id;
            newElement.label = this.segmentRecord.label;
            newElement.machineCapable = this.segmentRecord.machineCapable;
            newElement.machineDataRetrievalMethod = this.segmentRecord.machineDataRetrievalMethod;
            newElement.machineDataDeviceId = this.segmentRecord.machineDataDeviceId;
            newElement.machineDataTestName = this.segmentRecord.machineDataTestName;
            newElement.dataCaptureLevel = this.segmentRecord.dataCaptureLevel;
            newElement.isVisible = true;
            newElement['canDelete'] = true; //! property does not exist in the DTO
            newElement.mruCapable = this.segmentRecord.mruCapable;
            newElement.appliesToOperation = ((this.segmentRecord.appliesToOperation == true || this.segmentRecord.appliesToOperation == 'T') ? 'T' : 'F');
            newElement.appliesToAM = ((this.segmentRecord.appliesToAM == true || this.segmentRecord.appliesToAM == 'T') ? 'T' : 'F');
            newElement.appliesToDM = ((this.segmentRecord.appliesToDM == true || this.segmentRecord.appliesToDM == 'T') ? 'T' : 'F');
            newElement.appliesToGT = ((this.segmentRecord.appliesToGT == true || this.segmentRecord.appliesToGT == 'T') ? 'T' : 'F');
            newElement.appliesToSN = ((this.segmentRecord.appliesToSN == true || this.segmentRecord.appliesToSN == 'T') ? 'T' : 'F');
            newElement.appliesToCA = ((this.segmentRecord.appliesToCA == true || this.segmentRecord.appliesToCA == 'T') ? 'T' : 'F');
            newElement.appliesToNC = ((this.segmentRecord.appliesToNC == true || this.segmentRecord.appliesToNC == 'T') ? 'T' : 'F');
            newElement.appliesToCH = ((this.segmentRecord.appliesToCH == true || this.segmentRecord.appliesToCH == 'T') ? 'T' : 'F');
            newElement.appliesToRI = ((this.segmentRecord.appliesToRI == true || this.segmentRecord.appliesToRI == 'T') ? 'T' : 'F');
            newElement.appliesToIP = ((this.segmentRecord.appliesToIP == true || this.segmentRecord.appliesToIP == 'T') ? 'T' : 'F');
            newElement.appliesToSR = ((this.segmentRecord.appliesToSR == true || this.segmentRecord.appliesToSR == 'T') ? 'T' : 'F');
            newElement.appliesToAPQ = ((this.segmentRecord.appliesToAPQ == true || this.segmentRecord.appliesToAPQ == 'T') ? 'T' : 'F');
            newElement.appliesToRSK = ((this.segmentRecord.appliesToRSK == true || this.segmentRecord.appliesToRSK == 'T') ? 'T' : 'F');
            newElement.appliesToFME = ((this.segmentRecord.appliesToFME == true || this.segmentRecord.appliesToFME == 'T') ? 'T' : 'F');
            newElement.appliesToCM = ((this.segmentRecord.appliesToCM == true || this.segmentRecord.appliesToCM == 'T') ? 'T' : 'F');
            newElement.appliesToFleetManagement = ((this.segmentRecord.appliesToFleetManagement == true || this.segmentRecord.appliesToFleetManagement == 'T') ? 'T' : 'F');
            newElement.segmentStyle = this.segmentRecord.segmentStyle;
            newElement.segmentStyleFormData = this.segmentRecord.segmentStyleFormData;
            newElement.segmentStyleHours = this.segmentRecord.segmentStyleHours;
            newElement.segmentStyleUse = this.segmentRecord.segmentStyleUse;

            newElement.toleranceValidation = this.segmentRecord.toleranceValidation;
            //* Prepare data to send to server-- start
            let params: SfeSpcDataEntryUpdateRequestDTO = lodash.cloneDeep(newElement);
            //* create clob---Start
            let customAttributes: any = {};
            customAttributes.minimum = this.segmentRecord.minimum;
            customAttributes.target = this.segmentRecord.target;
            customAttributes.maximum = this.segmentRecord.maximum;
            customAttributes.method = this.segmentRecord.method;
            customAttributes.units2 = this.segmentRecord.units2;
            customAttributes.sampleSize = this.segmentRecord.sampleSize;
            params.attributes = JSON.stringify(customAttributes);
            //* create clob---End
            params.businessUnit = this.userData.businessUnit;
            params.minimum = this.segmentRecord.minimum;
            params.target = this.segmentRecord.target;
            params.maximum = this.segmentRecord.maximum;
            params.method = this.segmentRecord.method;
            params.sampleSize = this.segmentRecord.sampleSize;
            params.units2 = this.segmentRecord.units2;
            params.isNew = this.newRecord;
            this.dataSegmentDetailService.updateSaveSfeSpcDataEntry(params).subscribe(data => {
                if ((data as any).message) {
                    this.messageDialogBoxService.show(this.getVariMessage((data as any).message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        if ((data as any).message == 'INVALID_SFE_CRIT_CODE') {
                            setTimeout(() => {
                                $('#label').trigger('focus');
                            }, 0);
                        } else if ((data as any).message == 'INVALID_MINIMUM') {
                            setTimeout(() => {
                                $('#spcMinimum').trigger('focus');
                            }, 0);
                        } else if ((data as any).message == 'INVALID_TARGET') {
                            setTimeout(() => {
                                $('#spcTarget').trigger('focus');
                            }, 0);
                        } else if ((data as any).message == 'INVALID_MAXIMUM') {
                            setTimeout(() => {
                                $('#spcMaximum').trigger('focus');
                            }, 0);
                        } else if ((data as any).message == 'INVALID_SAMPLE_SIZE') {
                            setTimeout(() => {
                                $('#spcSampleSize').trigger('focus');
                            }, 0);
                        }
                    });
                } else {
                    if (data.element) {
                        this.segmentRecord.guiElementsPk = data.element.guiElementsPk;
                        this.segmentRecord.dateModified = data.element.dateModified;
                        this.segmentRecord.elementId = data.element.elementId;
                        this.segmentRecord.whoModified = data.element.whoModified;
                        this.segmentRecord.revision = data.element.revision;
                        this.segmentRecord.spcCritSn = data.element['spcCritSn']; //! element does not exist in the DTO
                        this.segmentRecord.elementType = data.element.elementType;
                        this.domain.currentSelectedDataSegment = lodash.cloneDeep(this.segmentRecord);
                        let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
                        let segmentType = segmentTypeList.find( x => x.id === this.segmentRecord.elementType );
                        this.domain.elementType = segmentType ? segmentType.name : this.segmentRecord.elementType;
                        this.domain.label = this.segmentRecord.label;
                        this.updateDataSegmentGridListData(this.domain.currentSelectedDataSegment);
                        this.newRecord = false;
                    }
                    this.setUserAccess();
                    this.domain.saveDataDisable = true; //! we are already setting it to true in setUserAccess()
                    this.domain.createNewDisable = false;
                    this.domain.deleteDisable = false;
                    //Redirect to previsous state when needed
                    if (this.redirectToState) {
                        this.navigate([this.redirectToState]);
                    }
                }
            });
        } else if (this.selectedElementType.id == 'timeLapseEvent') {
            this.saveTimeLapseGridChanges().done(() => {
                this.insertTimeLapseRecord();
            });
        } else {
            this.continueCreateOrUpdateCustomElement();
        }
    }

    cancelChanges() {
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.selectedTimeLapseIndex = 0;
        this.editCustomDataRow = false;
        this.isTimeLapseRowInsertEditing = false;
        var indexToRemove = this.timeLapseRowLookUp.findIndex(x => x.guiElementsPk == -1); //! previously it was find
        if (indexToRemove > -1) {
            this.timeLapseRowLookUp.splice(indexToRemove, 1);
        }
        this.loadData();
    }

    findNewRecordAssetGroupRowId() {
        let gridData = lodash.cloneDeep(this.domain.recordAssetGroupsGridData);
        gridData.sort((a, b) => {
            if (Number(a.rowId) < Number(b.rowId)) {
                return -1;
            } else if (Number(a.rowId) > Number(b.rowId)) {
                return 1;
            } else {
                return 0;
            }
        });
        this.newRecordAssetGroupsGridRowId = Number(gridData[gridData.length - 1].rowId) + 1;
    }

    clearInventoryItemNumber() {
        this.submitData.invItemNumber = '';
    }

    getListInvItemNumberGridConfig(self: this) {
        let gridConfig = GridComponent.getGridDefaultConfig<any>(this.invItemNumberGridContainer);

        gridConfig.columns = self.dataSegmentDetailService.getInvItemNumberGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = { "mode": 'infinite' };
        gridConfig.height = 200;

        gridConfig.onContentReady = (e) => {
            this.invItemNumberGridData = e.component.getVisibleRows().map(row => row.data);
            if (self.invItemNumberGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.currentInvItemNumberSelectedRecord;
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    self.currentInvItemNumberSelectedRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([this.currentInvItemNumberSelectedRecord], false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.currentInvItemNumberSelectedRecord = e.component.getSelectedRowsData()[0];
        };

        return gridConfig;
    }

    getInvItemNumberGridDataList() {
        let params: GetInventoryRecordForTransactionOutRequestDTO = {
            "inventoryItemNumber": this.submitData.invItemNumber,
            "businessUnit":        this.userData.businessUnit
        };
        this.dataSegmentDetailService.getInventoryItemNumberRecords(params).subscribe(result => {
            if ((result as any).message) {
                let msg = this.getVariMessage((result as any).message);
                let warningMessage = this.vari[0].msg ? this.vari[0].msg : msg;
                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (this.objectIsEmpty(result.inventoryRecords)) {
                this.showWarningMessage(this.vari[0].PLEASE_ENTER_A_VALID_INVENTORY_ITEM_NUMBER, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.invItemNumberGridData = result.inventoryRecords;
            }
            this.clearInventoryItemNumber();
        });
    }

    loadPieceLevelDataCaptureGrid() {
        this.pieceLevelElementsGridData = [];
        this.pieceLevelElementsGridCanEdit = false;
        this.pieceLevelElementsGridConfig = this.getPieceLevelElementsGridConfig();
        let gridInstance = this.pieceLevelElementsGridComponent?.getGridInstance();
        if (gridInstance) {
            gridInstance.option("columns", this.pieceLevelElementsGridConfig.columns as Column[]);
        }
    }

    getPieceLevelElementsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.pieceLevelDataCaptureGridContainer);   //Load default config from Grid Component

        gridConfig.columns = this.generateColumnsFromElements();
        gridConfig.filterRow = { "visible": false };
        gridConfig.groupPanel = { "visible": false };
        gridConfig.height = 100;

        return gridConfig;
    }

    generateColumnsFromElements() {
        let customDataCaptureView = this.customDataCaptureView;
        let columns: TipGridColumn[] = [
            {
                "alignment":       'center',
                "dataField":       'serialNum',
                "allowReordering": false,
                "caption":         this.vari[0].PIECE
            }
        ];
        for(let i=0; i<customDataCaptureView.length; i++) {
            if (customDataCaptureView[i].dataCaptureLevel == 'P') {
                let column: TipGridColumn = {
                    "alignment": 'center',
                    "dataField": String(customDataCaptureView[i].elementId),
                    "caption":   customDataCaptureView[i].label,
                };
                columns.push(column);
            }
        }
        return columns;
    }

    continueCreateOrUpdateCustomElement() {
        // Validate Default Segment Label is not blank
        if (!this.segmentRecord.defaultSegmentLabel || this.segmentRecord.defaultSegmentLabel.trim() === '') {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_DEFAULT_SEGMENT_LABEL_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    const defaultSegmentLabelField = document.getElementById('defaultSegmentLabel') as HTMLInputElement;
                    if (defaultSegmentLabelField) {
                        defaultSegmentLabelField.focus();
                    }
                }, 100);
            });
            return;
        }

        let newElement: CustomElementCreateRequestDTO = {};

        newElement['moduleName'] = "SN"; //! property does not exist on DTO
        newElement.guiElementsPk = this.segmentRecord.guiElementsPk;
        newElement.loginId = this.userData.loginId;
        newElement.elementType = this.selectedElementType.id == 'datetimewithstamp' ? 'datetime' : this.selectedElementType.id; // reset elementType to datetime
        newElement.label = this.segmentRecord.label;
        newElement.defaultSegmentLabel = this.segmentRecord.defaultSegmentLabel;
        newElement.isVisible = true;
        newElement['canDelete'] = true; //! property does not exist on DTO
        newElement.mruCapable = this.segmentRecord.mruCapable;
        newElement.appliesToOperation = ((this.segmentRecord.appliesToOperation == true || this.segmentRecord.appliesToOperation == 'T') ? 'T' : 'F');
        newElement.appliesToAM = ((this.segmentRecord.appliesToAM == true || this.segmentRecord.appliesToAM == 'T') ? 'T' : 'F');
        newElement.appliesToDM = ((this.segmentRecord.appliesToDM == true || this.segmentRecord.appliesToDM == 'T') ? 'T' : 'F');
        newElement.appliesToGT = ((this.segmentRecord.appliesToGT == true || this.segmentRecord.appliesToGT == 'T') ? 'T' : 'F');
        newElement.appliesToSN = ((this.segmentRecord.appliesToSN == true || this.segmentRecord.appliesToSN == 'T') ? 'T' : 'F');
        newElement.appliesToCA = ((this.segmentRecord.appliesToCA == true || this.segmentRecord.appliesToCA == 'T') ? 'T' : 'F');
        newElement.appliesToNC = ((this.segmentRecord.appliesToNC == true || this.segmentRecord.appliesToNC == 'T') ? 'T' : 'F');
        newElement.appliesToCH = ((this.segmentRecord.appliesToCH == true || this.segmentRecord.appliesToCH == 'T') ? 'T' : 'F');
        newElement.appliesToRI = ((this.segmentRecord.appliesToRI == true || this.segmentRecord.appliesToRI == 'T') ? 'T' : 'F');
        newElement.appliesToIP = ((this.segmentRecord.appliesToIP == true || this.segmentRecord.appliesToIP == 'T') ? 'T' : 'F');
        newElement.appliesToSR = ((this.segmentRecord.appliesToSR == true || this.segmentRecord.appliesToSR == 'T') ? 'T' : 'F');
        newElement.appliesToAPQ = ((this.segmentRecord.appliesToAPQ == true || this.segmentRecord.appliesToAPQ == 'T') ? 'T' : 'F');
        newElement.appliesToRSK = ((this.segmentRecord.appliesToRSK == true || this.segmentRecord.appliesToRSK == 'T') ? 'T' : 'F');
        newElement.appliesToFME = ((this.segmentRecord.appliesToFME == true || this.segmentRecord.appliesToFME == 'T') ? 'T' : 'F');
        newElement.appliesToCM = ((this.segmentRecord.appliesToCM == true || this.segmentRecord.appliesToCM == 'T') ? 'T' : 'F');
        newElement.appliesToFleetManagement = ((this.segmentRecord.appliesToFleetManagement == true || this.segmentRecord.appliesToFleetManagement == 'T') ? 'T' : 'F');
        newElement.dataCaptureLevel = this.segmentRecord.dataCaptureLevel;
        newElement.machineCapable = this.segmentRecord.machineCapable;
        newElement.machineDataRetrievalMethod = this.segmentRecord.machineDataRetrievalMethod;
        newElement.machineDataDeviceId = this.segmentRecord.machineDataDeviceId;
        newElement.machineDataTestName = this.segmentRecord.machineDataTestName;
        newElement.toleranceValidation = this.segmentRecord.toleranceValidation || "N";
        newElement.segmentStyle = this.segmentRecord.segmentStyle;
        newElement.segmentStyleFormData = this.segmentRecord.segmentStyleFormData;
        newElement.segmentStyleHours = this.segmentRecord.segmentStyleHours;
        newElement.segmentStyleUse = this.segmentRecord.segmentStyleUse;
        //Prepare data to send to server-- start
        let params: CustomElementCreateRequestDTO = lodash.cloneDeep(newElement);
        //create clob---Start
        let customAttributes: any = {};
        if (this.segmentRecord.maxlength) {
            customAttributes.maxlength = this.segmentRecord.maxlength;
        }
        if (this.segmentRecord.numMaxValue) {
            customAttributes.numMaxValue = this.segmentRecord.numMaxValue;
        }
        if (this.segmentRecord.numMinValue) {
            customAttributes.numMinValue = this.segmentRecord.numMinValue;
        }
        if (this.segmentRecord.maxLimitTc || this.segmentRecord.maxLimitTc == 0) {
            customAttributes.maxLimitTc = this.segmentRecord.maxLimitTc;
        }
        if (this.segmentRecord.minLimitTc || this.segmentRecord.minLimitTc == 0) {
            customAttributes.minLimitTc = this.segmentRecord.minLimitTc;
        }
        if (this.segmentRecord.defaultSelectedOption) {
            customAttributes.defaultSelectedOption = this.segmentRecord.defaultSelectedOption;
        }
        if (this.segmentRecord.radioGroupOptions && typeof this.segmentRecord.radioGroupOptions === 'string') {
            customAttributes.radioGroupOptions = this.segmentRecord.radioGroupOptions.split(',');
        }
        if (this.segmentRecord.dropDownOptions) {
            customAttributes.dropdownselection = this.segmentRecord.dropDownOptions.split(',');
            if (customAttributes.dropdownselection.length != 0) {
                // Check for duplicate values
                this.duplicates = this.hasDuplicatesInDropdownOptions(customAttributes.dropdownselection);
                if (this.duplicates) {
                    this.warningMessage = this.getVariMessage('DUPLICATE_DROPDOWN_OPTIONS_IN_DATA_SEGMENT');
                     this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            const dropdownField = document.getElementById('dataSegmentDetail7') as HTMLInputElement;
                            if (dropdownField) {
                                dropdownField.focus();
                                //dropdownField.select();
                            }
                        }, 100);
                    });

                    return;
                }
                
                for (let i = 0; i < customAttributes.dropdownselection.length; i++ ) {
                    if (customAttributes.dropdownselection[i].length > 81) {
                        this.warningMessage = this.vari[0].DROPDOWN_OPTION_LIMIT_WARNING;
                        showModal("#warningModal");
                        return;
                    }
                }
            }
        }

        if (this.segmentRecord.duration || this.segmentRecord.duration == 0) {
            customAttributes.duration = this.segmentRecord.duration;
        }
        // Time controlled new data elements
        if ( this.segmentRecord.minDuration || this.segmentRecord.minDuration == 0) {
            customAttributes.minDuration = this.segmentRecord.minDuration;
        }
        if ( this.segmentRecord.maxDuration || this.segmentRecord.maxDuration == 0) {
            customAttributes.maxDuration = this.segmentRecord.maxDuration;
        }
        if (this.selectedElementType.id == 'timeControlled') {
            customAttributes.requireInventoryItems = this.segmentRecord.requireInventoryItems ? this.segmentRecord.requireInventoryItems : 'F';
            customAttributes.ovenAutoclaveNeeded = this.segmentRecord.ovenAutoclaveNeeded ? this.segmentRecord.ovenAutoclaveNeeded : 'F';
        }

        //Attributes for custom data calculation
        if (this.selectedElementType.id == "customDataCalculation" && this.domain.customDataCalcGridData && this.domain.customDataCalcGridData.length > 0) {
            let gridCustom = this.customDataCalcGridComponent.getGridInstance();
            for (let index = 0; index < this.domain.customDataCalcGridData.length ;) {
                let row = this.domain.customDataCalcGridData[index];
                if (row.retrievalMethod == "Formula" && row.formula == "") {
                    let warningMessage = this.vari[0].A_FORMULA_IS_MISSING_ON_THE_CUSTOM_DATA_COLLECTION_RECORD;
                    warningMessage = warningMessage.replace("%1%", this.segmentRecord.label);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {});//!
                    return;
                } else if ((row.retrievalMethod == "Static" || row.retrievalMethod == "Polling") && !row.testName) {
                    let warningMessage = this.vari[0].PLEASE_ENTER_A_TEST_NAME_BEFORE_CONTINUING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        let rowIndex = gridCustom.getRowIndexByKey(row);
                        if (rowIndex != -1) {
                            gridCustom.editRow(rowIndex);
                            gridCustom.focus(gridCustom.getCellElement(rowIndex, 'testName'));
                        }
                    });
                    return;
                } else {
                    index++;
                }
            }
            customAttributes.customGrid = this.domain.customDataCalcGridData;
        }

        //Attributes for recordAsset
        if (this.selectedElementType.id == "recordAsset" && this.segmentRecord.assetInputType != 'undefined') {
            let isValid = true;
            if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                for (let i = 0; i < this.domain.recordAssetGroupsGridData.length; i++) {
                    let row = this.domain.recordAssetGroupsGridData[i];
                    if (isNullOrEmpty(row.groupName) || isNullOrEmpty(row.groupNo)) {
                        this.messageDialogBoxService.show(this.getVariMessage("GROUP_NAME_OR_GROUP_NO_CAN_NOT_BE_EMPTY"), this.enums.MESSAGE_DIALOG_BOX.OK);
                        isValid = false;
                        break;
                    }
                }
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ADD_AT_LEAST_ONE_RECORD_ASSET_GROUP"), this.enums.MESSAGE_DIALOG_BOX.OK);
                isValid = false;
            }
            if (!isValid) {
                return;
            }
            customAttributes.assetInputType = this.segmentRecord.assetInputType;
            customAttributes.recordAssetGroupsGrid = this.domain.recordAssetGroupsGridData;
        } else if (this.segmentRecord.assetInputType == 'undefined') {
            customAttributes.assetInputType = this.segmentRecord.assetInputType;
        }

        if (this.segmentRecord.receiverInterfaceField) {
            customAttributes.receiverInterfaceField = this.segmentRecord.receiverInterfaceField;
        }

        params.attributes = JSON.stringify(customAttributes);
        //create clob---End
        params.businessUnit = this.userData.businessUnit;
        
        // Validate radio group options for duplicates
        if (this.selectedElementType?.id === 'radiogroup' && this.segmentRecord.radioGroupOptions) {
            const radioOptions = this.segmentRecord.radioGroupOptions.split(',').map(opt => opt.trim()).filter(opt => opt !== '');
            this.duplicates = this.hasDuplicatesInDropdownOptions(radioOptions);
            if (this.duplicates) {
                this.warningMessage = this.getVariMessage('DUPLICATE_RADIO_OPTIONS_IN_DATA_SEGMENT');
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => {
                        const radioField = document.getElementById('dataSegmentDetail6') as HTMLInputElement;
                        if (radioField) {
                            radioField.focus();
                            //radioField.select();
                        }
                    }, 100);
                });
                return;
            }
        }

        //Prepare data to send to server-- end
        this.dataSegmentService.createOrUpdateCustomElement(params).subscribe(data => {
            if ((data as any).message) {
                let message = this.getVariMessage((data as any).message);
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                showModal("#warningModal");
            } else {
                if (data.element) {
                    this.segmentRecord.guiElementsPk = data.element.guiElementsPk;
                    this.segmentRecord.dateModified = data.element.dateModified;

                    // changing elementType from datetime to datetimewithstamp
                    // to enable stamp functionality in tipqaui
                    this.segmentRecord.elementType = data.element.elementType == 'datetime' ? 'datetimewithstamp' : data.element.elementType;
                    this.segmentRecord.elementId = data.element.elementId;
                    this.segmentRecord.whoModified = data.element.whoModified;
                    this.segmentRecord.revision = data.element.revision;
                    this.segmentRecord.elementType = data.element.elementType;
                    this.segmentRecord.attributes = data.element.attributes;
                    this.domain.currentSelectedDataSegment = lodash.cloneDeep(this.segmentRecord);
                    let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
                    let segmentType = segmentTypeList.find( x => x.id === this.segmentRecord.elementType );
                    this.domain.elementType = segmentType ? segmentType.name : this.segmentRecord.elementType;
                    this.domain.label = this.segmentRecord.label;
                    if (this.newRecord) {
                        this.domain.isGridUninitializedAfterRecordCreation = true;
                    } else {
                        this.updateDataSegmentGridListData(this.domain.currentSelectedDataSegment);
                    }
                    this.newRecord = false;
                    this.editCustomDataRow = false;
                    this.numOfCurrentCustomRows = this.domain.customDataCalcGridData.length;
                    this.currentCustomGrid = lodash.cloneDeep(this.domain.customDataCalcGridData);
                }
                // refresh timelapse grid lookup
                this.loadTimeLapseEventListGrid();

                this.domain.saveDataDisable = true;
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                //Redirect to previsous state when needed
                if (this.redirectToState) {
                    this.navigate([this.redirectToState]);
                }
            }
        });
    }

    insertTimeLapseRecord() {
        let newElement: CustomElementCreateRequestDTO = {};
        newElement['moduleName'] = "SN"; //! property does not exist in DTO
        newElement.guiElementsPk = this.segmentRecord.guiElementsPk;
        newElement.loginId = this.userData.loginId;
        newElement.elementType = this.selectedElementType.id;
        newElement.label = this.segmentRecord.label;
        newElement.defaultSegmentLabel = this.segmentRecord.defaultSegmentLabel;
        newElement.isVisible = true;
        newElement['canDelete'] = true; //! property does not exist in DTO
        newElement.mruCapable = this.segmentRecord.mruCapable;
        newElement.appliesToOperation = ((this.segmentRecord.appliesToOperation == true || this.segmentRecord.appliesToOperation == 'T') ? 'T' : 'F');
        newElement.appliesToAM = ((this.segmentRecord.appliesToAM == true || this.segmentRecord.appliesToAM == 'T') ? 'T' : 'F');
        newElement.appliesToDM = ((this.segmentRecord.appliesToDM == true || this.segmentRecord.appliesToDM == 'T') ? 'T' : 'F');
        newElement.appliesToGT = ((this.segmentRecord.appliesToGT == true || this.segmentRecord.appliesToGT == 'T') ? 'T' : 'F');
        newElement.appliesToSN = ((this.segmentRecord.appliesToSN == true || this.segmentRecord.appliesToSN == 'T') ? 'T' : 'F');
        newElement.appliesToCA = ((this.segmentRecord.appliesToCA == true || this.segmentRecord.appliesToCA == 'T') ? 'T' : 'F');
        newElement.appliesToNC = ((this.segmentRecord.appliesToNC == true || this.segmentRecord.appliesToNC == 'T') ? 'T' : 'F');
        newElement.appliesToCH = ((this.segmentRecord.appliesToCH == true || this.segmentRecord.appliesToCH == 'T') ? 'T' : 'F');
        newElement.appliesToRI = ((this.segmentRecord.appliesToRI == true || this.segmentRecord.appliesToRI == 'T') ? 'T' : 'F');
        newElement.appliesToIP = ((this.segmentRecord.appliesToIP == true || this.segmentRecord.appliesToIP == 'T') ? 'T' : 'F');
        newElement.appliesToSR = ((this.segmentRecord.appliesToSR == true || this.segmentRecord.appliesToSR == 'T') ? 'T' : 'F');
        newElement.appliesToAPQ = ((this.segmentRecord.appliesToAPQ == true || this.segmentRecord.appliesToAPQ == 'T') ? 'T' : 'F');
        newElement.appliesToRSK = ((this.segmentRecord.appliesToRSK == true || this.segmentRecord.appliesToRSK == 'T') ? 'T' : 'F');
        newElement.appliesToFME = ((this.segmentRecord.appliesToFME == true || this.segmentRecord.appliesToFME == 'T') ? 'T' : 'F');
        newElement.appliesToCM = ((this.segmentRecord.appliesToCM == true || this.segmentRecord.appliesToCM == 'T') ? 'T' : 'F');
        newElement.appliesToFleetManagement = ((this.segmentRecord.appliesToFleetManagement == true || this.segmentRecord.appliesToFleetManagement == 'T') ? 'T' : 'F');
        newElement.dataCaptureLevel = this.segmentRecord.dataCaptureLevel;
        newElement.toleranceValidation = this.segmentRecord.toleranceValidation;
        //Prepare data to send to server-- start
        let params: CustomElementCreateRequestDTO = lodash.cloneDeep(newElement);
        // insert grid rows as attribute-- start
        let customAttributes = [];

        if (!validateGridData(this)) {
            return;
        }

        var rows = this.timeLapseEventListData.sort((row1, row2) => {
            return row1.id - row2.id;
        });

        var rowCounter = 0;
        rows.forEach(row => {
            let attribute: any = {};
            attribute.rowId = rowCounter++;
            attribute.elementsPk = row.elementsPk;
            attribute.elementId = row.elementId;
            attribute.warnMinutes = row.warnMinutes || null;
            attribute.warnPriorToFailure = row.warnPriorToFailure ? true : false;
            attribute.minDuration = row.minDuration || null;
            attribute.maxDuration = row.maxDuration || null;
            customAttributes.push(attribute);
        });

        params.attributes = JSON.stringify(customAttributes);
        // insert grid rows as attribute-- end
        params.businessUnit = this.userData.businessUnit;
        //Prepare data to send to server-- end
        this.dataSegmentService.createOrUpdateCustomElement(params).subscribe(data => {
            if ((data as any).message) {
                let message = this.getVariMessage((data as any).message);
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                showModal("#warningModal");
            } else {
                if (data.element) {
                    this.segmentRecord.guiElementsPk = data.element.guiElementsPk;
                    this.segmentRecord.dateModified = data.element.dateModified;
                    this.segmentRecord.elementType = data.element.elementType;
                    this.segmentRecord.whoModified = data.element.whoModified;
                    this.segmentRecord.revision = data.element.revision;
                    this.segmentRecord.attributes = data.element.attributes;
                    this.domain.currentSelectedDataSegment = lodash.cloneDeep(this.segmentRecord);
                    let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
                    let segmentType = segmentTypeList.find( x => x.id === this.segmentRecord.elementType );
                    this.domain.elementType = segmentType ? segmentType.name : this.segmentRecord.elementType;
                    this.domain.label = this.segmentRecord.label;
                    if (this.newRecord) {
                        this.domain.originalGridData = this.domain.originalGridData ? this.domain.originalGridData : [];
                        this.domain.originalGridData.push( this.domain.currentSelectedDataSegment );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.updateDataSegmentGridListData(this.domain.currentSelectedDataSegment);
                    }
                    this.newRecord = false;
                }
                this.domain.saveDataDisable = true;
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                //Redirect to previsous state when needed
                if (this.redirectToState) {
                    this.navigate([this.redirectToState]);
                }
            }
        });

        function validateGridData(self) {
            var firstRow = self.timeLapseEventListData.find(r => r.id == 0);
            if (!firstRow) {
                self.warningMessage = self.vari[0].FIRST_DATA_SEGMENT_DATE_TIME;
                showModal("#warningModal");
                return false;
            }

            var element = self.timeLapseRowLookUp.find(r => r.guiElementsPk == firstRow.elementsPk);
            if (element.elementType != 'datetime') {
                self.warningMessage = self.vari[0].FIRST_DATA_SEGMENT_DATE_TIME;
                showModal("#warningModal");
                return false;
            } else {
                return true;
            }
        }
    }

    canChangeDataCaptureLevel() {
        return !(this.selectedElementType &&
                    (this.segmentRecord.appliesToOperation != true ||
                     this.segmentRecord.appliesToAM == true ||
                     this.segmentRecord.appliesToDM == true ||
                     this.segmentRecord.appliesToGT == true ||
                     this.segmentRecord.appliesToSN == true ||
                     this.segmentRecord.appliesToCA == true ||
                     this.segmentRecord.appliesToNC == true ||
                     this.segmentRecord.appliesToCH == true ||
                     this.segmentRecord.appliesToRI == true ||
                     this.segmentRecord.appliesToIP == true ||
                     this.segmentRecord.appliesToSR == true ||
                     this.segmentRecord.appliesToAPQ == true ||
                     this.segmentRecord.appliesToRSK == true ||
                     this.segmentRecord.appliesToFME == true ||
                     this.segmentRecord.appliesToCM == true ||
                     this.segmentRecord.appliesToFleetManagement == true ||
                     this.selectedElementType.id == 'textarea' ||
                     this.selectedElementType.id == 'attachmentbarWithTextarea' ||
                     this.selectedElementType.id == 'timeControlled' ||
                     this.selectedElementType.id == 'sectionHeader' ||
                     this.selectedElementType.id == 'radiogroup' ||
                     this.selectedElementType.id == 'spcDataEntry' ||
                     this.selectedElementType.id == 'customDataCalculation' ||
                     this.selectedElementType.id == 'recordAsset' ||
                     this.selectedElementType.id == 'timeLapseEvent'));
    }

    openAuditTrailModal() {
        this.dataSegmentHistoryGridConfig = this.auditTrailGridConfig();
        let params: CustomElementAuditTrailRequestDTO = {
            "elementId": this.segmentRecord.elementId
        };
        this.dataSegmentHistoryData = [];
        this.dataSegmentDetailService.customElementAuditTrail(params).subscribe(data => {
            if ((data as any).message) {
                let message = this.getVariMessage((data as any).message);
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                showModal("#warningModal");
            } else {
                if (data.customElements) {
                    this.dataSegmentHistoryData = data.customElements;
                    for (let i = 0; i < this.dataSegmentHistoryData.length; i++) {
                        if (this.dataSegmentHistoryData[i].attributes) {
                            let lData = JSON.parse(this.dataSegmentHistoryData[i].attributes);
                            for (var key in lData) {
                                this.dataSegmentHistoryData[i][key] = lData[key];
                            }
                        }
                    }
                }
            }
        });
        showModal("#customElementAuditTrail");
    }

    auditTrailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dataSegmentHistoryGridContainer); //Load default config from Grid Component

        gridConfig.columns = this.dataSegmentDetailService.getHistoryGridColumns(this.vari[0], this.segmentTypeList);
        gridConfig.height = 350;
        gridConfig.stateStoring = this.dataSegmentHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.dataSegmentHistoryGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    openInventoryItemNumberFindForm() {
        this.findFormLoaded.tipInventoryItemNumberFindForm = true;
        this.inventoryItemNumberFindFormComponent.loadComponent().then(component=>{
            component.showFindForm();
        });
        // this.timeout(() => {
        //     openInventoryItemNumberFindForm(this);
        // }, 0);
    }

    /**
     ** previously named selectInventoryItemNumberFind()
     *! no one was calling this function
     ** now added to the find form (click) event
     */
    inventoryItemNumberFindFormGridClickOk(data: InventoryItemNumberFindFormEvent) {
        this.submitData.invItemNumber = data[0].inventoryItemNumber;
    }

    isValidCustomElement() {
        if (!this.segmentRecord.label) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_SEGMENT_NAME_BEFORE_CONTINUING;
            showModal('#warningModal');
            return false;
        }
        let isValid = ((this.segmentRecord.appliesToOperation == true)
        || (this.segmentRecord.appliesToAM == true)
        || (this.segmentRecord.appliesToDM == true)
        || (this.segmentRecord.appliesToGT == true)
        || (this.segmentRecord.appliesToSN == true)
        || (this.segmentRecord.appliesToCA == true)
        || (this.segmentRecord.appliesToNC == true)
        || (this.segmentRecord.appliesToRI == true)
        || (this.segmentRecord.appliesToIP == true)
        || (this.segmentRecord.appliesToSR == true)
        || (this.segmentRecord.appliesToAPQ == true)
        || (this.segmentRecord.appliesToRSK == true)
        || (this.segmentRecord.appliesToFME == true)
        || (this.segmentRecord.appliesToCM == true)
        || (this.segmentRecord.appliesToFleetManagement == true)
        || (this.segmentRecord.appliesToCH == true));
        if (!isValid) {
            this.warningMessage = this.vari[0].APPLIES_TO_SELECTION_IS_REQUIRED;
            showModal('#warningModal');
            return false;
        }
        if (!this.selectedElementType || !this.selectedElementType.id) {
            this.warningMessage = this.vari[0].PLEASE_SELECT_A_SEGMENT_TYPE_BEFORE_CONTINUING;
            showModal('#warningModal');
            return false;
        }
        return true;
    }

    setFocus(id: string) {
        setTimeout(() => {
            $('#' + id).trigger('focus');
            //this.readFromBarcode("PN:800819; REV:A; INV:005; SN:01; PKG:200003876F1; Task:057CNONWBS; R/T S/L:28 hrs; Uponexpir:S; Epir:30-NOV-2017;");
        }, 300);
    }

    loadTimeLapseEventListGrid() {
        let params: FindCustomElementsRequestDTO = {
            "label":                  "",
            "elementType":            "",
            "businessUnit":           this.userData.businessUnit,
            "dataCaptureLevel":       "",
            "isFromDataSegmentQuery": true,
            "RStatus":                "A"
        };
        return this.dataSegmentDetailService.findCustomElement(params).subscribe(data =>{
            if ((data as any).message) {
                this.warningMessage = this.getVariMessage((data as any).message);
                showModal("#warningModal");
            } else {
                if (data.customElements) {
                    this.timeLapseRowLookUp = data.customElements;
                    this.timeLapseRowLookUpCount = this.timeLapseRowLookUp.length;
                    this.timeLapseEventListGridConfig = this.getTimeLapseEventListGridConfig();
                }
            }
        });
    }

    getTimeLapseEventListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.timeLapseEventListGridConainer);   //Load default config from Grid Component

        gridConfig.height = 200;
        gridConfig.columns = this.dataSegmentDetailService.getTimeLapseEventListColumns(this.vari[0], this.timeLapseRowLookUp);
        gridConfig.filterRow = { "visible": false };
        gridConfig.groupPanel = { "visible": false };
        gridConfig.sorting = { "mode": "none" };
        gridConfig.allowColumnReordering = false;
        gridConfig.editing = {
            "mode":          'row',
            'allowUpdating': !this.domain.viewOnly
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };

        gridConfig.onRowUpdating = (e) => {
            this.isTimeLapseRowInsertEditing = false;
            this.isTimeLapseNewRow = false;
        };
        gridConfig.onEditorPreparing = (e) => {
            var valueChangedSuper;
            if (e.parentType === "dataRow" && e.dataField === "label") {
                e.editorOptions.readOnly = !e.row.data.isFirstRow || this.screenIsViewOnly || this.domain.viewOnly;
                valueChangedSuper = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged =  (args) => {
                    this.isTimeLapseRowInsertEditing = true;
                    this.domain.saveDataDisable = false;
                    valueChangedSuper(args);
                };
            } else if (e.parentType === "dataRow" && e.dataField === "warnPriorToFailure") {
                e.editorOptions.readOnly = e.row.data.isFirstRow || !e.row.data.maxDuration ? true : false || this.screenIsViewOnly || this.domain.viewOnly;
                valueChangedSuper = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged =  (args) => {
                    this.isTimeLapseRowInsertEditing = true;
                    this.domain.saveDataDisable = false;
                    valueChangedSuper(args);
                };
            } else if (e.parentType === "dataRow" && (e.dataField === "warnMinutes" || e.dataField === "minDuration" || e.dataField === "maxDuration")) {
                e.editorOptions.readOnly = e.row.data.isFirstRow || this.screenIsViewOnly || this.domain.viewOnly;
                valueChangedSuper = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged =  (args) => {
                    this.isTimeLapseRowInsertEditing = true;
                    this.domain.saveDataDisable = false;
                    valueChangedSuper(args);
                };
            }
        };
        gridConfig.onRowRemoved = (e) => {
            this.domain.saveDataDisable = false;
        };
        var onContentReadySuper = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // hiding the command column in row mode
            e.component.columnOption("command:edit", "visible", false);
            this.selectTimeLapseGridDefaultIndex(e.component);
            onContentReadySuper(e);
        };
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                this.selectedTimeLapseIndex = this.timeLapseEventListData.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onCellClick = (e) => {
            if (e.rowIndex != this.selectedTimeLapseIndex) {
                // e.cancel = true; //! this event does not have cancel property
                this.saveTimeLapseGridChanges().done(() => {
                    this.selectedTimeLapseIndex = e.rowIndex;
                    this.selectTimeLapseGridEditingIndex(e.component);
                });
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.row && (e.column.dataField == 'warnPriorToFailure' && (e.data.isFirstRow || !e.data.maxDuration))) {
                $(e.cellElement).addClass('readonly');
            } else if (e.row &&
                ((e.column.dataField == 'label' && !e.data.isFirstRow) ||
                ((e.column.dataField === "warnMinutes" || e.column.dataField === "minDuration" || e.column.dataField === "maxDuration") && e.data.isFirstRow))) {
                $(e.cellElement).addClass('readonly');
                let fieldHtml = "<div>" + (e.displayValue || "") + "</div>";
                $(e.cellElement).html(fieldHtml);
            }
        };

        return gridConfig;
    }

    saveTimeLapseGridChanges(hideMessage?: boolean) {
        var deferred = $.Deferred();
        if (this.isTimeLapseRowInsertEditing) {
            var dataGrid = this.timeLapseEventListGridComponent.getGridInstance();
            var editRow = dataGrid.getVisibleRows()[this.selectedTimeLapseIndex];
            if (editRow) {
                if (editRow.data.label) {
                    dataGrid.saveEditData().then(() => {
                        deferred.resolve();
                    });
                } else {
                    if (!hideMessage) {
                        this.messageDialogBoxService.show(this.vari[0].SEGMENT_NAME_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    deferred.reject();
                }
            }
        } else {
            deferred.resolve();
        }

        return deferred.promise();
    }

    selectTimeLapseGridEditingIndex(dataGrid) {
        var index = this.selectedTimeLapseIndex;
        if (index > -1) {
            dataGrid.selectRowsByIndexes(index);
            dataGrid.editRow(index);
        }
    }

    selectTimeLapseGridDefaultIndex(dataGrid) {
        if (this.timeLapseEventListData.length > 0) {
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && !this.selectedTimeLapseIndex) {
                this.selectedTimeLapseIndex = 0;
            }
            this.selectTimeLapseGridEditingIndex(dataGrid);
        }
    }

    addTimeLapseEvent() {
        var self = this;

        if (!this.isTimeLapseRowInsertEditing) {
            addNewRow();
        } else {
            this.saveTimeLapseGridChanges().done(() => {
                addNewRow();
            });
        }

        function addNewRow() {
            var newRow: any = {
                "label":              null,
                "isFirstRow":         self.isFirstTimeLapseRow,
                "warnPriorToFailure": false,
                "warnMinutes":        null,
                "minDuration":        null,
                "maxDuration":        null,
                "elementsPk":         null,
                "elementId":          null
            };

            if (self.isFirstTimeLapseRow) {
                newRow.id = 0;
                self.timeLapseEventListData.unshift(newRow);
                self.selectedTimeLapseIndex = 0;
            } else {
                newRow.id = self.nextTimeLapseId++;
                newRow.label = -1;
                self.timeLapseEventListData.push(newRow);
                self.selectedTimeLapseIndex = self.timeLapseEventListData.length - 1;
            }

            self.domain.saveDataDisable = false;
            self.isTimeLapseRowInsertEditing  = true;
            self.isTimeLapseNewRow = true;
            self.isFirstTimeLapseRow = false;
        }
    }

    trackById(obj: any){
        return obj.id;
    }

    canDeleteTimeLapseEvent() {
        let dataGrid = this.timeLapseEventListGridComponent.getGridInstance();
        let keys = dataGrid && dataGrid.getSelectedRowKeys();
        if ( !keys || keys.length == 0 ) {
            return false;
        }
        return true;
    }

    deleteTimeLapseEvent() {
        let dataGrid = this.timeLapseEventListGridComponent.getGridInstance();
        var selectRowData = dataGrid.getSelectedRowsData()[0];
        if (selectRowData.isFirstRow) {
            this.isFirstTimeLapseRow = true;
        }
        var index = this.timeLapseEventListData.indexOf(selectRowData);
        this.timeLapseEventListData.splice(index, 1);
        this.isTimeLapseRowInsertEditing = false;
        this.isTimeLapseNewRow = false;
        this.domain.saveDataDisable = false;
    }

    readFromBarcode(barCodeString: string) {
        if (this.segmentRecord.requireInventoryItems) {
            let inventoryItemNumberInput = document.getElementById('invItemNumberMaterialAllocation');
            if (inventoryItemNumberInput === document.activeElement && barCodeString.startsWith("PN:")) {
                var codeEntries = barCodeString.split(';');
                (inventoryItemNumberInput as HTMLInputElement).value = null;
                var isCarriageReturn = barCodeString.slice(-1) === '\n';
                var i = 0;
                for (i = 0; i < codeEntries.length; i++) {
                    if (codeEntries[i].startsWith('INV:') || codeEntries[i].startsWith(' INV:')) {
                        codeEntries[i] = codeEntries[i].trim();
                        (inventoryItemNumberInput as HTMLInputElement).value = codeEntries[i].substring(4);
                        if (isCarriageReturn) {
                            this.setFocus('invItemNumberMaterialAllocation');
                        }
                    }
                }
            }
        }
    }

    loadTimeLapseGridData(list: any) {
        var self = this;
        var elementKeyList = list.map((item) => {
            return item.elementsPk;
        });
        var params: GetCustomElementRequestDTO = {
            "customElementPkList": elementKeyList,
            "businessUnit":        this.userData.businessUnit
        };

        this.dataSegmentDetailService.getTimeLapseEventCustomElements(params).subscribe(data => {
            if (!this.newRecord) {
                loadData(data.elements);
            }
        });

        function loadData(elementList: CustomElementDTO[]) {
            var gridRows = [];
            list.forEach(item => {
                var row: any = {};
                row.id = item.rowId;
                row.elementsPk = item.elementsPk;
                var segment = elementList.find(e => e.guiElementsPk == item.elementsPk);
                row.label = item.elementsPk;
                row.warnMinutes = item.warnMinutes;
                row.warnPriorToFailure = item.warnPriorToFailure;
                row.isFirstRow = row.id == 0;
                if (segment && segment.attributes) {
                    var attributes = JSON.parse(segment.attributes);
                    if (Array.isArray(attributes)) {
                        if (attributes[1].maxDuration) {
                            row.maxDuration = attributes[1].maxDuration;
                        }
                        if (attributes[1].minDuration) {
                            row.minDuration = attributes[1].minDuration;
                        }
                    }
                }

                gridRows.push(row);
            });

            self.timeLapseEventListData = gridRows;
            self.isFirstTimeLapseRow = false;
            if (gridRows.length > 0) {
                self.nextTimeLapseId = gridRows[gridRows.length - 1].id + 1;
            }
        }
    }

    getCustomDataCalcGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['IDENTIFIER']
            },
            {
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing": !this.domain.viewOnly && !this.screenIsViewOnly,
                "caption":      lang['DISPLAY_ORDER']
            },
            {

                "alignment":    'center',
                "dataField":    'testName',
                "allowEditing": !this.domain.viewOnly && !this.screenIsViewOnly,
                "caption":      lang['TEST_NAME'],
                "editCellTemplate": "customDataCalcTestNameEditTemplate"
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang['FINAL'],
                "calculateCellValue": (data)=>{
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value, currentRowData){
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment":    'center',
                "dataField":    'valueDesc',
                "caption":      lang['VALUE_DESCRIPTION'],
                "allowEditing": !this.domain.viewOnly && !this.screenIsViewOnly,
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang['RETRIEVAL_METHOD'],
                "lookup":    {
                    "dataSource":  this.domain.retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang['DEVICE_ID']
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMin',
                "caption":      lang['TOLERANCE_MIN'],
                "allowEditing": !this.domain.viewOnly && !this.screenIsViewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMax',
                "caption":      lang['TOLERANCE_MAX'],
                "allowEditing": !this.domain.viewOnly && !this.screenIsViewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'formula',
                "caption":      lang['FORMULA'],
                "minWidth":     300,
                "allowEditing": !this.domain.viewOnly && !this.screenIsViewOnly
            }
        ];
        return columns;
    }

    getCustomDataCalcGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer);

        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.filterRow = { "visible": false };
        gridConfig.groupPanel = { "visible": false };
        gridConfig.sorting = { "mode": "none" };
        gridConfig.selection = { "mode": 'single' };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig['editing'] =  {
            "mode": 'cell',
            "allowUpdating": !this.domain.viewOnly //! vm.domain.viewOnly
        };
        gridConfig.onContentReady = ( e ) => {
            //var dataGrid = getGridInstance(this.customDataCalcGridContainer); //!no usage
            this.customDataCalcGridInstance = e.component;
        };
        gridConfig.onEditorPreparing = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.rowIndex ]); //! e.row.dataIndex
                if (e.row.data.finalChekbox == "F") {
                    if (e.dataField == "retrievalMethod") {
                        e.editorOptions.readOnly = false;
                    } else if (e.dataField == "deviceId") {
                        if (e.row.data.retrievalMethod == "Entry" || e.row.data.retrievalMethod == "Formula" ||  this.screenIsViewOnly || this.domain.viewOnly) {
                            e.editorOptions.readOnly = true;
                        } else {
                            e.editorOptions.readOnly = false;
                        }
                    } else if (e.dataField == "formula" ) {
                        if (e.row.data.retrievalMethod != "Formula" || this.screenIsViewOnly || this.domain.viewOnly) {
                            e.editorOptions.readOnly = true;
                        }
                    }
                } else {
                    e.row.data.retrievalMethod = "Formula";
                    if (e.dataField == "retrievalMethod" || e.dataField == "deviceId" || this.screenIsViewOnly || this.domain.viewOnly) {
                        e.editorOptions.readOnly = true;
                    } else if (e.dataField == "formula") {
                        e.editorOptions.readOnly = false;
                    }
                }
            }
        };

        gridConfig.onRowUpdated = (e) => {
            this.editCustomDataRow = true;
        };

        gridConfig.stateStoring = this.customDataCalGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.customDataCalGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    onCustomDataCalcTestNameValueChanged(e: ValueChangedEvent, options) {
        options.setValue(e.value ? e.value.toUpperCase() : '');
    }

    addNewRowToCustomDataCalc() {
        let newCustomRowData: any = {}; //* this variable has no usage outside this function, so made it local
        let gridData = this.domain.customDataCalcGridData;
        let highestIdentifier = 0;

        if (gridData && gridData.length > 0) {
            gridData.sort((a, b)=>{
                if (Number(a.identifier.substring(2)) < Number(b.identifier.substring(2))) {
                    return -1;
                } //! couldn't it be just if else?
                if (Number(a.identifier.substring(2)) > Number(b.identifier.substring(2))) {
                    return 1;
                }
                return 0;
            });
            highestIdentifier = gridData[gridData.length - 1].identifier.substring(2); //! this could cause problem, since highestIdentifier is number
            this.domain.customDataCalcGridData[this.domain.customDataCalcGridData.length - 1].finalChekbox = "F";
            this.domain.customDataCalcGridData[this.domain.customDataCalcGridData.length - 1].valueDesc = "";
        }
        highestIdentifier = Number(highestIdentifier) + 1;
        newCustomRowData.identifier = "CH" + highestIdentifier;
        newCustomRowData.displayOrder = highestIdentifier;
        newCustomRowData.finalChekbox = "T";
        newCustomRowData.retrievalMethod = "Formula";
        newCustomRowData.valueDesc = "Custom Data Calculation";
        newCustomRowData.formula = "";
        newCustomRowData.testName = "";
        this.editCustomDataRow = true;
        this.domain.customDataCalcGridData.push(newCustomRowData);
    }

    clickDelete() {
        let rowKeys = this.customDataCalcGridInstance.getSelectedRowKeys();
        let self = this;
        if (rowKeys.length > 0) {
            let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    lodash.forEach(rowKeys, (row, key) => {
                        let index = self.domain.customDataCalcGridData.indexOf(row);
                        if (index == self.domain.customDataCalcGridData.length - 1 && self.domain.customDataCalcGridData.length > 1) {
                            self.domain.customDataCalcGridData[self.domain.customDataCalcGridData.length - 2].finalChekbox = "T";
                            self.domain.customDataCalcGridData[self.domain.customDataCalcGridData.length - 2].retrievalMethod = "Formula";
                            self.domain.customDataCalcGridData[self.domain.customDataCalcGridData.length - 2].valueDesc = "Custom Data Calculation";
                            self.domain.customDataCalcGridData[self.domain.customDataCalcGridData.length - 2].formula = "";
                        }
                        self.domain.customDataCalcGridData.splice(index, 1);
                        self.deleteRow(index);
                    });
                }
            });
        }
    }

    deleteRow(index: number) {
        if (index >= this.numOfCurrentCustomRows) {
            return; //no API call needed as the row is still not saved in DB
        }
        this.addCustomElement();
    }

    cancelCustomDataChanges() {
        this.domain.customDataCalcGridData = lodash.cloneDeep(this.currentCustomGrid);
        this.editCustomDataRow = false;
    }

    saveCustomDataChanges() {
        this.addCustomElement();
    }

    disableCustomDataOp() {
        return this.selectedElementType ? this.selectedElementType.id != 'customDataCalculation' : true;
    }

    disableAddTimeLapseRow () {
        return this.timeLapseEventListData.length > 1;
    }

    assetInputTypeChanged() {
        this.clearAssetInputs();
        this.setAssetInputLabel();
        this.dataModified();
        this.updatePreviewElement();
    }

    setAssetInputLabel() {
        this.showRecordAssetGroupGrid = (this.segmentRecord.assetInputType == 'assetNumber' || this.segmentRecord.assetInputType == 'assetFamily');
        let dataGrid = this.recordAssetGroupsGridComponent?.getGridInstance();
        if (dataGrid) {
            if (this.segmentRecord.assetInputType == 'assetNumber') {
                dataGrid.columnOption("assetValue", "caption", this.vari[0].ASSET_NUMBER_TO_CAPTURE);
                dataGrid.columnOption("assetValue", "cellTemplate", this.getViewCellTemplateForAssetGrid());
                dataGrid.columnOption("assetValue", "editCellTemplate", this.getEditCellTemplateForAssetGrid());
                this.domain.recordAssetGroupsGridData = this.assetNumberGroupGrid ? this.assetNumberGroupGrid : [];
            } else if (this.segmentRecord.assetInputType == 'assetFamily') {
                dataGrid.columnOption("assetValue", "caption", this.vari[0].ASSET_FAMILY_TO_CAPTURE);
                dataGrid.columnOption("assetValue", "cellTemplate", this.getViewCellTemplateForAssetGrid());
                dataGrid.columnOption("assetValue", "editCellTemplate", this.getEditCellTemplateForAssetGrid());
                this.domain.recordAssetGroupsGridData = this.assetFamilyGroupGrid ? this.assetFamilyGroupGrid : [];
            }
            if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                this.findNewRecordAssetGroupRowId();
            }
        }
        dataGrid?.refresh();
    }

    clearAssetInputs() {
        if (this.previousAssetInputType === "assetNumber") {
            this.assetNumberGroupGrid = this.domain.recordAssetGroupsGridData;
        } else if (this.previousAssetInputType === "assetFamily") {
            this.assetFamilyGroupGrid = this.domain.recordAssetGroupsGridData;
        }
        this.previousAssetInputType = this.segmentRecord.assetInputType;
        this.domain.recordAssetGroupsGridData = [];
        this.updatedRecordAssetRowIndex = -1;
        this.newRecordAssetGroupsGridRowId = 1;
        this.updatedRecordAssetRow = null;
    }

    openAssetFamilyFindForm(rowId: number) {
        this.findFormLoaded.tipAssetFamilyFindForm = true;
        this.assetFamilyFindFormComponent.loadComponent().then(component=>{
            this.updatedRecordAssetRowIndex = this.domain.recordAssetGroupsGridData.findIndex(row => row.rowId == rowId);
            component.showFindForm();
        });
    }

    assetFamilyFindFormGridClickOK(selectedRows: AssetFamilyFindFormEvent) {
        hideModal('#assetFamilyQuery');
        if (selectedRows && selectedRows.length > 0) {
            this.domain.recordAssetGroupsGridData[this.updatedRecordAssetRowIndex].assetValue = selectedRows[0].toolFamily;
            this.dataModified();
            this.updatePreviewElement();
        }
        this.updatedRecordAssetRowIndex = -1;
    }

    openAssetNumberFindForm(rowId: number) {
        this.findFormLoaded.tipAssetNumberFindForm = true;
        this.assetNumberFindFormComponent.loadComponent().then(component =>{
            this.updatedRecordAssetRowIndex = this.domain.recordAssetGroupsGridData.findIndex(row => row.rowId == rowId);
            component.showFindForm();
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        hideModal('#assetNumberQuery');
        if (rows && rows.selectedRows.length > 0) {
            this.domain.recordAssetGroupsGridData[this.updatedRecordAssetRowIndex].assetValue = rows.selectedRows[0].toolNum;
            this.dataModified();
            this.updatePreviewElement();
        }
        this.updatedRecordAssetRowIndex = -1;
    }

    formDataOnlyElementTypes () {
        return [ 'checkbox', 'date', 'datetimewithstamp', 'textarea', 'attachmentbarWithTextarea', 'dropdown', 'radiogroup' ];
    }

    segmentTypeChanged () {
        this.selectedElementType = lodash.cloneDeep(this.segmentTypeList.find(x => x.name === this.selectedElementType.name));
        if (this.newRecord && this.selectedElementType.id == 'recordAsset') {
            this.setDefaultForRecordAsset();
        }
        if (this.formDataOnlyElementTypes().findIndex(id => id == this.selectedElementId.id) == -1) {
            this.segmentRecord.segmentStyle = 'F';
        }
        if (this.newRecord && this.segmentRecord.appliesToRI && this.selectedElementType.id == 'receiverInterface') {
            this.filterReceiverInterfaceSegmentOptions();
        } else if (!this.objectIsEmpty(this.segmentRecord)) {
            this.dataModified();
            this.updatePreviewElement();
        }
        if(this.selectedElementType.id == 'spcDataEntry' && this.segmentNameMaxLength == 40) {
            if(this.segmentRecord.label && this.segmentRecord.label.length > 20 ) {
                this.segmentRecord.label = this.segmentRecord.label.slice(0,20);
            }
            this.segmentNameMaxLength = 20;
        } else if(this.segmentNameMaxLength == 20) {
            this.segmentNameMaxLength = 40;
        }
    }

    onRICheckBoxSelect() {
        if (this.newRecord && this.segmentRecord.appliesToRI && this.selectedElementType.id == 'receiverInterface') {
            this.filterReceiverInterfaceSegmentOptions();
        }
    }

    filterReceiverInterfaceSegmentOptions() {
        let alreadyUsedReceiverFields = [];
        this.filteredReceiverIntefaceFieldList = lodash.cloneDeep(this.receiverIntefaceFieldList);
        let params: FindCustomElementsRequestDTO = {
            "elementType":            "receiverInterface",
            "businessUnit":           this.userData.businessUnit,
            "isFromDataSegmentQuery": true,
            "RStatus":                "A"
        };
        this.dataSegmentDetailService.findCustomElement(params).subscribe(data => {
            let customElements = data.customElements;
            if (customElements) {
                customElements.forEach(element => {
                    let attributes = JSON.parse(element.attributes);
                    alreadyUsedReceiverFields.push(attributes.receiverInterfaceField);
                });
                this.filteredReceiverIntefaceFieldList = this.filteredReceiverIntefaceFieldList.filter(item => !alreadyUsedReceiverFields.includes(item));
                if (this.filteredReceiverIntefaceFieldList.length === 0) {
                    this.warningMessage = this.vari[0].ALL_CUSTOM_FIELD_LINKED;
                    showModal('#warningModal');
                    this.cancelChanges();
                } else {
                    this.dataModified();
                    this.updatePreviewElement();
                }
            }
        });
    }

    setDefaultForRecordAsset() {
        this.domain.recordAssetGroupsGridData = [];
        this.assetFamilyGroupGrid = [];
        this.assetNumberGroupGrid = [];
        this.segmentRecord.assetInputType = 'assetNumber';
        let dataGrid = this.recordAssetGroupsGridComponent.getGridInstance();
        if (dataGrid) {
            dataGrid.columnOption("assetValue", "caption", this.vari[0].ASSET_NUMBER_TO_CAPTURE);
            dataGrid.columnOption("assetValue", "cellTemplate", this.getViewCellTemplateForAssetGrid());
            dataGrid.columnOption("assetValue", "editCellTemplate", this.getEditCellTemplateForAssetGrid());
        }
        this.clearAssetInputs();
        this.setAssetInputLabel();
    }

    testConnection() {
        if (this.vari[0].GET_REQUEST_URL_PREFIX && this.vari[0].GET_REQUEST_URL_PREFIX != null) {
            let url = this.vari[0].GET_REQUEST_URL_PREFIX;
            let params = {
                "deviceId":      this.segmentRecord.machineDataDeviceId ? this.segmentRecord.machineDataDeviceId : "",
                "testName":      this.segmentRecord.machineDataTestName ? this.segmentRecord.machineDataTestName : "",
                "orderNumber":   "",
                "operationCode": ""
            };
            this.dataSegmentDetailService.getInspectMachineFuncResponse(url, params).then(data=>{ //! api call returns any, not promise
                if ((data as any)?.message) {
                    this.messageDialogBoxService.show(this.vari[0].CONNECTION_FAILED + "\n " + this.getVariMessage((data as any).message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.messageDialogBoxService.show(this.vari[0].CONNECTION_SUCCESS, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }, response => {
                this.messageDialogBoxService.show(this.vari[0].CONNECTION_FAILED, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        }
    }

    getRecordAssetGroupsGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'groupName',
                "allowEditing": !this.domain.viewOnly && !this.screenIsViewOnly,
                "caption":      lang['GROUP_NAME']
            },
            {
                "alignment":    'center',
                "dataField":    'groupNo',
                "allowEditing": !this.domain.viewOnly && !this.screenIsViewOnly,
                "caption":      lang['GROUP']
            },
            {

                "alignment":    'center',
                "dataField":    'assetValue',
                "allowEditing": !this.domain.viewOnly && !this.screenIsViewOnly,
                "caption":      lang['ASSET_NUMBER_TO_CAPTURE'],
                "cellTemplate": this.getViewCellTemplateForAssetGrid(),
                "editCellTemplate": this.getEditCellTemplateForAssetGrid()
            },
            {
                "alignment":          'center',
                "dataField":          'isRequired',
                "dataType":           "boolean",
                "allowEditing":       !this.domain.viewOnly && !this.screenIsViewOnly,
                "caption":            lang['REQUIRED'],
                "calculateCellValue": (data)=>{
                    let cellvalue = data.isRequired == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value, currentRowData){
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            }
        ];
        return columns;
    }
    
    updateCorrespondingRecordAssetGroupsGridRows(fieldName: string, gridIdx: number) {
        if (gridIdx != -1) {
            if (fieldName === "groupName" || fieldName === "groupNo") {
                let updatedRow = this.domain.recordAssetGroupsGridData[gridIdx];
                this.domain.recordAssetGroupsGridData.forEach(item => {
                    if (item.groupNo == updatedRow.groupNo) {
                        item.groupName = updatedRow.groupName;
                    }
                });
            }
            this.dataModified();
            this.updatePreviewElement();
        }
    }

    getRecordAssetGroupsGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.recordAssetGroupsGridContainer);

        gridConfig.columns = this.getRecordAssetGroupsGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": self.gridCanEdit,
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType === "dataRow") {
                if (e.dataField === "groupName") {
                    e.editorOptions.maxLength = 45;
                    e.editorOptions.onValueChanged = (args) => {
                        let idx = this.domain.recordAssetGroupsGridData.findIndex(row => row.rowId == e.row.data.rowId);
                        this.domain.recordAssetGroupsGridData[idx].groupName = args.value;
                        this.updateCorrespondingRecordAssetGroupsGridRows("groupName", idx);
                    };
                }
                if (e.dataField === "groupNo") {
                    e.editorOptions.onValueChanged = (args) => {
                        let idx = this.domain.recordAssetGroupsGridData.findIndex(row => row.rowId == e.row.data.rowId);
                        let updatedRow = this.domain.recordAssetGroupsGridData[idx];
                        let previousRecordsOfThisGroup = this.domain.recordAssetGroupsGridData.filter(row => row.groupNo == args.value && row.rowId != updatedRow.rowId);
                        if (previousRecordsOfThisGroup.length > 0 && (previousRecordsOfThisGroup[0].isRequired == "T" || updatedRow.isRequired == "T")) {
                            updatedRow.groupNo = args.previousValue;
                        } else {
                            self.domain.recordAssetGroupsGridData[idx].groupNo = args.value;
                            self.updateCorrespondingRecordAssetGroupsGridRows("groupNo", idx);
                        }
                    };
                }
                if (e.dataField == "isRequired") {
                    e.editorOptions.onValueChanged = (args) => {
                        let idx = this.domain.recordAssetGroupsGridData.findIndex(row => row.rowId == e.row.data.rowId);
                        let updatedRow = self.domain.recordAssetGroupsGridData[idx];
                        let otherRowsWithSameGroup = self.domain.recordAssetGroupsGridData.filter(row => row.groupNo == updatedRow.groupNo);
                        if (otherRowsWithSameGroup && otherRowsWithSameGroup.length > 1 && args.value) {
                            e.setValue(args.previousValue);
                        } else {
                            self.domain.recordAssetGroupsGridData[idx].isRequired = args.value ? "T" : "F";
                            self.updateCorrespondingRecordAssetGroupsGridRows("isRequired", idx);
                        }
                    };
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([e.rowIndex]);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig['height'] = 250;

        return gridConfig;
    }

    addNewRecordAssetGroup() {
        let newRecordAssetGroupsRow: any = {};
        this.updatedRecordAssetRowIndex = -1;
        var gridData = lodash.cloneDeep(this.domain.recordAssetGroupsGridData);
        var highestGroup = 0;
        if (gridData && gridData.length > 0) {
            gridData.sort((a, b) => {
                if (Number(a.groupNo) < Number(b.groupNo)) {
                    return -1;
                } else if (Number(a.groupNo) > Number(b.groupNo)) {
                    return 1;
                } else {
                    return 0;
                }
            });
            highestGroup = Number(gridData[gridData.length - 1].groupNo);
        }
        newRecordAssetGroupsRow.groupNo = highestGroup + 1;
        newRecordAssetGroupsRow.rowId = this.newRecordAssetGroupsGridRowId;
        this.newRecordAssetGroupsGridRowId += 1;
        newRecordAssetGroupsRow.groupName = "";
        newRecordAssetGroupsRow.assetValue = "";
        newRecordAssetGroupsRow.isRequired = "T";
        this.domain.recordAssetGroupsGridData.push(newRecordAssetGroupsRow);
        this.dataModified();
        this.updatePreviewElement();
    }

    deleteRecordAssetGroup() {
        let dataGrid = this.recordAssetGroupsGridComponent.getGridInstance();
        let rowKeys = dataGrid.getSelectedRowKeys();
        if (rowKeys && rowKeys.length > 0) {
            let warningMsg = this.vari[0].DELETE_RECORD_CONFIRM;
            this.messageDialogBoxService.show(warningMsg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let index = this.domain.recordAssetGroupsGridData.indexOf(rowKeys[0]);
                    this.domain.recordAssetGroupsGridData.splice(index, 1);
                    this.updatePreviewElement();
                }
            });
        }
    }

    validateAssetValue(e: ValueChangedEvent, rowId) {
        let assetValue = e.value;
        let previousValue = e.previousValue;
        let params: CustomElementCreateRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "elementType":  "recordAsset"
        };
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            params.assetNumber = assetValue;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            params.assetFamily = assetValue;
        }
        let idx = this.domain.recordAssetGroupsGridData.findIndex(row => row.rowId == rowId);
        //TODO: If get time just all asset type or asset family in the controller first time and then validate.
        this.dataSegmentDetailService.validateAssetNumberOrFamily(params).subscribe(data => {
            if ((data as any).message) {
                this.warningMessage = this.getVariMessage((data as any).message);
                this.messageDialogBoxService.show(this.getVariMessage((data as any).message), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.domain.recordAssetGroupsGridData[idx].assetValue = previousValue;
            } else {
                this.domain.recordAssetGroupsGridData[idx].assetValue = assetValue.toUpperCase();
            }
        });
    }

    shouldValidateDataSegmentValue() {
        let needToValidateElements = [ 'customDataCalculation', 'number', 'spcDataEntry', 'timeControlled', 'timeLapseEvent' ];
        return needToValidateElements.includes(this.selectedElementType?.id);
    }

    prepareRadioOptionsForPreview() {
        if (this.domain.saveDataDisable && this.previewElement.attributes) {
            let lData = JSON.parse(this.previewElement.attributes);
            for (let key in lData) {
                this.previewElement[key] = lData[key];
            }
        } else if (this.previewElement.radioGroupOptions && typeof this.previewElement.radioGroupOptions == "string") {
            //* while creating or updating
            this.previewElement.radioGroupOptions = this.previewElement.radioGroupOptions.split(",");
        }
        //* checked default radio option
        if (this.previewElement.defaultSelectedOption) {
            let dataSource = {
                "defaultSelectedOption": this.previewElement.defaultSelectedOption
            };
            this.previewElement.dataSource = dataSource;
            this.previewElement.bindValue = "defaultSelectedOption";
        }
    }
    
    getViewCellTemplateForAssetGrid() {
        let viewCellTemplate = '';
        if (!this.domain.viewOnly && !this.screenIsViewOnly) {
            if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetNumber') {
                viewCellTemplate = 'recordAssetGroupsAssetNumberViewTemplate';
            } else if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetFamily') {
                viewCellTemplate = 'recordAssetGroupsAssetFamilyViewTemplate';
            }
        }

        return viewCellTemplate;
    }

    getEditCellTemplateForAssetGrid() {
        let editCellTemplate = '';
        if (!this.domain.viewOnly && !this.screenIsViewOnly) {
            if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetNumber') {
                editCellTemplate = 'recordAssetGroupsAssetNumberEditTemplate';
            } else if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetFamily') {
                editCellTemplate = 'recordAssetGroupsAssetFamilyEditTemplate';
            }
        }
        return editCellTemplate;
    }

    private hasDuplicatesInDropdownOptions(array: string[]): boolean {
      const trimmedArray = array.map(item => item.trim()).filter(item => item.length > 0);
      const seen = new Set<string>();

      for (const item of trimmedArray) {
          if (seen.has(item)) {
              return true;
            }
          seen.add(item);
      }
      return false;
  }

    validateDefaultRadioGroupOption(): void {
        if (this.selectedElementType?.id === 'radiogroup' &&
            this.segmentRecord.defaultSelectedOption &&
            this.segmentRecord.radioGroupOptions) {

            const radioOptions = this.segmentRecord.radioGroupOptions.split(',')
                .map(opt => opt.trim())
                .filter(opt => opt !== '');
            const defaultOption = this.segmentRecord.defaultSelectedOption.trim();

            // Case-insensitive comparison to handle potential case mismatches
            const defaultOptionLower = defaultOption.toLowerCase();
            const radioOptionsLower = radioOptions.map(opt => opt.toLowerCase());

            if (defaultOption && !radioOptionsLower.includes(defaultOptionLower)) {
                this.warningMessage = 'Default Radio Group Option value "' + defaultOption + '" does not exist in Radio Group Options. Please ensure the default option is included in the comma-separated list.';
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => {
                        const defaultRadioField = document.getElementById('dataSegmentDetail5') as HTMLInputElement;
                        if (defaultRadioField) {
                            defaultRadioField.focus();
                        }
                    }, 100);
                });
            }
        }
    }
}