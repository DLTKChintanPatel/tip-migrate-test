import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { WarehouseCommonController } from "../warehouseCommon.controller";
import { WarehouseDomain } from "../warehouse.domain";
import { WarehousePartNumberService } from "./warehousePartNumber.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import DataSource from "devextreme/data/data_source";
import { map } from "rxjs/operators";
import { WarehouseMassUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/warehouseMassUpdateRequestDTO.model";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { WarehouseItemRelationDTO } from "src/sm_client/app/common/dataservice/dto/warehouseItemRelationDTO.model";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";

@Component({
    selector: 'warehouse-part-number',
    templateUrl: './warehousePartNumber.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        GridComponent,
        FormsModule
    ],})

export class WarehousePartNumber extends WarehouseCommonController implements OnInit, OnDestroy, AfterViewInit{
    warehousePartNumberService: WarehousePartNumberService;
    angularDataService: AngularDataService;
    domain: WarehouseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    warehouseGridContainer: string;
    warehouseGenericName: string;
    selectedPartNumberRelations: any[];
    mapSource: any;
    massUpdate: any;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;
    readOnly: boolean;
    warehouseGridConfig: TipGridConfig<WarehouseItemRelationDTO>;
    firstLoad: boolean;
    warehouseRowData: any;
    currentSelectedRecord: any;

