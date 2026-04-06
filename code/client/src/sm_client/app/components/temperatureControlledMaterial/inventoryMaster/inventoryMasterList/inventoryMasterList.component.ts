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
import { QueryBuilderConfig, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from "../../../tipBasicComponents/query-builder/query-builder.types";
import { frmtDateToDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { RowPreparedEvent } from 'devextreme/ui/data_grid';
import { ConditionFormatColumn, ConditionFormatEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.types';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { TipConditionFormatComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { ModuleSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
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
    doDeselection: boolean;
    mapSource: DataSource;
    inventoryMasterListGridConfig: TipGridConfig<TCMInventoryRecordDTOExtenedType>;
    inventoryMasterListGridHelper: GridHelper;
    inventoryMasterMassListGridHelper: GridHelper;
    inventoryMasterMassListGridConfig: TipGridConfig<TCMInventoryRecordDTOExtenedType>;
    autoLoad: boolean;
    queryArg: QueryBuilderConfig;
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
        this.domain.inventoryMasterListGridComponent = listGridComponent;

        this.inventoryMasterListGridHelper = new GridHelper(this.tipSharedService.angularDataService,
            this.inventoryMasterListGridContainer,
            this.inventoryMasterListGenericName,
            listGridComponent.getGridInstance());

        this.inventoryMasterListGridConfig = this.getListGridConfig();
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

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    openConditionalFormattingModal() {
        const conditionFormatComp = this.conditionFormatComponent();
        if (!conditionFormatComp) return;

        conditionFormatComp.openConditionFormat();
    }

    formatConditionsUpdated($event: ConditionFormatEvent) {
        this.tipSharedService.messageDialogBoxService.show("SHELF_LIFE_RECALCULATION_WARNING", this.enums.MESSAGE_DIALOG_BOX.YESNO).then ( response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.updateExpirationDatesForMassUpdateModal();
            } else {
                this.refreshGrid();
            }
        });
    }

    updateExpirationDatesForMassUpdateModal(): void {
        const formData = this.massUpdateFormData();
        this.updateMassUpdateProperty('newShelfLifeExpirationDate', null);
        this.updateMassUpdateProperty('dateOfInvManRecShiUpdated', true);
        this.updateMassUpdateProperty('manufactureDateToCalculateShelfExpDate', formData.dateOfInvManRecShi);

        this.selectedRowsDataForMassUpdate().forEach(row => {
            row.manufactureDate = formData.dateOfInvManRecShi;
            row.shelfLifeCalcDateType = formData.shelfLifeCalcDateType;

            if (row.shelfLife != null && row.shelfLife != undefined) {
                let d = new Date(formData.dateOfInvManRecShi);
                d.setDate((d.getDate() + row.shelfLife));
                row.shelfLifeExpirationDate = dateToFrmtDateYyyyMmDd(d);
            }
        });

        this.inventoryMasterListGridComponent()?.getGridInstance().refresh();
    }
}
