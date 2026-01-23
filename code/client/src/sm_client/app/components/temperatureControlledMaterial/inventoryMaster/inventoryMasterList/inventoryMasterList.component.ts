'use strict';
import lodash from 'lodash';
import moment from 'moment';
import {
    AfterViewInit,
    Component,
    OnDestroy,
    OnInit,
    ChangeDetectionStrategy,
    signal,
    computed,
    effect,
    viewChild
} from "@angular/core";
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
/**
 * Mass Update Modal Form Data
 * Single signal containing ALL form fields
 */
interface MassUpdateFormData {
    // Status and Mode
    newInvnStatus: string;
    statusUpdateOnly: boolean;
    massUpdateType: 'update' | 'requalification';

    // Comments
    massCommentsText: string;

    // Date Fields
    newShelfLifeExpirationDate: string | null;
    newStorageLifeExpirationDate: string | null;
    newShelfLifeWipExpirationDate: string | null;
    dateOfInvManRecShi: string | null;
    // Enhanced Modal Fields (Bug TFS-2331817) - These work with parent component's modal
    newLifeLimitExpDate: string | null;
    dateOfRequalification: string | null;
    manufactureDateToCalculateShelfExpDate: string | null;

    // Numeric Fields - Remaining Life
    newRemainingRoomMinutes: number | null;
    newRemainingHandlingLifeMinutes: number | null;
    remainingRoomMinutesUpdate: number | null;
    remainingHandlingLifeMinutesUpdate: number | null;

    // Numeric Fields - Container
    newRemainingContainerQty: number | null;
    remainingContainerQtyUpdate: number | null;

    // Numeric Fields - Enhanced Modal (Bug TFS-2331817)
    newMechanicalLifeMinutes: number | null;
    newHandlingLifeMinutes: number | null;
    newAccumulatedTime: number | null;  // Calculated field
    newStagingLifeMinutes: number | null;  // Calculated field

    // Toggle States - Room Minutes
    increaseRemRoomMins: boolean;
    decreaseRemRoomMins: boolean;

    // Toggle States - Handling Life
    increaseRemHandlingLifeMins: boolean;
    decreaseRemHandlingLifeMins: boolean;

    // Toggle States - Container Qty
    increaseRemContainerQty: boolean;
    decreaseRemContainerQty: boolean;

    // Action Type Toggles
    mechanicalLifeActionType: 'increase' | 'decrease';
    handlingLifeActionType: 'increase' | 'decrease';
    containerQtyActionType: 'increase' | 'decrease';

    // Permission Flags (derived from domain.pwAdmin)
    allowShelfLifeExpEdit: boolean;
    allowShelfLifeWipExpEdit: boolean;
    allowEditRemainingRoomMinutes: boolean;
    requalificationEnabled: boolean;

    // Mode Flags
    isRequalificationModeReadOnly: boolean;
    isUpdateModeReadOnly: boolean;
    launchedFromHeader: boolean;

    // UI Flags
    showWarningMsgForRequalification: boolean;
    dateOfInvManRecShiUpdated: boolean;