    constructor(warehousePartNumberService: WarehousePartNumberService, angularDataService: AngularDataService, warehouseDomain: WarehouseDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("warehousePartNumber", angularDataService, navigationService, warehouseDomain, tipSharedService, router);
        this.warehousePartNumberService = warehousePartNumberService;
        this.angularDataService = angularDataService;
        this.domain = warehouseDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.warehouseGridContainer, this.warehouseGenericName, this.dataGrid.getGridInstance());
    }

    ngOnInit(): void {
        super.onInit();
        this.massUpdate = {};

        this.warehouseGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.WAREHOUSE_PART_NUMBER_LIST_GRID_CONTAINER;
        this.warehouseGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.WAREHOUSE_PART_NUMBER_LIST_GENERIC_NAME;

        let self = this;
        this.domain.defaultItemType = 'E';
        this.domain.warehousePartNumberData = [];

        this.subscribeToEventQueueService(this.domain, 'WAREHOUSE_RECORD_CHANGED', ()=> {
            self.loadData();
        });
        this.subscribeToEventQueueService(this.domain, 'DELETE_WAREHOUSE_RECORD', ()=> {
            self.loadData();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_WAREHOUSE_CHANGES', this.savePartChanges.bind(this));
        
        this.subscribeToEventQueueService(this.domain, 'CANCEL_WAREHOUSE_CHANGES', ()=> {
            self.onFilterChange();
        });

        this.selectedPartNumberRelations = [];
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (!this.domain.currentSelectedRecord) return;
        let params = {
            "warehouse":    this.domain.currentSelectedRecord.warehouse,
            "businessUnit": this.userData.businessUnit
        };
        this.warehousePartNumberService.getWareHousePartNumberRelation(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.warehouseItemRelationList) {
                    let modifiedData = data.warehouseItemRelationList.map(row => {
                        return row;
                    });
                    this.domain.unchangedWarehouseData = lodash.cloneDeep(modifiedData);
                    this.domain.warehousePartNumberData = this.getFilteredData();
                } else {
                    this.domain.warehousePartNumberData = [];
                    this.domain.unchangedWarehouseData = [];
                }
                this.mapSource = new DataSource({
                    "store":    this.domain.warehousePartNumberData.slice(),
                    "paginate": false
                });
                this.warehouseGridConfig = this.getListGridConfig();
            }
        });
    }

    changePartSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedPartRelation], false);
    }

    isReadOnly() {
        let screenIsReadOnly =  this.domain.readOnly;
        if (!screenIsReadOnly && !this.domain.newRecord && this.domain.currentSelectedRecord) {
            screenIsReadOnly = (this.domain.currentSelectedRecord.rstatus === 'I' || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit));
        }
        return screenIsReadOnly;
    }

    getListGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(self.warehouseGridContainer);
        gridConfig.columns = self.warehousePartNumberService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        if (!this.readOnly) {
            gridConfig.editing = {
                "mode":          'row',
                "allowUpdating": true,
                'texts': {}
            };
        }

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();

            if (this.domain.warehousePartNumberData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    self.warehouseRowData = e.component.getSelectedRowsData()[0];
                    if (self.warehouseRowData) {
                        this.domain.currentSelectedPartRelation = self.warehouseRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changePartSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentWarehouseRelationGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            self.domain.currentWarehouseRelationGridResults = items;
                            if (!self.firstLoad) {
                                self.domain.currentPartRelationRecordIndex = 0;
                                self.setRelationRecord(self.domain.currentWarehouseRelationGridResults[self.domain.currentPartRelationRecordIndex]);
                                // selectedPartNumberRelations.push(self.domain.currentWarehouseRelationGridResults[self.domain.currentPartRelationRecordIndex]);
                                self.changePartSelectedRow();
                            } else {
                                self.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onSelectionChanged = (e) => {
            this.selectedPartNumberRelations = e.selectedRowsData;
        };

        let editEnabledColumns = [ "itemType", "traceByDateCode", "traceByTraceCode", "traceByHeatCode" ];
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            columns.forEach(function (column) {
                column.allowEditing = false;
                if (editEnabledColumns.includes(column.dataField)) {
                    column.allowEditing = true;
                }
            });
        };

        gridConfig.onEditingStart = (row) => {
            this.domain.currentSelectedPartRelation = row.data;
            this.domain.currentPartRelationRecordIndex = this.domain.warehousePartNumberData.indexOf(row.data);
            this.changePartSelectedRow();
        };

        gridConfig.onRowUpdated = (row) => {
            row.key.changed = true;
            this.domain.partNumberChanged = true;
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
        };

        return gridConfig;
    }

    setRelationRecord(record) {
        this.domain.currentSelectedPartRelation = record;
    }

    onFilterChange() {
        this.domain.partNumberChanged = false;
        this.domain.warehousePartNumberData = this.getFilteredData();
        this.mapSource = new DataSource({
            "store":    this.domain.warehousePartNumberData.slice(),
            "paginate": false
        });
        this.dataGrid.getGridInstance().refresh();
    }

    savePartChanges() {
        let dataToSave = this.domain.warehousePartNumberData.filter(data => data.changed);
        dataToSave.forEach(data => {
            if (typeof (data.traceByHeatCode) === 'boolean') {
                data.traceByHeatCode = data.traceByHeatCode ? 'T' : 'F';
            }

            if (typeof (data.traceByTraceCode) === 'boolean') {
                data.traceByTraceCode = data.traceByTraceCode ? 'T' : 'F';
            }

            if (typeof (data.traceByDateCode) === 'boolean') {
                data.traceByDateCode = data.traceByDateCode ? 'T' : 'F';
            }
            delete data.changed;
        });
        let params: WarehouseMassUpdateRequestDTO = {
            "warehouseItemRelationList": dataToSave
        };

        this.warehousePartNumberService.updateWarehouseItemRelations(params).subscribe(data => {
            if (data.success) {
                this.domain.partNumberChanged = false;
                dataToSave.forEach(data => {
                    this.updateOriginalData(data);
                });
                this.onFilterChange();
                this.domain.clearFlags();
            } else {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getFilteredData() {
        let clonedData = lodash.cloneDeep(this.domain.unchangedWarehouseData);
        let filterParams = this.domain.partNumberFilter.toLowerCase();
        if (this.domain.partNumberFilter.includes("%")) {
            let wildCardRegEx = new RegExp('%', 'g');
            filterParams = filterParams.replace(wildCardRegEx, ".*");
            filterParams = "^" + filterParams + "$";
        }
        let regex = new RegExp(filterParams);
        return clonedData.filter(row => {
            let regexTest = regex.test(row.partNumber.toLowerCase());
            let itemTypeTest = row.itemType == this.domain.defaultItemType;
            return regexTest && itemTypeTest;
        });
    }

    initializeMassUpdateData() {
        this.massUpdate = {
            "itemType":         'E',
            "traceByDateCode":  false,
            "traceByTraceCode": false,
            "traceByHeatCode":  false,
        };
    }

    openMassUpdateModal() {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedRowsData = dataGrid.getSelectedRowsData();
        if (selectedRowsData != null && selectedRowsData.length > 0) {
            this.initializeMassUpdateData();
            showModal('#partNumberRelationMassUpdateModal');
        } else {
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_ITEM_FORM_MASS_UPDATE;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    massUpdateClickOk() {
        let dataGrid = this.dataGrid.getGridInstance();
        let selectedRowsData = dataGrid.getSelectedRowsData();
        let traceByHeatCode = this.massUpdate.traceByHeatCode ? 'T' : 'F';
        let traceByTraceCode = this.massUpdate.traceByTraceCode ? 'T' : 'F';
        let traceByDateCode = this.massUpdate.traceByDateCode ? 'T' : 'F';
        let itemType = this.massUpdate.itemType;
        let modifiedData = lodash.cloneDeep(selectedRowsData);
        let params: WarehouseMassUpdateRequestDTO = {
            "traceByHeatCode":  traceByHeatCode,
            "traceByTraceCode": traceByTraceCode,
            "traceByDateCode":  traceByDateCode,
            "itemType":         itemType,
            "partNumber":       modifiedData.map(modifiedData => modifiedData.partNumber),
            "businessUnit":     this.userData.businessUnit,
            "warehouse":        this.domain.currentSelectedRecord.warehouse
        };

        this.warehousePartNumberService.updateWarehouseItemRelations(params).subscribe(data => {
            if (data.success) {
                this.warehousePartNumberService.getCurrentDBTime().pipe(map(result => {
                    selectedRowsData.forEach(row => {
                        row.traceByHeatCode = traceByHeatCode;
                        row.traceByTraceCode = traceByTraceCode;
                        row.traceByDateCode = traceByDateCode;
                        row.itemType = itemType;
                        row.whoModified = this.userData.loginId;
                        row.dateModified = result.currentDate;
                        this.updateOriginalData(row);
                    });
                })).subscribe(() => {
                    this.onFilterChange();
                });
            } else {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateOriginalData(updatedData) {
        for (let i = 0; i < this.domain.unchangedWarehouseData.length; i++) {
            if (this.domain.unchangedWarehouseData[i].partNumber === updatedData.partNumber) {
                lodash.merge(this.domain.unchangedWarehouseData[i], updatedData);
                break;
            }
        }
    }

    checkBoxToggled(event: any): void { 
        triStateCheckBoxToggled(event);
    }

}
