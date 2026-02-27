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
import { QueryBuilderConfig, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from "../../../tipBasicComponents/query-builder/query-builder.types";
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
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
    doDeselection: boolean;
    mapSource: DataSource;
    inventoryMasterListGridConfig: TipGridConfig<TCMInventoryRecordDTOExtenedType>;
    autoLoad: boolean;
    queryArg: QueryBuilderConfig;
    currentDate: Date;
    valsrc: any;
    colsrc: any;
    inventoryMasterListGridHelper: GridHelper;

    @ViewChild(GridComponent) set initListGridComponent(value: GridComponent) {
        this.domain.inventoryMasterListGridComponent = value;
    }
    @ViewChild(TipConditionFormatComponent) conditionFormatComponent: TipConditionFormatComponent;
    
    constructor(public inventoryMasterService: InventoryMasterService,
        private inventoryMasterListService: InventoryMasterListService,
        public domain: InventoryMasterDomain, public tipSharedService: TipSharedService, router: Router) {
        super('inventoryMasterList', inventoryMasterService, domain, tipSharedService, router);

        this.inventoryMasterListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_LIST_GRID_CONTAINER;
        this.inventoryMasterListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INVENTORY_MASTER_LIST_GRID_GENERIC_NAME;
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
            this.domain.inventoryMasterListGridComponent.getGridInstance());

        this.inventoryMasterListGridConfig = this.getListGridConfig();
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
        let dataGrid = this.domain.inventoryMasterListGridComponent.getGridInstance();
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
        let dataGrid = this.domain.inventoryMasterListGridComponent.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedIM], false);
        this.updateQRImage(this.domain.currentSelectedIM);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.inventoryMasterListGridContainer);
        gridConfig.columns = this.inventoryMasterListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = this.domain.inventoryMasterListGridComponent.getGridInstance();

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
        };

        gridConfig.stateStoring = this.inventoryMasterListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.inventoryMasterListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.vari[0], this.openConditionalFormattingModal.bind(this), (e) => {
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

    refreshGrid() {
        let dataGrid = this.domain.inventoryMasterListGridComponent.getGridInstance();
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

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    openConditionalFormattingModal() {
        this.conditionFormatComponent.openConditionFormat();
    }

    formatConditionsUpdated($event: ConditionFormatEvent) {
        this.domain.inventoryMasterListGridComponent.getGridInstance().refresh();
    }
}
