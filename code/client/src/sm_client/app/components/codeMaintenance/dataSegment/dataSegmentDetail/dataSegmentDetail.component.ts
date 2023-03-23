// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { DataSegmentDetailService } from './dataSegmentDetail.service';
import { DataSegmentDomain } from '../dataSegment.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { DataSegmentCommonController } from '../dataSegmentCommon.controller';
import { DataSegmentService } from '../dataSegment.service';
import angular from 'angular';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GetInventoryRecordForTransactionOutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutRequestDTO.model';
import { TCMInventoryRecordDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventoryRecordDTO.model';

@Component({
    selector: 'data-segment-detail',
    templateUrl: './dataSegmentDetail.html'
})
export class DataSegmentDetail extends DataSegmentCommonController implements OnInit, OnDestroy, AfterViewInit {
    currentInvItemNumberSelectedRecord: any;
    dataSegmentDetailService: DataSegmentDetailService;
    dataSegmentService: DataSegmentService;
    domain: DataSegmentDomain;
    filteredReceiverIntefaceFieldList: any[];
    findFormLoaded: any;
    methods: string[];
    methodDesc: string;
    methodDescs: any;
    messageDialogBoxService: MessageDialogBoxService;
    newDataSegmentRecord: any;
    nextTimeLapseId: number;
    oldSegmentStyle: any;
    pieceSegmentTypeList: { id: string; name: any; }[];
    receiverIntefaceFieldList: string[];
    record: any;
    segmentRecord: any;
    segmentTypeList: { id: string; name: any; }[];
    selectedElementType: any;
    sortableOptionsCustomDataCaptureView: any;
    submitData: any;
    toleranceValidationList: { id: string; name: any; }[]
    uiRouter: UIRouter;
    vari: any[];
    
    //* grid containers
    customDataCalcGridContainer: string;
    dataSegmentHistoryGridContainer: string;
    invItemNumberGridContainer: string;
    recordAssetGroupsGridContainer:string;
    timeLapseEventListGridConainer: string;

    //* data grids
    @ViewChild(GridComponent) dataSegmentHistoryDataGrid: GridComponent;
    @ViewChild(GridComponent) invItemNumberDataGrid: GridComponent;
    @ViewChild(GridComponent) timeLapseEventListDataGrid: GridComponent;

    //* grid names
    dataSegmentHistoryGenericName: string;
    invItemNumberGridGenericName: string;
    timeLapseEventListGenericName: string;

    //* grid data
    invItemNumberGridData: TCMInventoryRecordDTO[];
    timeLapseEventListData: any[];

    //* grid configs
    customDataCalcGridConfig: TipGridConfig<any>;
    invItemNumberGridConfig: TipGridConfig<any>;
    recordAssetGroupsGridConfig: TipGridConfig<any>;

    //* grid helpers
    customDataCalGridHelper: GridHelper;
    dataSegmentHistoryGridHelper: GridHelper;
    invItemNumberGridHelper: GridHelper;
    recordAssetGroupGridHelper: GridHelper;
    timeLapseEventListGridHelper: GridHelper;

    //* flags
    editCustomDataRow: boolean;
    initializedAppliesTo: boolean;
    isFirstTimeLapseRow: boolean;
    isTimeLapseRowInsertEditing: boolean;
    gridCanEdit: boolean;
    newRecord: boolean;
    readOnly: boolean;
    screenIsViewOnly: boolean;

    numOfCurrentCustomRows: number;
    currentCustomGrid: any;
    updatedRecordAssetRowIndex: number;
    showRecordAssetGroupGrid: any;
    assetNumberGroupGrid: any;
    assetFamilyGroupGrid: any[];
    previousAssetInputType: any;
    newRecordAssetGroupsGridRowId: number;

    constructor(
        dataSegmentDetailService: DataSegmentDetailService,
        dataSegmentDomain: DataSegmentDomain,
        dataSegmentService: DataSegmentService,
        tipSharedService: TipSharedService
    ) {
        super('dataSegmentDetail', tipSharedService, dataSegmentDomain);
        super.activate(); //! in dataSegmentDetail.controller.js, this was called in between variable initialization. could this cause any issue?

        this.dataSegmentDetailService = dataSegmentDetailService;
        this.dataSegmentService = dataSegmentService;
        this.domain = dataSegmentDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=>{
            this.vari = this.dataService.returnLanguage();
            this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        });
        this.subscribeToEventQueueService(this.domain, 'SEGMENT_RECORD_CHANGED', ()=>{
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
        // if($stateParams.initNew) {
        //     self.initNew();
        // }

        this.initializeVariables();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        //this.domain.dataGrid = this.dataGrid;

        // this.dataSegmentHistoryGridHelper   = new GridHelper(this.dataService, this.dataSegmentHistoryGridContainer, this.dataSegmentHistoryGenericName, this.dataSegmentHistoryDataGrid.getGridInstance());
        // this.invItemNumberGridHelper        = new GridHelper(this.dataService, this.invItemNumberGridContainer, this.invItemNumberGridGenericName, this.invItemNumberDataGrid.getGridInstance());
        // this.timeLapseEventListGridHelper   = new GridHelper(this.dataService, this.timeLapseEventListGridConainer, this.timeLapseEventListGenericName, this.timeLapseEventListDataGrid.getGridInstance());

        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
        this.invItemNumberGridConfig = this.getListInvItemNumberGridConfig(this);
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);

        this.loadTimeLapseEventListGrid();
        this.loadData();
    }

    initializeVariables(){
        this.record = {};
        this.customDataCalcGridContainer = "dataSegmentCustomDataGridContainer";
        this.editCustomDataRow = false;
        this.dataSegmentHistoryGridContainer = this.enums.DATA_SEGMENT_HISTORY_GRID_CONTAINER;
        this.dataSegmentHistoryGenericName = this.enums.DATA_SEGMENT_HISTORY_GENERIC_NAME;
        this.invItemNumberGridContainer = this.enums.DATA_SEGMENT_INVENTORY_GRID_CONTAINER;
        this.invItemNumberGridGenericName = this.enums.DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME;
        this.invItemNumberGridData = [];
        this.currentInvItemNumberSelectedRecord = {};
        this.recordAssetGroupsGridContainer = this.enums.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER;
        this.timeLapseEventListGridConainer = this.enums.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        this.timeLapseEventListGenericName = this.enums.TIME_LAPSE_EVENT_LIST_GENERIC_NAME;
        this.timeLapseEventListData = [];
        
        this.submitData = {};
        this.methods = [ '%', 'F' ];
        this.receiverIntefaceFieldList = [ 'CUSTOM1', 'CUSTOM2', 'CUSTOM3' ];
        this.toleranceValidationList = this.getToleranceValidationList();
        this.filteredReceiverIntefaceFieldList = angular.copy(this.receiverIntefaceFieldList);
        this.methodDescs = { '%': this.vari[0].PERCENTAGE, 'F': this.vari[0].FIXED_SIZE };
        this.methodDesc = '';
        this.initializedAppliesTo = false;
        this.findFormLoaded = {};
        this.pieceSegmentTypeList = this.dataSegmentService.getPieceSegmentTypeList(this.vari[0]);
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        // this.redirectToState = $stateParams.redirectToState;
        this.newRecord = false;
        this.isFirstTimeLapseRow = true;
        this.nextTimeLapseId = 1;
        this.isTimeLapseRowInsertEditing = false;
        this.oldSegmentStyle = null;
        this.domain.disableNavigation = false;
        this.domain.disableReactivate = false;
        this.sortableOptionsCustomDataCaptureView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true
        };
    }

    validationCheck(): boolean {
        // Add your validations here
        return false;
    }

    saveData(): void {
        if (this.validationCheck()) {
            return;
        }
        // Add your save data logic here

        // use following methods to update/push data in grid and change record after saving
        // record is the record which has been just saved
        // this.codeMaintenanceFormViewComponent.updateRecordInGrid(record, this.filterBy.bind(this));
        // this.codeMaintenanceFormViewComponent.changeRecordTo(record);
        // this.domain.clearFlags();
    }


    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item): boolean {
        // return item.countryCode == record.countryCode;
    }


    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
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

    showWarningMessage(msg: any, decision: any) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    clearInventoryItemNumber() {
        this.submitData.invItemNumber = '';
    }

    methodChanged() {
        this.methodDesc = this.segmentRecord && this.segmentRecord.method && this.methodDescs[this.segmentRecord.method] ? this.methodDescs[this.segmentRecord.method] : '';
    }

    loadData() {
        this.newRecord = false;
        if (this.domain.currentSelectedDataSegment) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedDataSegment);
            let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
            let segmentType = segmentTypeList.find( x => x.id === this.segmentRecord.elementType );
            this.domain.elementType = segmentType ? segmentType.name : this.segmentRecord.elementType;
            this.domain.label = this.segmentRecord.label;
            this.selectedElementType = this.segmentTypeList.find(x => x.id === this.segmentRecord.elementType);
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
            this.segmentRecord.radioGroupOptions = this.segmentRecord.radioGroupOptions && this.segmentRecord.radioGroupOptions.length > 0 ? this.segmentRecord.radioGroupOptions.join() : "";
            this.segmentRecord.dropDownOptions = this.segmentRecord.dropdownselection && this.segmentRecord.dropdownselection.length > 0 ? this.segmentRecord.dropdownselection.join() : "";
            if (this.segmentRecord.elementType == "customDataCalculation") {
                this.domain.customDataCalcGridData = this.segmentRecord.customGrid ? this.segmentRecord.customGrid : [];
                this.numOfCurrentCustomRows = this.domain.customDataCalcGridData.length;
                this.currentCustomGrid = angular.copy(this.domain.customDataCalcGridData);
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

    findNewRecordAssetGroupRowId() {
        let gridData = angular.copy(this.domain.recordAssetGroupsGridData);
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

    getListInvItemNumberGridConfig(self: this) {
        let gridConfig = GridComponent.getGridDefaultConfig<any>(this.invItemNumberGridContainer);

        gridConfig.columns = self.dataSegmentDetailService.getInvItemNumberGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = { "mode": 'infinite' };
        gridConfig.height = 200;

        gridConfig.onRowClick = (e) => { };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            this.invItemNumberGridData = e.component.getVisibleRows().map(row => row.data);
            if (self.invItemNumberGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.currentInvItemNumberSelectedRecord;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    self.currentInvItemNumberSelectedRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(this.currentInvItemNumberSelectedRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.currentInvItemNumberSelectedRecord = e.component.getSelectedRowsData()[0];
        };

        return gridConfig;
    }

    getInvItemNumberGridDataList() {
        let params: GetInventoryRecordForTransactionOutRequestDTO = {
            "inventoryItemNumber": this.submitData.invItemNumber,
            "businessUnit":        this.userData.businessUnit
        };
        this.dataSegmentDetailService.getInventoryItemNumberRecords(params).toPromise().then(result => {
            if (result.message) {
                let msg = result.message;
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

    filterSegmentTypeList() {
        if (this.segmentRecord) {
            let sortedSegmentTypeList = [];
            if ((this.segmentRecord.appliesToOperation == 'T' || this.segmentRecord.appliesToOperation == true) &&
                    (this.segmentRecord.appliesToAM != 'T' || this.segmentRecord.appliesToAM == false) &&
                    (this.segmentRecord.appliesToDM != 'T' || this.segmentRecord.appliesToDM == false) &&
                    (this.segmentRecord.appliesToGT != 'T' || this.segmentRecord.appliesToGT == false) &&
                    (this.segmentRecord.appliesToSN != 'T' || this.segmentRecord.appliesToSN == false) &&
                    (this.segmentRecord.appliesToCA != 'T' || this.segmentRecord.appliesToCA == false) &&
                    (this.segmentRecord.appliesToNC != 'T' || this.segmentRecord.appliesToNC == false) &&
                    (this.segmentRecord.appliesToRI != 'T' || this.segmentRecord.appliesToRI == false) &&
                    (this.segmentRecord.appliesToIP != 'T' || this.segmentRecord.appliesToIP == false) &&
                    (this.segmentRecord.appliesToCH != 'T' || this.segmentRecord.appliesToCH == false) &&
                    (this.segmentRecord.appliesToSR != 'T' || this.segmentRecord.appliesToSR == false) &&
                    (this.segmentRecord.appliesToAPQ != 'T' || this.segmentRecord.appliesToAPQ == false) &&
                    (this.segmentRecord.appliesToRSK != 'T' || this.segmentRecord.appliesToRSK == false) &&
                    (this.segmentRecord.appliesToFME != 'T' || this.segmentRecord.appliesToFME == false) &&
                    (this.segmentRecord.appliesToCM != 'T' || this.segmentRecord.appliesToCM == false) &&
                    (this.segmentRecord.appliesToFleetManagement != 'T' || this.segmentRecord.appliesToFleetManagement == false)) {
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
            return sortedSegmentTypeList.sort((a, b) => (a.name > b.name) ? 1 : -1);
        }
    }

    isSegmentStyleDisabled () {
        switch (this.selectedElementType.id) {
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
        if (this.segmentRecord && !angular.equals(this.segmentRecord, {})) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
            if (this.segmentRecord.rstatus == 'I') {
                this.screenIsViewOnly = true;
            }
        }
        this.gridCanEdit = !this.domain.viewOnly || !this.screenIsViewOnly;
        this.domain.saveDataDisable = true;
    }
}
