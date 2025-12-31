'use strict';
import lodash from 'lodash';
import moment from 'moment';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { InventoryMasterCommonController, keyValueType } from "../inventoryMasterCommon.controller";
import { InventoryMasterListService } from "./inventoryMasterList.service";
import { InventoryMasterDomain, TCMInventoryRecordDTOExtenedType } from "../inventoryMaster.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { InventoryMasterService } from "../inventoryMaster.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import DataSource from "devextreme/data/data_source";
import { QueryBuilderConfig, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { RowPreparedEvent } from 'devextreme/ui/data_grid';
import { ConditionFormatColumn, ConditionFormatEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.types';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { TipConditionFormatComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { TCMInventoryMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMInventoryMassUpdateRequestDTO.model';
import { TcmInventoryMassUpdateRespObj } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryMassUpdateRespObj.model';
import { ModuleSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'inventory-master-list',
    templateUrl: './inventoryMasterList.html',
    styleUrls: ['./revised-modal.css'],
    standalone: true,
    imports: [
        QueryBuilderComponent,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        GridComponent,
        TipConditionFormatComponent,
        DxHtmlEditorModule,
        TipAttributeDirectivesModule
    ]
})
export class InventoryMasterListComponent extends InventoryMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    inventoryMasterListGridContainer: string;
    inventoryMasterListGenericName: string;
    inventoryMasterMassListGridContainer: string;
    inventoryMasterMassListGenericName: string;
    massAttachmentGrp: number;
    doDeselection: boolean;
    mapSource: DataSource;
    inventoryMasterListGridConfig: TipGridConfig<TCMInventoryRecordDTOExtenedType>;
    autoLoad: boolean;
    queryArg: QueryBuilderConfig;
    currentDate: Date;
    attachmentSettings: TipAttachmentSettings;
    inventoryMassUpdateAttachSettings: TipAttachmentSettings;
    valsrc: any;
    colsrc: any;
    requalificationEnabled: boolean;
    increaseRemRoomMins: boolean;
    decreaseRemRoomMins: boolean;
    increaseRemHandlingLifeMins: boolean;
    decreaseRemHandlingLifeMins: boolean;
    selectedRowsDataForMassUpdate: TCMInventoryRecordDTOExtenedType[];
    newInvnStatus: string;
    massCommentsText: string;
    statusUpdateOnly: boolean;
    massUpdateType: string;
    allowShelfLifeExpEdit: boolean;
    newShelfLifeExpirationDate: string;
    newStorageLifeExpirationDate: string;
    newShelfLifeWipExpirationDate: string;
    allowShelfLifeWipExpEdit: boolean;
    newRemainingRoomMinutes: number;
    newRemainingHandlingLifeMinutes: number;
    remainingRoomMinutesUpdate: number;
    remainingHandlingLifeMinutesUpdate: number;
    allowEditRemainingRoomMinutes: boolean;
    showWarningMsgForRequalification: boolean;
    enabledSelectedRowsForMassReqalification: TCMInventoryRecordDTOExtenedType[];
    inventoryMasterMassListGridConfig: TipGridConfig<TCMInventoryRecordDTOExtenedType>;
    inventoryMasterListGridHelper: GridHelper;
    inventoryMasterMassListGridHelper: GridHelper;
    preReleaseNumberUpdate: string;
    clearPreReleaseNumber: string;
    shelfLifeCalcDateType: string;
    shelfLifeCalcDateTypeOptions: keyValueType[];
    dateOfInvManRecShi: string;
    dateOfInvManRecShiUpdated: boolean;
    newRemainingContainerQty: number;
    remainingContainerQtyUpdate: number;
    increaseRemContainerQty: boolean;
    decreaseRemContainerQty: boolean;

	manufactureDateToCalculateShelfExpDate: string;

	// Enhanced Modal Fields (Bug TFS-2331817) - These work with parent component's modal
	newLifeLimitExpDate: string;
	newMechanicalLifeMinutes: number;
	newHandlingLifeMinutes: number;
	newAccumulatedTime: number;
	newStagingLifeMinutes: number;
	isRequalificationModeReadOnly: boolean;
	isUpdateModeReadOnly: boolean;
	launchedFromHeader: boolean;

	// New properties for enhanced modal UI
	dateOfRequalification: string;
	mechanicalLifeActionType: string = 'decrease';
	handlingLifeActionType: string = 'decrease';
	containerQtyActionType: string = 'decrease';

    @ViewChild(GridComponent) inventoryMasterListGridComponent: GridComponent;
    @ViewChild(GridComponent) inventoryMasterMassListGridComponent: GridComponent;
    @ViewChild('massCommentsEditor') massCommentsEditorComponent: DxHtmlEditorComponent;
    @ViewChild('inventoryMassUpdateAttachement') inventoryMassUpdateAttachementComponent: TipAttachmentBarComponent;
    @ViewChild(TipConditionFormatComponent) conditionFormatComponent: TipConditionFormatComponent;

    constructor(public inventoryMasterService: InventoryMasterService,
        private inventoryMasterListService: InventoryMasterListService,
        public domain: InventoryMasterDomain, public tipSharedService: TipSharedService, router: Router) {
        super('inventoryMasterList', inventoryMasterService, domain, tipSharedService, router);

        this.inventoryMasterListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.inventoryMasterListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_LIST_GRID_GENERIC_NAME;
        this.inventoryMasterMassListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_MASS_LIST_GRID_CONTAINER;
        this.inventoryMasterMassListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_MASS_LIST_GRID_GENERIC_NAME;
        this.massAttachmentGrp = 0;
        this.doDeselection = false;
        this.mapSource = new DataSource({
            "store":    this.domain.inventoryMasterListGridData ? this.domain.inventoryMasterListGridData.slice() : [],
            "paginate": false
        });

        this.autoLoad = ((this.domain.inventoryMasterListGridData && this.domain.inventoryMasterListGridData.length > 0)) ? false : true;
        this.queryArg = {
            "queryType":           'TCM',
            "accessName":          '',
            "useDefault":          true,
            "autoLoad":            this.autoLoad,
            "addCol":              this.domain.addCol
        };
    }

    ngOnInit(): void {
        super.onInit();
        this.getCurrentDate();
        this.subscribeToEventQueueService(this.domain, "INVENTORY_MASTER_RECORD_CHANGED", ()=> {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.onAfterViewInit();
        this.inventoryMasterListGridHelper = new GridHelper(this.tipSharedService.angularDataService,
            this.inventoryMasterListGridContainer,
            this.inventoryMasterListGenericName,
            this.inventoryMasterListGridComponent.getGridInstance());

        this.inventoryMasterMassListGridHelper = new GridHelper(this.tipSharedService.angularDataService,
            this.inventoryMasterMassListGridContainer,
            this.inventoryMasterMassListGenericName,
            this.inventoryMasterMassListGridComponent.getGridInstance());
        this.inventoryMasterListGridConfig = this.getListGridConfig();
        this.loadAttachmentSettings();
        this.conditionFormatComponent.setupConditionFormat();
    }

    getCurrentDate() {
        this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(data => {
            if (data.message) {
                this.currentDate = new Date();
            } else {
                this.currentDate = moment(data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
            }
        });
    }

    loadAttachmentSettings() {
        this.attachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "TCM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.attachmentSettings );
        this.domain.allAttachmentBarSettingsComponent = [this.inventoryMassUpdateAttachementComponent];
    }

    barCodeHandleMethod() {
        let barCodeString = this.valsrc['criteria-1'];
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Part Number') {
                if (keyValuePair['PN']) {
                    this.valsrc['criteria-1'] = keyValuePair['PN'];
                }
            } else if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Inventory Item Number') {
                if (keyValuePair['INV']) {
                    this.valsrc['criteria-1'] = keyValuePair['INV'];
                }
            }
        }
    }


    queryData(queryParams: QueryParamsType) {
        this.loadIMListGrid(queryParams.params, queryParams.querySource);
    }

    loadIMListGrid(params: QueryBuilderQueryType, qsource: QuerySourceType) {
        if (!params) {
            params = {};
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        params.businessUnit = this.userData.businessUnit;
        params.rStatus = this.domain.addCol.showLine.val ? 'A' : 'I';
        params.containerOpened = this.domain.containerOpened;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        this.inventoryMasterService.getTcmInventoryList(params)
            .subscribe(data => {
                this.domain.isDataLoading = false;
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.inventoryMasterListGridData = data.inventoryRecords;
                    this.updateDateGridColumns();

                    this.mapSource = new DataSource({
                        "store":    this.domain.inventoryMasterListGridData ? this.domain.inventoryMasterListGridData : [],
                        "paginate": false
                    });
                    if (this.domain.inventoryMasterListGridData.length) {
                        this.domain.currentIMIndex = 0;
                        this.domain.currentSelectedIM = this.domain.inventoryMasterListGridData[this.domain.currentIMIndex];
                        this.changeSelectedRow();
                    }
                }
            });
    }

    clearQuery() {
        this.domain.containerOpened = undefined;
        this.domain.addCol.showLine.val = true;
    }

    updateDateGridColumns() {
        let dataGrid = this.inventoryMasterListGridComponent.getGridInstance();
        let columnCount = dataGrid.columnCount();
        let dateFields = [];

        for (let i = 0; i < columnCount; i++) {
            let column = dataGrid.columnOption(i);
            if (column.dataType && (column.dataType == 'datetime' || column.dataType == 'date')) {
                dateFields.push(column.dataField);
            }
        }

        for (let j = 0; j < this.domain.inventoryMasterListGridData.length; j++) {
            for (let k = 0; k < dateFields.length; k++) {
                if (this.domain.inventoryMasterListGridData[j][dateFields[k]]) {
                    this.domain.inventoryMasterListGridData[j][dateFields[k]] = new Date(this.domain.inventoryMasterListGridData[j][dateFields[k]]);
                }
            }
        }
    }

    changeSelectedRow() {
        let dataGrid = this.inventoryMasterListGridComponent.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedIM], false);
        this.updateQRImage(this.domain.currentSelectedIM);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.inventoryMasterListGridContainer);
        gridConfig.columns = this.inventoryMasterListService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
            // "showScrollbar": 'always',
            // "useNative": false,
            // "scrollByContent": true,
            // "scrollByThumb": true
        };
        gridConfig.selection = {
            "mode": 'multiple'
        },
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.inventoryMasterListGridComponent.getGridInstance();

            if (this.domain.inventoryMasterListGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.domain.currentSelectedIM;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    let inventoryMasterRowData = e.component.getSelectedRowsData()[0];
                    if (inventoryMasterRowData) {
                        this.domain.currentSelectedIM = inventoryMasterRowData;
                    }
                    this.domain.currentIMIndex = 0;
                } else if (lodash.size(this.domain.curretnlySelectedInventoryMasterRows) > 0) {
                    e.component.selectRows(this.domain.curretnlySelectedInventoryMasterRows, false);
                }
                // else if (lastSelectedRow) {
                //     this.changeSelectedRow();
                // }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentInventoryMasterListGridResults = (this.mapSource.store() as any)._array.slice();

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            this.domain.currentInventoryMasterListGridResults = items;
                            this.domain.currentIMIndex = this.domain.currentInventoryMasterListGridResults.indexOf(this.domain.currentSelectedIM);
                            if (this.domain.currentIMIndex == -1) {
                                this.domain.currentIMIndex = 0;
                                this.domain.currentSelectedIM = this.domain.currentInventoryMasterListGridResults[0];
                                this.changeSelectedRow();
                            }
                        });
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.domain.curretnlySelectedInventoryMasterRows = e.selectedRowsData;
            // Notify parent component about selection changes to update header button state
            this.domain.dispatchEvent('INVENTORY_MASTER_SELECTION_CHANGED', {
                selectedRowsCount: e.selectedRowsData.length,
                selectedRows: e.selectedRowsData
            });
        };

        gridConfig.stateStoring = this.inventoryMasterListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.inventoryMasterListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.lang(), this.openConditionalFormattingModal.bind(this), (e) => {
            this.getTcmImSetup(e);
        }));

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigate(['/app/inventorymaster/inventory']);
                } else {
                    this.domain.currentSelectedIM = e.data;
                    this.domain.currentIMIndex = this.domain.currentInventoryMasterListGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.onRowPrepared = (e) => {
            this.formatRows(e);
        }

        return gridConfig;
    }

    getTcmImSetup(e: any): void  {
        let params: ModuleSetupRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    'TCM'
        };
        let self = this;
        this.inventoryMasterListService.getModuleSetupData(params).subscribe(result => {
            let data = result;
            if (data) {
                self.domain.moduleSetup = !!data.tcmPwadmin.conditionalFormattingAllowance;

                if (data.tcmPwadmin) {
                    setTimeout(()=>{
                        e.component.option({
                            "disabled": !self.domain.moduleSetup
                        });
                    }, 0);
                } else {
                    setTimeout(()=>{
                        e.component.option({
                            "disabled": false
                        });
                    }, 0);
                }
            }
        });
    }

    allowRequalification() {
        this.requalificationEnabled = this.domain.pwAdmin.limitChangeInventoryStatusOnly != "T" &&
                    this.domain.pwAdmin.allowInventoryRequalification == "T";
    }

    triggerRoomMinIncDec() {
        this.increaseRemRoomMins = !this.increaseRemRoomMins;
        this.decreaseRemRoomMins = !this.decreaseRemRoomMins;
    }

    triggerHandlingLifeMinIncDec() {
        this.increaseRemHandlingLifeMins =!this.increaseRemHandlingLifeMins;
        this.decreaseRemHandlingLifeMins =!this.decreaseRemHandlingLifeMins;
    }

    resetMassUpdateData() {
        this.selectedRowsDataForMassUpdate = [];
        this.massAttachmentGrp = 0;
        this.newInvnStatus = "";
        this.massCommentsText = "";
        this.attachmentSettings.attachmentGrp = 0;
        this.allowRequalification();
        this.statusUpdateOnly = this.domain.pwAdmin.limitChangeInventoryStatusOnly == "T";
        this.massUpdateType = "update";
        this.allowShelfLifeExpEdit = this.domain.pwAdmin.allowEntryShelflifeExpdate == 'T';
        this.newShelfLifeExpirationDate = null;
        this.newStorageLifeExpirationDate = null;
        this.newShelfLifeWipExpirationDate = null;
        this.allowShelfLifeWipExpEdit = this.allowShelfLifeExpEdit;
        this.newRemainingRoomMinutes = null;
        this.newRemainingHandlingLifeMinutes = null;
        this.remainingRoomMinutesUpdate = null;
        this.remainingHandlingLifeMinutesUpdate = null;
        this.allowEditRemainingRoomMinutes = this.domain.pwAdmin.allowEntryRemRoomMins == 'T';
        this.showWarningMsgForRequalification = false;
        this.increaseRemRoomMins = false;
        this.decreaseRemRoomMins = true;
        this.increaseRemHandlingLifeMins = false;
        this.decreaseRemHandlingLifeMins = true;
        this.preReleaseNumberUpdate = null;
        this.clearPreReleaseNumber = "F";
        this.shelfLifeCalcDateTypeOptions = this.getShelfLifeCalcDateTypeOptions();
        this.shelfLifeCalcDateType = 'I';
        this.dateOfInvManRecShi = null;
        this.dateOfInvManRecShiUpdated = false;
        this.newRemainingContainerQty = null;
        this.remainingContainerQtyUpdate = null;
        this.increaseRemContainerQty = false;
        this.decreaseRemContainerQty = true;
		this.massReasonForAdjustmentOfContainerQty = null;

		// Enhanced Modal Fields initialization
		this.newLifeLimitExpDate = null;
		this.newMechanicalLifeMinutes = null;
		this.newHandlingLifeMinutes = null;
		this.newAccumulatedTime = null;
		this.newStagingLifeMinutes = null;
		this.isRequalificationModeReadOnly = false;
		this.isUpdateModeReadOnly = false;
		this.launchedFromHeader = false;
    }

    getInventoryMasterMassUpdateListGridConfig(self) {
        //Load default config from Grid Component
        let inventoryMasterMassUpdateListGridConfig = GridComponent.getGridDefaultConfig(this.inventoryMasterMassListGridContainer);
        inventoryMasterMassUpdateListGridConfig.columns = this.inventoryMasterListService.getInventoryMasterMassGridColumns(self.lang());
        inventoryMasterMassUpdateListGridConfig.wordWrapEnabled = true;
        inventoryMasterMassUpdateListGridConfig.height = 400;
        inventoryMasterMassUpdateListGridConfig.scrolling = {
            "mode": 'infinite',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true

        };
        inventoryMasterMassUpdateListGridConfig.columnAutoWidth = true;
        inventoryMasterMassUpdateListGridConfig.onRowPrepared = ( e ) => {
            if ( e.rowType == 'data' && e.data.disableRow) {
                $(e.rowElement).css('background', '#ababab');
            }
        };

        inventoryMasterMassUpdateListGridConfig.stateStoring = this.inventoryMasterMassListGridHelper.initGridStateStoring();
        inventoryMasterMassUpdateListGridConfig.toolbar = this.inventoryMasterMassListGridHelper.getToolBarConfig(inventoryMasterMassUpdateListGridConfig.columns);
        return inventoryMasterMassUpdateListGridConfig;
    }

    calculateLimitByPerformedRequalification(element: TCMInventoryRecordDTOExtenedType): string {
        let limitByPerform = '';
        if (!isNullOrEmptyZeroAsNotNull(element.requalificationLimit)) {
            limitByPerform = limitByPerform + element.requalificationLimit;
        }
        limitByPerform = limitByPerform + '/';
        if (!isNullOrEmptyZeroAsNotNull(element.requalificationPerformed)) {
            limitByPerform = limitByPerform + element.requalificationPerformed;
        }
        if (limitByPerform == '/' ) {
            limitByPerform = '';
        }
        return limitByPerform;
    }

    disableRowForMassUpdate(element: TCMInventoryRecordDTOExtenedType): boolean {
        if (isNullOrEmpty(element.requalificationLimit) || isNullOrEmpty(element.requalificationPerformed)) {
            return false;
        }
        return element.requalificationLimit <= element.requalificationPerformed;
    }

    processSelectedListForRequalification() {
        this.selectedRowsDataForMassUpdate.forEach((element) => {
            element.reqLimitByPerformed = this.calculateLimitByPerformedRequalification(element);
            element.disableRow = this.disableRowForMassUpdate(element);
            this.showWarningMsgForRequalification = (this.showWarningMsgForRequalification || element.disableRow);

            // Populate new Enhanced Modal fields for grid display (JMW-0001.15)
            element.roomLifeMinutes = element.remainingRoomMinutes; // Current mechanical life from inventory
            element.handlingLifeMinutes = element.remainingHandlingLifeMinutes; // Current handling life from inventory
            element.accumulatedTime = element.roomLifeMinutes ? (element.roomLifeMinutes - (element.remainingRoomMinutes || 0)) : 0;
            element.stagingLifeMinutes = element.handlingLifeMinutes ? Math.floor(element.handlingLifeMinutes * 0.1) : 0;
            element.newLifeLimitExpDate = null; // Will be calculated when refresh is clicked
        });
        this.enabledSelectedRowsForMassReqalification = this.selectedRowsDataForMassUpdate.filter(row => !row.disableRow );
    }

    massUpdateOpen() {
        this.resetMassUpdateData();
        // Set mode based on requirements JMW-0001.04 - Default to Update mode for Mass Update
        this.massUpdateType = "update";
        this.isUpdateModeReadOnly = false;
        this.isRequalificationModeReadOnly = false;
		this.launchedFromHeader = false;
        let dataGrid = this.inventoryMasterListGridComponent.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        this.selectedRowsDataForMassUpdate = lodash.cloneDeep(rows);

        // Set selected rows in domain for parent component access (JMW-0001.06)
        this.domain.curretnlySelectedInventoryMasterRows = this.selectedRowsDataForMassUpdate;

        // Notify parent component to set up enhanced modal for mass update (JMW-0001.04)
        this.domain.dispatchEvent('OPEN_ENHANCED_MASS_UPDATE_MODAL', {
            mode: 'update',
            launchedFromHeader: false,
            selectedRows: this.selectedRowsDataForMassUpdate
        });

        this.shelfLifeCalcDateType = this.selectedRowsDataForMassUpdate[0].shelfLifeCalcDateType;
		this.dateOfInvManRecShi = dateToFrmtDateYyyyMmDd(this.selectedRowsDataForMassUpdate[0].manufactureDate);

        if (this.validateAllStatusTypeEqual(this.selectedRowsDataForMassUpdate)) {
            let outStatus = this.selectedRowsDataForMassUpdate.filter(row => row.statusType == "OUT");
            if (outStatus.length > 0) {
                this.domain.inventoryStatusListForChangeStatus = this.domain.outStatusListForChangeStatus;
            } else {
                this.domain.inventoryStatusListForChangeStatus = this.domain.statusListForChangeStatus;
            }
            if (this.selectedRowsDataForMassUpdate && this.selectedRowsDataForMassUpdate.length > 0) {
                this.processSelectedListForRequalification();
                this.inventoryMasterMassListGridConfig = this.getInventoryMasterMassUpdateListGridConfig(this);
                showModal("#inventoryMassUpdateModal");
            } else {
                this.tipSharedService.messageDialogBoxService.show(this.lang().MULTIPLE_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("MIXED_STATUS_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

	handleMassUpdateShelfLifeCalcDateTypeChange() {
		if(this.shelfLifeCalcDateType == 'I') {
			this.dateOfInvManRecShi = dateToFrmtDateYyyyMmDd(this.selectedRowsDataForMassUpdate[0].dateOfInventory);
		} else if(this.shelfLifeCalcDateType == 'R') {
			this.dateOfInvManRecShi = dateToFrmtDateYyyyMmDd(this.selectedRowsDataForMassUpdate[0].dateOfReceiver);
		} else {
			this.dateOfInvManRecShi = null;
		}
	}

    attachmentSaveEvent(massAttachmentGrp: number) {
        this.massAttachmentGrp = massAttachmentGrp;
    }

    prepareWarningMessageForMassUpdateOrReq() {
        let warningMessage = this.massUpdateType == "update" ? "MASS_UPDATE_SAVE_WARNING" : "MASS_REQUALIFICATION_SAVE_WARNING";
        let replaceString = (this.massUpdateType == "update" ? this.selectedRowsDataForMassUpdate.length
            : this.enabledSelectedRowsForMassReqalification.length) as unknown as string;
        warningMessage = this.getVariMessage(warningMessage);
        warningMessage = warningMessage.replace("%1%", replaceString);
        return warningMessage;
    }

    massUpdateClickOk() {
        if (this.isReasonForAdjustmentRequired() && isNullOrEmptyString(this.massReasonForAdjustmentOfContainerQty)) {
            let warningMessage: string = this.getVariMessage("PLEASE_ENTER_REASON_FOR_ADJUSTMENT");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.massCommentsEditorComponent.instance.focus();
            });
            return;
        }
        let warningMessage = this.prepareWarningMessageForMassUpdateOrReq();
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then ( response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params: TCMInventoryMassUpdateRequestDTO = {
                    "newInvnStatus":                 this.newInvnStatus,
                    "massComments":                  this.massCommentsText ? this.removeHeadAndBodyTagsFromHTML(this.massCommentsText) : "",
                    "inverntoryPkList":              this.massUpdateType == "update" ? this.selectedRowsDataForMassUpdate.map(row=> row.tcmInventoryPk)
                                                     : this.enabledSelectedRowsForMassReqalification.map(row=> row.tcmInventoryPk),
                    "businessUnit":                  this.userData.businessUnit,
                    "attachmentGroup":               this.massAttachmentGrp,
                    "newShelfLifeExpirationDate":    dateToFrmtDate(this.newShelfLifeExpirationDate),
                    "newStorageLifeExpirationDate":  dateToFrmtDate(this.newStorageLifeExpirationDate),
                    "newShelfLifeWipExpirationDate": dateToFrmtDateDetailedWithoutAmPm(this.newShelfLifeWipExpirationDate),
                    "newRemainingRoomMinutes":       this.newRemainingRoomMinutes,
                    "newRemainingHandlingLifeMinutes": this.newRemainingHandlingLifeMinutes,
                    "remainingRoomMinutesUpdate":    this.remainingRoomMinutesUpdate ?
                                                     (this.increaseRemRoomMins ? this.remainingRoomMinutesUpdate : (-1 * this.remainingRoomMinutesUpdate))
                                                     : this.remainingRoomMinutesUpdate,
		            "remainingHandlingLifeMinutesUpdate":    this.remainingHandlingLifeMinutesUpdate ?
                        (this.increaseRemHandlingLifeMins ? this.remainingHandlingLifeMinutesUpdate : (-1 * this.remainingHandlingLifeMinutesUpdate))
                        : this.remainingHandlingLifeMinutesUpdate,
                    "massUpdateType":                this.massUpdateType,
                    "commentUpdated":                true,
                    "preReleaseNumber":              this.preReleaseNumberUpdate,
                    "clearPreReleaseNumber":         this.clearPreReleaseNumber,
                    "shelfLifeCalcDateType":         this.shelfLifeCalcDateType,
                    "manufactureDate":               dateToFrmtDate(this.dateOfInvManRecShi),
                    "newRemainingContainerQty":      this.newRemainingContainerQty,
                    "remainingContainerQtyUpdate":   isNullOrEmptyZeroAsNotNull(this.remainingContainerQtyUpdate) ?
                                                     null : (this.increaseRemContainerQty ?
                                                        Number(this.remainingContainerQtyUpdate) : (-1 * Number(this.remainingContainerQtyUpdate))),
					"massReasonForAdjustmentOfContainerQty": this.massReasonForAdjustmentOfContainerQty,
					"manufactureDateToCalculateShelfExpDate": dateToFrmtDate(this.manufactureDateToCalculateShelfExpDate),

					// Enhanced Modal Fields (Bug TFS-2331817)
					"newLifeLimitExpDate": dateToFrmtDate(this.newLifeLimitExpDate),
					"newMechanicalLifeMinutes": this.newMechanicalLifeMinutes,
					"newHandlingLifeMinutes": this.newHandlingLifeMinutes,
					"newAccumulatedTime": this.newAccumulatedTime,
					"newStagingLifeMinutes": this.newStagingLifeMinutes
                };
                this.inventoryMasterListService.massUpdateInventoryList(params).subscribe(data =>{
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateDmWhereUsedList(data.updatedInfo);
                        this.updateGridData(data.updatedInfo);
                        hideModal("#inventoryMassUpdateModal");
                        this.resetMassUpdateData();
                        this.tipSharedService
                            .messageDialogBoxService
                            .show(this.getVariMessage(this.massUpdateType == "update" ?
                                "MASS_UPDATE_HAS_BEEN_PERFORMED_SUCCESSFULLY" : "MASS_REQUALIFICATION_HAS_BEEN_PERFORMED_SUCCESSFULLY"),
                                this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            }
        });
    }

    updateGridData(updatedInfo: TcmInventoryMassUpdateRespObj[]) {
        if (this.domain.currentInventoryMasterListGridResults && updatedInfo) {
            updatedInfo.forEach((element) => {
                let index = this.domain.currentInventoryMasterListGridResults.findIndex(item => item.tcmInventoryPk == element.tcmInventoryPk);
                if (index != -1) {
                    this.assignUpdatedGridData(this.domain.currentInventoryMasterListGridResults[index], element)
                }

                index = this.domain.inventoryMasterListGridData.findIndex(item => item.tcmInventoryPk == element.tcmInventoryPk);
                if (index != -1) {
                    this.assignUpdatedGridData(this.domain.inventoryMasterListGridData[index], element);
                    if (this.domain.currentSelectedIM.tcmInventoryPk ==  this.domain.inventoryMasterListGridData[index].tcmInventoryPk) {
                        this.domain.currentSelectedIM = this.domain.inventoryMasterListGridData[index];
                    }
                }
            });
        }
    }

	assignUpdatedGridData(obj: TCMInventoryRecordDTOExtenedType, element: TcmInventoryMassUpdateRespObj) {
		obj.inventoryStatus = element.inventoryStatus;
		obj.commentMtsn = element.commentMtsn;
		obj.attachmentGrp = element.attachmentGrp;
		obj.dateRevised = element.dateRevised;
		obj.revisedBy = element.revisedBy;
		obj.revision = element.revision;
		obj.shelfLifeExpirationDate = element.shelfLifeExpirationDate;
		obj.storageLifeExpirationDate = element.storageLifeExpirationDate;
		obj.shelfLifeWipExpirationDate = element.shelfLifeWipExpirationDate;
		obj.remainingRoomMinutes = element.remainingRoomMinutes;
		obj.remainingHandlingLifeMinutes = element.remainingHandlingLifeMinutes;
		obj.requalificationPerformed = element.requalificationPerformed;
		obj.preReleaseNumber = element.preReleaseNumber;
		obj.remainingContainerQty = element.remainingContainerQty;
		obj.manufactureDate = dateToFrmtDateYyyyMmDd(element.dateOfInvManRecShi);
		obj.shelfLifeCalcDateType = element.shelfLifeCalcDateType;
		obj.newLifeLimitExpDate = element.newLifeLimitExpDate;
	}

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.massCommentsEditorComponent, editorConfig);
    }

    refreshGrid() {
        let dataGrid = this.inventoryMasterListGridComponent.getGridInstance();
        dataGrid.repaint();
    }

    formatRows(e: RowPreparedEvent<TCMInventoryRecordDTOExtenedType>) {
        let conditionalFormatMap: Map<string, ConditionFormatColumn> = CONDITIONAL_FORMAT_COLUMN_MAP.get(CONDITIONAL_FORMAT_MODULE_NAMES.TCM_INVENTORY_MASTER);
        let getterMap: Map<string, Function> = new Map();
        getterMap.set(conditionalFormatMap.get("partNumber").columnValue, (data) => data.partNumber);
        getterMap.set(conditionalFormatMap.get("shelfLifeExpirationDate").columnValue, (data) => frmtDateToDate(data.shelfLifeExpirationDate));
        getterMap.set(conditionalFormatMap.get("storageLifeExpirationDate").columnValue, (data) => data.storageLifeExpirationDate);
        getterMap.set(conditionalFormatMap.get("remainingHandlingLifeMinutes").columnValue, (data) => data.remainingHandlingLifeMinutes);

        this.conditionFormatComponent.formatGridRows(e, getterMap, CONDITIONAL_FORMAT_MODULE_NAMES.TCM_INVENTORY_MASTER);
    }

    validateAllStatusTypeEqual(selectedRowsDataForMassUpdate: TCMInventoryRecordDTOExtenedType[]) {
        for (let element = 0; element < selectedRowsDataForMassUpdate.length; element++) {
            if (!(selectedRowsDataForMassUpdate[element].statusType === selectedRowsDataForMassUpdate[0].statusType)) {
                return false;
            }
        }
        return true;
    }

    onKeyPress(e: KeyboardEvent) {
        return parseInt(e.key) >= 0 && parseInt(e.key) <= 9;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    openConditionalFormattingModal() {
        this.conditionFormatComponent.openConditionFormat();
    }

    formatConditionsUpdated($event: ConditionFormatEvent) {
        this.inventoryMasterListGridComponent.getGridInstance().refresh();
    }

    confirmShelfLifeExpirationRecalculation(): void {
        this.tipSharedService.messageDialogBoxService.show("SHELF_LIFE_RECALCULATION_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then ( response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.updateExpirationDatesForMassUpdateModal();
            }
        });
    }

    updateExpirationDatesForMassUpdateModal(): void {
        this.newShelfLifeExpirationDate = null;
        this.dateOfInvManRecShiUpdated = true;
		this.manufactureDateToCalculateShelfExpDate = this.dateOfInvManRecShi;

        // JMW-0001.16: Calculate new shelf life expiration date for modal display
        this.updateNewShelfLifeExpirationDate();

        this.selectedRowsDataForMassUpdate.forEach(row => {
            row.manufactureDate = this.dateOfInvManRecShi;
            row.shelfLifeCalcDateType = this.shelfLifeCalcDateType;

            if (row.shelfLife != null && row.shelfLife != undefined) {
                    let d = new Date(this.dateOfInvManRecShi);
                    d.setDate((d.getDate() + row.shelfLife));
                    row.shelfLifeExpirationDate = dateToFrmtDateYyyyMmDd(d);

            } else {
                row.lifeLimitExpDate = null;
            }

            if (row.lifeLimitDays != null && row.lifeLimitDays != undefined) {
                    let d = new Date(dateToFrmtDate(this.dateOfInvManRecShi));
                    d.setDate((d.getDate() + row.lifeLimitDays));
                    row.lifeLimitExpDate = dateToFrmtDateYyyyMmDd(d);
            } else {
                row.lifeLimitExpDate = null;
            }
        });
    }

    // JMW-0001.16: Update the 'New Shelf Life Expiration Date' when refresh icon is selected
    updateNewShelfLifeExpirationDate(): void {
        if (this.selectedRowsDataForMassUpdate && this.selectedRowsDataForMassUpdate.length > 0) {
            const firstRecord = this.selectedRowsDataForMassUpdate[0];

            // Use shelf life from the first selected record
            if (firstRecord.shelfLife != null && firstRecord.shelfLife != undefined && this.dateOfInvManRecShi) {
                let calculatedDate = new Date(this.dateOfInvManRecShi);
                calculatedDate.setDate(calculatedDate.getDate() + firstRecord.shelfLife);
                this.newShelfLifeExpirationDate = dateToFrmtDateYyyyMmDd(calculatedDate);
            } else {
                this.newShelfLifeExpirationDate = null;
            }
        }
    }

    updateDmWhereUsedList(updatedInfo: TcmInventoryMassUpdateRespObj[]): void {
        if (lodash.size(updatedInfo)) {
            const inventoryMassSettings = this.inventoryMassUpdateAttachementComponent.settings();
            this.inventoryMassUpdateAttachSettings = {
                ...inventoryMassSettings,
                prevAttachGrp: inventoryMassSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
            for (let savedRow of updatedInfo) {
                let prevRow = this.domain.inventoryMasterListGridData.find(row => row.tcmInventoryPk == savedRow.tcmInventoryPk);
                if (prevRow && savedRow.attachmentGrp != prevRow.attachmentGrp) {
                    this.inventoryMassUpdateAttachSettings.dmWhereUsedDTOList.push({
                        attachmentGrp: savedRow.attachmentGrp ?? 0,
                        prevAttachGrp: prevRow.attachmentGrp ?? 0,
                        moduleType:    this.inventoryMassUpdateAttachSettings.moduleType,
                        businessUnit:  this.inventoryMassUpdateAttachSettings.businessUnit,
                        seqSuppNum:    prevRow.inventoryItemNumber,
                        partAssetNum:  prevRow.partNumber,
                        attachBarName: "Requal/Mass Update Comments"
                    });
                }
            }

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.inventoryMassUpdateAttachSettings],
                this.inventoryMassUpdateAttachementComponent.attachmentService,
                this.inventoryMassUpdateAttachementComponent.lang()
            );
        }
    }

	isReasonForAdjustmentRequired(): boolean {
		return !isNullOrEmptyZeroAsNotNull(this.newRemainingContainerQty) || !isNullOrEmptyZeroAsNotNull(this.remainingContainerQtyUpdate);
	}

    triggerContainerQtyIncDec() {
        this.increaseRemContainerQty = !this.increaseRemContainerQty;
        this.decreaseRemContainerQty = !this.decreaseRemContainerQty;
    }

    // Enhanced Modal Methods (Bug TFS-2331817)
    onMechanicalLifeMinutesChange() {
        this.calculateAccumulatedTime();
    }

    onHandlingLifeMinutesChange() {
        this.calculateStagingLifeMinutes();
    }

    calculateAccumulatedTime() {
        if (this.selectedRowsDataForMassUpdate && this.selectedRowsDataForMassUpdate.length > 0) {
            const inventoryRecord = this.selectedRowsDataForMassUpdate[0];
            if (this.newMechanicalLifeMinutes) {
                this.newAccumulatedTime = this.newMechanicalLifeMinutes - (inventoryRecord.remainingRoomMinutes || 0);
            }
        }
    }

    calculateStagingLifeMinutes() {
        if (this.newHandlingLifeMinutes) {
            this.newStagingLifeMinutes = Math.floor(this.newHandlingLifeMinutes * 0.1);
        }
    }

    refreshFormCalculations() {
        this.tipSharedService.messageDialogBoxService.show(
            "Do you wish to recalculate new values on the form based updated values provided?",
            this.enums.MESSAGE_DIALOG_BOX.YESNO
        ).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.performCalculationRefresh();
            }
        });
    }

    performCalculationRefresh() {
        if (this.newMechanicalLifeMinutes) {
            this.calculateAccumulatedTime();
        }
        if (this.newHandlingLifeMinutes) {
            this.calculateStagingLifeMinutes();
        }
        this.updateExpirationDatesForMassUpdateModal();
    }


    // JMW-0001.07: Launch revised modal for header requalification
    openRequalificationModalFromHeader(selectedRecord: any) {
        this.resetMassUpdateData();

        // Set mode to requalification and lock radio button (JMW-0001.03)
        this.massUpdateType = "requalification";
        this.isRequalificationModeReadOnly = true;
        this.isUpdateModeReadOnly = true;
        this.launchedFromHeader = true;

        // Create single-item array for current selected record
        this.selectedRowsDataForMassUpdate = [selectedRecord];

        // Initialize calculation fields
        this.processSelectedListForRequalification();
        this.inventoryMasterMassListGridConfig = this.getInventoryMasterMassUpdateListGridConfig(this);

        // Show the revised modal
        showModal('#inventoryMassUpdateModal');
    }
}