    // Text Fields
    preReleaseNumberUpdate: string | null;
    clearPreReleaseNumber: string;
    shelfLifeCalcDateType: string;
}
@Component({
    selector: 'inventory-master-list',
    templateUrl: './inventoryMasterList.html',
    styleUrls: ['./revised-modal.css'],
    standalone: true,
    changeDetection:ChangeDetectionStrategy.OnPush,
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

    massUpdateFormData = signal<MassUpdateFormData>(this.getDefaultMassUpdateFormData());
    containerOpened = signal<string | undefined>(undefined);
    selectedRowsDataForMassUpdate = signal<TCMInventoryRecordDTOExtenedType[]>([]);
    currentDate = signal<Date>(new Date());


    // ===== COMPUTED SIGNALS (Derived Values) =====

    /**
     * Filtered rows eligible for requalification
     * AUTO-UPDATES when selectedRowsDataForMassUpdate changes
     */
    enabledSelectedRowsForMassRequalification = computed(() =>
        this.selectedRowsDataForMassUpdate().filter(row => !row.disableRow)
    );
/**
     * Calculated accumulated time (TFS-2331817)
     * FORMULA: newMechanicalLifeMinutes - remainingRoomMinutes
     */
    calculatedAccumulatedTime = computed(() => {
        const formData = this.massUpdateFormData();
        const selected = this.selectedRowsDataForMassUpdate();

        if (formData.newMechanicalLifeMinutes && selected.length > 0) {
            return formData.newMechanicalLifeMinutes - (selected[0].remainingRoomMinutes || 0);
        }
        return null;
    });

    /**
     * Calculated staging life minutes
     * FORMULA: newHandlingLifeMinutes * 0.1
     */
    calculatedStagingLifeMinutes = computed(() => {
        const formData = this.massUpdateFormData();
        if (formData.newHandlingLifeMinutes) {
            return Math.floor(formData.newHandlingLifeMinutes * 0.1);
        }
        return null;
    });

    /**
     * Grid refresh trigger for DevExtreme with OnPush
     * REQUIRED: DevExtreme grids don't auto-refresh with OnPush
     */
    // refreshGridDataSource = computed(() => ({
    //     data: this.domain.inventoryMasterListGridData,
    //     containerOpened: this.containerOpened(),
    //     timestamp: Date.now()
    // }));

    // ===== PROPERTIES (Non-Reactive - Keep as Properties) =====
    inventoryMasterListGridContainer: string;
    inventoryMasterListGenericName: string;
    inventoryMasterMassListGridContainer: string;
    inventoryMasterMassListGenericName: string;
    massAttachmentGrp: number;
    doDeselection: boolean;
    mapSource: DataSource;
    inventoryMasterListGridConfig: TipGridConfig<TCMInventoryRecordDTOExtenedType>;
    inventoryMasterListGridHelper: GridHelper;
    inventoryMasterMassListGridHelper: GridHelper;
    inventoryMasterMassListGridConfig: TipGridConfig<TCMInventoryRecordDTOExtenedType>;
    autoLoad: boolean;
    queryArg: QueryBuilderConfig;
    // currentDate: Date;
    attachmentSettings: TipAttachmentSettings;
    inventoryMassUpdateAttachSettings: TipAttachmentSettings;
    valsrc: any;
    colsrc: any;
    shelfLifeCalcDateTypeOptions: keyValueType[];

    inventoryMasterListGridComponent = viewChild<GridComponent>(GridComponent);
    inventoryMasterMassListGridComponent = viewChild<GridComponent>(GridComponent);
    massCommentsEditorComponent = viewChild<DxHtmlEditorComponent>('massCommentsEditor');
    inventoryMassUpdateAttachementComponent = viewChild<TipAttachmentBarComponent>('inventoryMassUpdateAttachement');
    conditionFormatComponent = viewChild<TipConditionFormatComponent>(TipConditionFormatComponent);

    constructor(public inventoryMasterService: InventoryMasterService,
        private inventoryMasterListService: InventoryMasterListService,
        public domain: InventoryMasterDomain, public tipSharedService: TipSharedService, router: Router) {
        super('inventoryMasterList', inventoryMasterService, domain, tipSharedService, router);
    // ===== EFFECTS (Side-Effects based on Reactive State Changes) =====
    effect(() => {
        const formData = this.massUpdateFormData();
        this.domain.massUpdateFormData = formData;
    });

    effect(() => {
        const accumulated = this.calculatedAccumulatedTime();
        const staging = this.calculatedStagingLifeMinutes();

        if (accumulated !== null) {
            this.updateMassUpdateProperty('newAccumulatedTime', accumulated);
        }
        if (staging !== null) {
            this.updateMassUpdateProperty('newStagingLifeMinutes', staging);
        }
    });
        this.inventoryMasterListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.inventoryMasterListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_LIST_GRID_GENERIC_NAME;
        this.inventoryMasterMassListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_MASS_LIST_GRID_CONTAINER;
        this.inventoryMasterMassListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_MASS_LIST_GRID_GENERIC_NAME;
        this.massAttachmentGrp = 0;
        this.doDeselection = false;
        this.mapSource = new DataSource({
            "store":    this.domain.inventoryMasterListGridData() ? this.domain.inventoryMasterListGridData().slice() : [],
            "paginate": false
        });

        this.autoLoad = ((this.domain.inventoryMasterListGridData() && this.domain.inventoryMasterListGridData().length > 0)) ? false : true;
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
         // Sync mass update form data if exists in domain
        if (this.domain.massUpdateFormData) {
            this.massUpdateFormData.set(this.domain.massUpdateFormData);
        }
            // Sync container opened filter
        if (this.domain.containerOpened !== undefined) {
            this.containerOpened.set(this.domain.containerOpened);
        }
        // ===== OTHER INITIALIZATION (UNCHANGED) =====
        this.subscribeToEventQueueService(this.domain, "INVENTORY_MASTER_RECORD_CHANGED", ()=> {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.onAfterViewInit();

        // Null safety check for grid components
        const listGridComponent = this.inventoryMasterListGridComponent();
        const conditionFormatComp = this.conditionFormatComponent();

        if (!listGridComponent || !conditionFormatComp) {
            console.error('Required child components not initialized');
            return;
        }

        this.inventoryMasterListGridHelper = new GridHelper(
            this.tipSharedService.angularDataService,
            this.inventoryMasterListGridContainer,
            this.inventoryMasterListGenericName,
            listGridComponent.getGridInstance()
        );

        this.inventoryMasterMassListGridHelper = new GridHelper(
            this.tipSharedService.angularDataService,
            this.inventoryMasterMassListGridContainer,
            this.inventoryMasterMassListGenericName,
            listGridComponent.getGridInstance()
        );

        this.inventoryMasterListGridConfig = this.getListGridConfig();
        this.loadAttachmentSettings();
        conditionFormatComp.setupConditionFormat();
    }

    private getDefaultMassUpdateFormData(): MassUpdateFormData {
        return {
            // Status and Mode
            newInvnStatus: '',
            statusUpdateOnly: this.domain.pwAdmin()?.limitChangeInventoryStatusOnly === 'T',
            massUpdateType: 'update',

            // Comments
            massCommentsText: '',

            // Date Fields
            newShelfLifeExpirationDate: null,
            newStorageLifeExpirationDate: null,
            newShelfLifeWipExpirationDate: null,
            dateOfInvManRecShi: null,

            newLifeLimitExpDate: null,
            dateOfRequalification: null,
            manufactureDateToCalculateShelfExpDate: null,

            // Numeric Fields - Remaining Life
            newRemainingRoomMinutes: null,
            newRemainingHandlingLifeMinutes: null,
            remainingRoomMinutesUpdate: null,
            remainingHandlingLifeMinutesUpdate: null,

            // Numeric Fields - Container
            newRemainingContainerQty: null,
            remainingContainerQtyUpdate: null,

            // Numeric Fields - Enhanced Modal
            newMechanicalLifeMinutes: null,
            newHandlingLifeMinutes: null,
            newAccumulatedTime: null,
            newStagingLifeMinutes: null,

            // Toggle States
            increaseRemRoomMins: false,
            decreaseRemRoomMins: true,
            increaseRemHandlingLifeMins: false,
            decreaseRemHandlingLifeMins: true,
            increaseRemContainerQty: false,
            decreaseRemContainerQty: true,

            // Action Type Toggles
            mechanicalLifeActionType: 'decrease',
            handlingLifeActionType: 'decrease',
            containerQtyActionType: 'decrease',

            // Permission Flags
            allowShelfLifeExpEdit: this.domain.pwAdmin()?.allowEntryShelflifeExpdate === 'T',
            allowShelfLifeWipExpEdit: this.domain.pwAdmin()?.allowEntryShelflifeExpdate === 'T',
            allowEditRemainingRoomMinutes: this.domain.pwAdmin()?.allowEntryRemRoomMins === 'T',
            requalificationEnabled: this.domain.pwAdmin()?.limitChangeInventoryStatusOnly !== 'T' &&
                                this.domain.pwAdmin()?.allowInventoryRequalification === 'T',

            // Mode Flags
            isRequalificationModeReadOnly: false,
            isUpdateModeReadOnly: false,
            launchedFromHeader: false,

            // UI Flags
            showWarningMsgForRequalification: false,
            dateOfInvManRecShiUpdated: false,

            // Text Fields
            preReleaseNumberUpdate: null,
            clearPreReleaseNumber: 'F',
            shelfLifeCalcDateType: 'I'
        };
    }

    onMassUpdateFieldChange(
        property: keyof MassUpdateFormData,
        event: any,
        isCheckbox: boolean = false
    ): void {
        if (isCheckbox) {
            // Preserve existing tri-state checkbox logic
            this.checkBoxToggled(event);

            // Update signal with checkbox value
            this.updateMassUpdateProperty(property, event.value);
        } else {
            // Update signal with input value directly
            this.updateMassUpdateProperty(property, event);
        }
    }

    updateMassUpdateProperty(
        property: keyof MassUpdateFormData,
        value: any
    ): void {
        this.massUpdateFormData.update(data => ({
            ...data,
            [property]: value
        }));
    }

    updateContainerOpenedStatus(value: string | undefined): void {
        this.containerOpened.set(value);
        this.domain.containerOpened = value;
    }

    onContainerOpenedChange(event: any): void {
        this.checkBoxToggled(event);
        this.updateContainerOpenedStatus(event.value);
    }

    getCurrentDate() {
        this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(data => {
            if (data.message) {
                this.currentDate.set(new Date());
            } else {
                this.currentDate.set(moment(data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate());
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
        const attachmentComponent = this.inventoryMassUpdateAttachementComponent();
        if (attachmentComponent) {
            this.domain.allAttachmentBarSettingsComponent = [attachmentComponent];
        }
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
            this.domain.qfQuery.set(lodash.cloneDeep(params));
        }
        params.businessUnit = this.userData.businessUnit;
        params.rStatus = this.domain.addCol.showLine.val ? 'A' : 'I';
        params.containerOpened = this.containerOpened();
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        this.inventoryMasterService.getTcmInventoryList(params)
            .subscribe(data => {
                this.domain.isDataLoading = false;
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.inventoryMasterListGridData.set(data.inventoryRecords);
                    this.updateDateGridColumns();

                    this.mapSource = new DataSource({
                        "store":    this.domain.inventoryMasterListGridData() ? this.domain.inventoryMasterListGridData() : [],
                        "paginate": false
                    });
                    if (this.domain.inventoryMasterListGridData().length) {
                        this.domain.currentIMIndex = 0;
                        this.domain.currentSelectedIM.set(this.domain.inventoryMasterListGridData()[this.domain.currentIMIndex]);
                        this.changeSelectedRow();
                    }
                }
            });
    }

    clearQuery() {
        // Reset signal first
        this.containerOpened.set(undefined);

        // Sync to domain 
        this.domain.containerOpened = undefined;
        this.domain.addCol.showLine.val = true;
    }

    updateDateGridColumns() {
        const gridComponent = this.inventoryMasterListGridComponent();
        if (!gridComponent) return;

        let dataGrid = gridComponent.getGridInstance();
        let columnCount = dataGrid.columnCount();
        let dateFields = [];

        for (let i = 0; i < columnCount; i++) {
            let column = dataGrid.columnOption(i);
            if (column.dataType && (column.dataType == 'datetime' || column.dataType == 'date')) {
                dateFields.push(column.dataField);
            }
        }

        this.domain.inventoryMasterListGridData.update(data => {
            for (let j = 0; j < data.length; j++) {
                for (let k = 0; k < dateFields.length; k++) {
                    if (data[j][dateFields[k]]) {
                        data[j][dateFields[k]] = new Date(data[j][dateFields[k]]);
                    }
                }
            }
            return data;
        });
    }

    changeSelectedRow() {
        const gridComponent = this.inventoryMasterListGridComponent();
        if (!gridComponent) return;

        let dataGrid = gridComponent.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedIM()], false);
        this.updateQRImage(this.domain.currentSelectedIM());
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
            const gridComponent = this.inventoryMasterListGridComponent();
            if (!gridComponent) return;

            let dataGrid = gridComponent.getGridInstance();

            if (this.domain.inventoryMasterListGridData().length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.domain.currentSelectedIM();
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    let inventoryMasterRowData = e.component.getSelectedRowsData()[0];
                    if (inventoryMasterRowData) {
                        this.domain.currentSelectedIM.set(inventoryMasterRowData);
                    }
                    this.domain.currentIMIndex = 0;
                } else if (lodash.size(this.domain.curretnlySelectedInventoryMasterRows()) > 0) {
                    e.component.selectRows(this.domain.curretnlySelectedInventoryMasterRows(), false);
                }
                // else if (lastSelectedRow) {
                //     this.changeSelectedRow();
                // }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentInventoryMasterListGridResults.set((this.mapSource.store() as any)._array.slice());

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            this.domain.currentInventoryMasterListGridResults.set(items);
                            this.domain.currentIMIndex = this.domain.currentInventoryMasterListGridResults().indexOf(this.domain.currentSelectedIM());
                            if (this.domain.currentIMIndex == -1) {
                                this.domain.currentIMIndex = 0;
                                this.domain.currentSelectedIM.set(this.domain.currentInventoryMasterListGridResults()[0]);
                                this.changeSelectedRow();
                            }
                        });
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.domain.curretnlySelectedInventoryMasterRows.set(e.selectedRowsData);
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
                    this.domain.currentSelectedIM.set(e.data);
                    this.domain.currentIMIndex = this.domain.currentInventoryMasterListGridResults().indexOf(e.data);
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

    triggerRoomMinIncDec() {
        const formData = this.massUpdateFormData();
        this.updateMassUpdateProperty('increaseRemRoomMins', !formData.increaseRemRoomMins);
        this.updateMassUpdateProperty('decreaseRemRoomMins', !formData.decreaseRemRoomMins);
    }

    triggerHandlingLifeMinIncDec() {
        const formData = this.massUpdateFormData();
        this.updateMassUpdateProperty('increaseRemHandlingLifeMins', !formData.increaseRemHandlingLifeMins);
        this.updateMassUpdateProperty('decreaseRemHandlingLifeMins', !formData.decreaseRemHandlingLifeMins);
    }

    resetMassUpdateData() {
        // Reset signal to default values (1 line replaces 46+ lines!)
        this.massUpdateFormData.set(this.getDefaultMassUpdateFormData());

        // Reset other signals
        this.selectedRowsDataForMassUpdate.set([]);

        // Reset non-signal properties
        this.massAttachmentGrp = 0;
        this.attachmentSettings.attachmentGrp = 0;
        this.shelfLifeCalcDateTypeOptions = this.getShelfLifeCalcDateTypeOptions();
        this.massReasonForAdjustmentOfContainerQty = null;

        // Sync to domain
        this.domain.massUpdateFormData = this.massUpdateFormData();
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
        const formData = this.massUpdateFormData();
        let showWarning = formData.showWarningMsgForRequalification;

        this.selectedRowsDataForMassUpdate().forEach((element) => {
            element.reqLimitByPerformed = this.calculateLimitByPerformedRequalification(element);
            element.disableRow = this.disableRowForMassUpdate(element);
            showWarning = (showWarning || element.disableRow);

            // Populate new Enhanced Modal fields for grid display (JMW-0001.15)
            element.roomLifeMinutes = element.remainingRoomMinutes; // Current mechanical life from inventory
            element.handlingLifeMinutes = element.remainingHandlingLifeMinutes; // Current handling life from inventory
            element.accumulatedTime = element.roomLifeMinutes ? (element.roomLifeMinutes - (element.remainingRoomMinutes || 0)) : 0;
            element.stagingLifeMinutes = element.handlingLifeMinutes ? Math.floor(element.handlingLifeMinutes * 0.1) : 0;
            element.newLifeLimitExpDate = null; // Will be calculated when refresh is clicked
        });

        // Update signal with calculated warning flag
        this.updateMassUpdateProperty('showWarningMsgForRequalification', showWarning);

        // Note: enabledSelectedRowsForMassRequalification is now a computed signal - auto-calculated
    }

    massUpdateOpen() {
        this.resetMassUpdateData();
        // Set mode based on requirements JMW-0001.04 - Default to Update mode for Mass Update
        this.updateMassUpdateProperty('massUpdateType', 'update');
        this.updateMassUpdateProperty('isUpdateModeReadOnly', false);
        this.updateMassUpdateProperty('isRequalificationModeReadOnly', false);
        this.updateMassUpdateProperty('launchedFromHeader', false);
        let dataGrid = this.inventoryMasterListGridComponent()?.getGridInstance();
        if (!dataGrid) return;
        let rows = dataGrid.getSelectedRowsData();
        this.selectedRowsDataForMassUpdate.set(lodash.cloneDeep(rows));

        // Set selected rows in domain for parent component access (JMW-0001.06)
        this.domain.curretnlySelectedInventoryMasterRows.set(this.selectedRowsDataForMassUpdate());

        // Notify parent component to set up enhanced modal for mass update (JMW-0001.04)
        this.domain.dispatchEvent('OPEN_ENHANCED_MASS_UPDATE_MODAL', {
            mode: 'update',
            launchedFromHeader: false,
            selectedRows: this.selectedRowsDataForMassUpdate()
        });

        this.updateMassUpdateProperty('shelfLifeCalcDateType', this.selectedRowsDataForMassUpdate()[0].shelfLifeCalcDateType);
        this.updateMassUpdateProperty('dateOfInvManRecShi', dateToFrmtDateYyyyMmDd(this.selectedRowsDataForMassUpdate()[0].manufactureDate));

        if (this.validateAllStatusTypeEqual(this.selectedRowsDataForMassUpdate())) {
            let outStatus = this.selectedRowsDataForMassUpdate().filter(row => row.statusType == "OUT");
            if (outStatus.length > 0) {
                this.domain.inventoryStatusListForChangeStatus.set(this.domain.outStatusListForChangeStatus);
            } else {
                this.domain.inventoryStatusListForChangeStatus.set(this.domain.statusListForChangeStatus());
            }
            if (this.selectedRowsDataForMassUpdate() && this.selectedRowsDataForMassUpdate().length > 0) {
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
		const formData = this.massUpdateFormData();
		if(formData.shelfLifeCalcDateType == 'I') {
			this.updateMassUpdateProperty('dateOfInvManRecShi', dateToFrmtDateYyyyMmDd(this.selectedRowsDataForMassUpdate()[0].dateOfInventory));
		} else if(formData.shelfLifeCalcDateType == 'R') {
			this.updateMassUpdateProperty('dateOfInvManRecShi', dateToFrmtDateYyyyMmDd(this.selectedRowsDataForMassUpdate()[0].dateOfReceiver));
		} else {
			this.updateMassUpdateProperty('dateOfInvManRecShi', null);
		}
	}

    attachmentSaveEvent(massAttachmentGrp: number) {
        this.massAttachmentGrp = massAttachmentGrp;
    }

    prepareWarningMessageForMassUpdateOrReq() {
        const formData = this.massUpdateFormData();
        let warningMessage = formData.massUpdateType == "update" ? "MASS_UPDATE_SAVE_WARNING" : "MASS_REQUALIFICATION_SAVE_WARNING";
        let replaceString = (formData.massUpdateType == "update" ? this.selectedRowsDataForMassUpdate().length
            : this.enabledSelectedRowsForMassRequalification().length) as unknown as string;
        warningMessage = this.getVariMessage(warningMessage);
        warningMessage = warningMessage.replace("%1%", replaceString);
        return warningMessage;
    }

    massUpdateClickOk() {
        if (this.isReasonForAdjustmentRequired() && isNullOrEmptyString(this.massReasonForAdjustmentOfContainerQty)) {
            let warningMessage: string = this.getVariMessage("PLEASE_ENTER_REASON_FOR_ADJUSTMENT");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                const editorComponent = this.massCommentsEditorComponent();
                if (editorComponent) {
                    editorComponent.instance.focus();
                }
            });
            return;
        }
        let warningMessage = this.prepareWarningMessageForMassUpdateOrReq();
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then ( response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {

                // ===== SYNC FROM SIGNALS TO DOMAIN (Before API call) =====
                this.domain.massUpdateFormData = this.massUpdateFormData();
                this.domain.containerOpened = this.containerOpened();
                // ===== BUILD DTO FROM SIGNAL =====
                const formData = this.massUpdateFormData(); // Read signal for DTO construction
                
                let params: TCMInventoryMassUpdateRequestDTO = {
                    "newInvnStatus":                 formData.newInvnStatus,
                    "massComments":                  formData.massCommentsText ? this.removeHeadAndBodyTagsFromHTML(formData.massCommentsText) : "",
                    "inverntoryPkList":              formData.massUpdateType == "update" ? this.selectedRowsDataForMassUpdate().map(row=> row.tcmInventoryPk)
                                                     : this.enabledSelectedRowsForMassRequalification().map(row=> row.tcmInventoryPk),
                    "businessUnit":                  this.userData.businessUnit,
                    "attachmentGroup":               this.massAttachmentGrp,
                    "newShelfLifeExpirationDate":    dateToFrmtDate(formData.newShelfLifeExpirationDate),
                    "newStorageLifeExpirationDate":  dateToFrmtDate(formData.newStorageLifeExpirationDate),
                    "newShelfLifeWipExpirationDate": dateToFrmtDateDetailedWithoutAmPm(formData.newShelfLifeWipExpirationDate),
                    "newRemainingRoomMinutes":       formData.newRemainingRoomMinutes,
                    "newRemainingHandlingLifeMinutes": formData.newRemainingHandlingLifeMinutes,
                    "remainingRoomMinutesUpdate":    formData.remainingRoomMinutesUpdate ?
                                                     (formData.increaseRemRoomMins ? formData.remainingRoomMinutesUpdate : (-1 * formData.remainingRoomMinutesUpdate))
                                                     : formData.remainingRoomMinutesUpdate,
		            "remainingHandlingLifeMinutesUpdate":    formData.remainingHandlingLifeMinutesUpdate ?
                        (formData.increaseRemHandlingLifeMins ? formData.remainingHandlingLifeMinutesUpdate : (-1 * formData.remainingHandlingLifeMinutesUpdate))
                        : formData.remainingHandlingLifeMinutesUpdate,
                    "massUpdateType":                formData.massUpdateType,
                    "commentUpdated":                true,
                    "preReleaseNumber":              formData.preReleaseNumberUpdate,
                    "clearPreReleaseNumber":         formData.clearPreReleaseNumber,
                    "shelfLifeCalcDateType":         formData.shelfLifeCalcDateType,
                    "manufactureDate":               dateToFrmtDate(formData.dateOfInvManRecShi),
                    "newRemainingContainerQty":      formData.newRemainingContainerQty,
                    "remainingContainerQtyUpdate":   isNullOrEmptyZeroAsNotNull(formData.remainingContainerQtyUpdate) ?
                                                     null : (formData.increaseRemContainerQty ?
                                                        Number(formData.remainingContainerQtyUpdate) : (-1 * Number(formData.remainingContainerQtyUpdate))),
					"massReasonForAdjustmentOfContainerQty": this.massReasonForAdjustmentOfContainerQty,
					"manufactureDateToCalculateShelfExpDate": dateToFrmtDate(formData.manufactureDateToCalculateShelfExpDate),

					// Enhanced Modal Fields (Bug TFS-2331817)
					"newLifeLimitExpDate": dateToFrmtDate(formData.newLifeLimitExpDate),
					"newMechanicalLifeMinutes": formData.newMechanicalLifeMinutes,
					"newHandlingLifeMinutes": formData.newHandlingLifeMinutes,
					"newAccumulatedTime": formData.newAccumulatedTime,
					"newStagingLifeMinutes": formData.newStagingLifeMinutes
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
                            .show(this.getVariMessage(formData.massUpdateType == "update" ?
                                "MASS_UPDATE_HAS_BEEN_PERFORMED_SUCCESSFULLY" : "MASS_REQUALIFICATION_HAS_BEEN_PERFORMED_SUCCESSFULLY"),
                                this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            }
        });
    }

    updateGridData(updatedInfo: TcmInventoryMassUpdateRespObj[]) {
        if (this.domain.currentInventoryMasterListGridResults() && updatedInfo) {
            updatedInfo.forEach((element) => {
                let index = this.domain.currentInventoryMasterListGridResults().findIndex(item => item.tcmInventoryPk == element.tcmInventoryPk);
                if (index != -1) {
                    this.domain.currentInventoryMasterListGridResults.update(results => {
                        this.assignUpdatedGridData(results[index], element);
                        return results;
                    });
                }

                index = this.domain.inventoryMasterListGridData().findIndex(item => item.tcmInventoryPk == element.tcmInventoryPk);
                if (index != -1) {
                    this.domain.inventoryMasterListGridData.update(data => {
                        this.assignUpdatedGridData(data[index], element);
                        if (this.domain.currentSelectedIM().tcmInventoryPk == data[index].tcmInventoryPk) {
                            this.domain.currentSelectedIM.set(data[index]);
                        }
                        return data;
                    });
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
        const editorComponent = this.massCommentsEditorComponent();
        if (!editorComponent) return;

        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(editorComponent, editorConfig);
    }

    refreshGrid() {
        const gridComponent = this.inventoryMasterListGridComponent();
        if (!gridComponent) return;

        let dataGrid = gridComponent.getGridInstance();
        dataGrid.repaint();
    }

    formatRows(e: RowPreparedEvent<TCMInventoryRecordDTOExtenedType>) {
        const conditionFormatComp = this.conditionFormatComponent();
        if (!conditionFormatComp) return;

        let conditionalFormatMap: Map<string, ConditionFormatColumn> = CONDITIONAL_FORMAT_COLUMN_MAP.get(CONDITIONAL_FORMAT_MODULE_NAMES.TCM_INVENTORY_MASTER);
        let getterMap: Map<string, Function> = new Map();
        getterMap.set(conditionalFormatMap.get("partNumber").columnValue, (data) => data.partNumber);
        getterMap.set(conditionalFormatMap.get("shelfLifeExpirationDate").columnValue, (data) => frmtDateToDate(data.shelfLifeExpirationDate));
        getterMap.set(conditionalFormatMap.get("storageLifeExpirationDate").columnValue, (data) => data.storageLifeExpirationDate);
        getterMap.set(conditionalFormatMap.get("remainingHandlingLifeMinutes").columnValue, (data) => data.remainingHandlingLifeMinutes);
        conditionFormatComp.formatGridRows(e, getterMap, CONDITIONAL_FORMAT_MODULE_NAMES.TCM_INVENTORY_MASTER);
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
        const conditionFormatComp = this.conditionFormatComponent();
        if (!conditionFormatComp) return;

        conditionFormatComp.openConditionFormat();
    }

    formatConditionsUpdated($event: ConditionFormatEvent) {
        const gridComponent = this.inventoryMasterListGridComponent();
        if (!gridComponent) return;

        gridComponent.getGridInstance().refresh();
    }

    confirmShelfLifeExpirationRecalculation(): void {
        this.tipSharedService.messageDialogBoxService.show("SHELF_LIFE_RECALCULATION_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then ( response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.updateExpirationDatesForMassUpdateModal();
            }
        });
    }

    updateExpirationDatesForMassUpdateModal(): void {
        const formData = this.massUpdateFormData();
        this.updateMassUpdateProperty('newShelfLifeExpirationDate', null);
        this.updateMassUpdateProperty('dateOfInvManRecShiUpdated', true);
        this.updateMassUpdateProperty('manufactureDateToCalculateShelfExpDate', formData.dateOfInvManRecShi);

        // JMW-0001.16: Calculate new shelf life expiration date for modal display
        this.updateNewShelfLifeExpirationDate();

        this.selectedRowsDataForMassUpdate().forEach(row => {
            row.manufactureDate = formData.dateOfInvManRecShi;
            row.shelfLifeCalcDateType = formData.shelfLifeCalcDateType;

            if (row.shelfLife != null && row.shelfLife != undefined) {
                    let d = new Date(formData.dateOfInvManRecShi);
                    d.setDate((d.getDate() + row.shelfLife));
                    row.shelfLifeExpirationDate = dateToFrmtDateYyyyMmDd(d);

            } else {
                row.lifeLimitExpDate = null;
            }

            if (row.lifeLimitDays != null && row.lifeLimitDays != undefined) {
                    let d = new Date(dateToFrmtDate(formData.dateOfInvManRecShi));
                    d.setDate((d.getDate() + row.lifeLimitDays));
                    row.lifeLimitExpDate = dateToFrmtDateYyyyMmDd(d);
            } else {
                row.lifeLimitExpDate = null;
            }
        });
    }

    // JMW-0001.16: Update the 'New Shelf Life Expiration Date' when refresh icon is selected
    updateNewShelfLifeExpirationDate(): void {
        if (this.selectedRowsDataForMassUpdate() && this.selectedRowsDataForMassUpdate().length > 0) {
            const firstRecord = this.selectedRowsDataForMassUpdate()[0];
            const formData = this.massUpdateFormData();

            // Use shelf life from the first selected record
            if (firstRecord.shelfLife != null && firstRecord.shelfLife != undefined && formData.dateOfInvManRecShi) {
                let calculatedDate = new Date(formData.dateOfInvManRecShi);
                calculatedDate.setDate(calculatedDate.getDate() + firstRecord.shelfLife);
                this.updateMassUpdateProperty('newShelfLifeExpirationDate', dateToFrmtDateYyyyMmDd(calculatedDate));
            } else {
                this.updateMassUpdateProperty('newShelfLifeExpirationDate', null);
            }
        }
    }

    updateDmWhereUsedList(updatedInfo: TcmInventoryMassUpdateRespObj[]): void {
        if (lodash.size(updatedInfo)) {
            const attachmentComponent = this.inventoryMassUpdateAttachementComponent();
            if (!attachmentComponent) return;

            const inventoryMassSettings = attachmentComponent.settings();
            this.inventoryMassUpdateAttachSettings = {
                ...inventoryMassSettings,
                prevAttachGrp: inventoryMassSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
            for (let savedRow of updatedInfo) {
                let prevRow = this.domain.inventoryMasterListGridData().find(row => row.tcmInventoryPk == savedRow.tcmInventoryPk);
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
                attachmentComponent.attachmentService,
                attachmentComponent.lang()
            );
        }
    }

	isReasonForAdjustmentRequired(): boolean {
		const formData = this.massUpdateFormData();
		return !isNullOrEmptyZeroAsNotNull(formData.newRemainingContainerQty) || !isNullOrEmptyZeroAsNotNull(formData.remainingContainerQtyUpdate);
	}

    triggerContainerQtyIncDec() {
        const formData = this.massUpdateFormData();
        this.updateMassUpdateProperty('increaseRemContainerQty', !formData.increaseRemContainerQty);
        this.updateMassUpdateProperty('decreaseRemContainerQty', !formData.decreaseRemContainerQty);
    }

    // Enhanced Modal Methods (Bug TFS-2331817)
    onMechanicalLifeMinutesChange() {
        this.calculateAccumulatedTime();
    }

    onHandlingLifeMinutesChange() {
        this.calculateStagingLifeMinutes();
    }

    calculateAccumulatedTime() {
        if (this.selectedRowsDataForMassUpdate() && this.selectedRowsDataForMassUpdate().length > 0) {
            const inventoryRecord = this.selectedRowsDataForMassUpdate()[0];
            const formData = this.massUpdateFormData();
            if (formData.newMechanicalLifeMinutes) {
                this.updateMassUpdateProperty('newAccumulatedTime', formData.newMechanicalLifeMinutes - (inventoryRecord.remainingRoomMinutes || 0));
            }
        }
    }

    calculateStagingLifeMinutes() {
        const formData = this.massUpdateFormData();
        if (formData.newHandlingLifeMinutes) {
            this.updateMassUpdateProperty('newStagingLifeMinutes', Math.floor(formData.newHandlingLifeMinutes * 0.1));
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
        const formData = this.massUpdateFormData();
        if (formData.newMechanicalLifeMinutes) {
            this.calculateAccumulatedTime();
        }
        if (formData.newHandlingLifeMinutes) {
            this.calculateStagingLifeMinutes();
        }
        this.updateExpirationDatesForMassUpdateModal();
    }


    // JMW-0001.07: Launch revised modal for header requalification
    openRequalificationModalFromHeader(selectedRecord: any) {
        this.resetMassUpdateData();

        // Set mode to requalification and lock radio button (JMW-0001.03)
        this.updateMassUpdateProperty('massUpdateType', 'requalification');
        this.updateMassUpdateProperty('isRequalificationModeReadOnly', true);
        this.updateMassUpdateProperty('isUpdateModeReadOnly', true);
        this.updateMassUpdateProperty('launchedFromHeader', true);

        // Create single-item array for current selected record
        this.selectedRowsDataForMassUpdate.set([selectedRecord]);

        // Initialize calculation fields
        this.processSelectedListForRequalification();
        this.inventoryMasterMassListGridConfig = this.getInventoryMasterMassUpdateListGridConfig(this);

        // Show the revised modal
        showModal('#inventoryMassUpdateModal');
    }
}
