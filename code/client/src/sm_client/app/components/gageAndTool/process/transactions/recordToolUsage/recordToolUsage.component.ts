'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import BaseComponentController from '../../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { RecordToolUsageService } from './recordToolUsage.service';
import { RecordToolUsageDomain } from './recordToolUsage.domain';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { StepOrderFindFormComponent, StepOrderFindFormEventType } from "src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component";
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { listNullOrEmpty } from '../../../../../utils/listUtils';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';
import { SaveUpdateRecordToolUsagesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveUpdateRecordToolUsagesRequestDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

@Component({
	selector: 'record-tool-usage',
	templateUrl: './recordToolUsage.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipAttributeDirectivesModule,
        DxTextBoxModule,
        WorkOrderFindFormComponent,
        AssetNumberFindFormComponent,
        OperationFindFormComponent,
        StepOrderFindFormComponent
    ],    
})

export class RecordToolUsage extends BaseComponentController implements OnInit, OnDestroy{
    recordToolUsageService: RecordToolUsageService;
    domain: RecordToolUsageDomain;
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    vari: any[];
    recordToolUsageGridContainer: string;
	recordToolUsageGridGenericName: string;
    isCreatingNewRecordTool: Boolean;
    selectMultipleRecordTool: Boolean;
    recordToolIsScreenReadOnly: Boolean;
    disableDeleteButton: Boolean;
    gridData: any[];
    selectedRecordTool: any;
    selectedRecordToolOriginalData: any;
    findFormLoaded: any;
    gridAssetList: string[];
    recordToolUsageGridConfig: TipGridConfig<any>;
    recordToolUsageGridHelper: GridHelper;
    lookupParams: any = {};

    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(OperationFindFormComponent) operationFindFormComponent: OperationFindFormComponent;
    @ViewChild(StepOrderFindFormComponent) stepOrderFindFormComponent: StepOrderFindFormComponent;
    @ViewChild(GridComponent) recordToolUsageDataGrid: GridComponent;

    constructor(recordToolUsageService: RecordToolUsageService, angularDataService: AngularDataService, recordToolUsageDomain: RecordToolUsageDomain, 
        messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("recordToolUsage", angularDataService, navigationService, recordToolUsageDomain, tipSharedService, router);
        this.domain = recordToolUsageDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
        this.messageDialogBoxService = messageDialogBoxService;
        this.recordToolUsageService = recordToolUsageService;
        this.recordToolUsageGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RECORD_TOOL_USAGE_GRID_CONTAINER;
        this.recordToolUsageGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RECORD_TOOL_USAGE_GRID_GENERIC_NAME;
        this.userData = this.angularDataService.getUser().getUserData();
    }

    ngOnInit(): void {
        super.onInit();

        this.gridData = [];
        this.isCreatingNewRecordTool = false;
        
        this.domain.clear();
        this.domain.recordToolEdited = false;
        this.selectedRecordTool = {};
        this.selectMultipleRecordTool = false;
        
        this.domain.workOrderMRUValues = this.angularDataService.getMRUList('workOrderMRU');
        this.findFormLoaded = {};
        //this.watchGtData();
        
        this.setRecordToolTabAccess();
    }

    ngAfterViewInit() {
        this.recordToolUsageGridHelper = new GridHelper(this.angularDataService, this.recordToolUsageGridContainer, 
            this.recordToolUsageGridGenericName, this.getGridInstance());
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getGridInstance() {
		return this.recordToolUsageDataGrid.getGridInstance();
	}

    setRecordToolTabAccess() {
        if (this.userData.gtData.gtAccessMap.GTfrmGtRecordToolUsage233 &&
            this.userData.gtData.gtAccessMap.GTfrmGtRecordToolUsage233.accessType == 'E') {
            this.recordToolIsScreenReadOnly = false;
        } else {
            this.recordToolIsScreenReadOnly = true;
        }
    }

    loadGridData() {
        this.recordToolUsageGridConfig = this.getGridConfig();
        this.gridData = [];
    }

    getGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.recordToolUsageGridContainer);
        gridConfig.columns = self.recordToolUsageService.getGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            'mode':          'cell',
            'allowUpdating': true,
        };

        gridConfig.onContentReady = (e) => {
            console.info('onContentReady', e);
            if (self.gridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRecordTool;
                if (keys.length == 0 && (isObjectNullOrEmpty(lastSelectedRow))) {
                    console.info('Selecting First Row');
                    e.component.selectRowsByIndexes([0]);
                    self.selectedRecordTool = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(self.selectedRecordTool, false);
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.domain.recordToolEdited == false) {
                if (e.data) {
                    self.selectedRecordTool = e.data;
                }
            }
            e.component.selectRows(self.selectedRecordTool, false);
            if (self.recordToolIsScreenReadOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption('toolNumber', 'allowEditing', false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption('toolNumber', 'allowEditing', true);
            }
        };

        gridConfig.onRowClick = (e) => {
            console.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(self.selectedRecordTool, false);
            }
        };

        gridConfig.onEditingStart = (e) => {
            console.info('onEditingStart', e);
            if (self.domain.recordToolEdited == false) {
                self.selectedRecordToolOriginalData = { ...self.selectedRecordTool};
            }
            if (self.domain.recordToolEdited == true && self.selectedRecordTool != e.data) {
                e.cancel = true;
            }
        };

        return gridConfig;
    }

    onToolNumValueChanged(e: ValueChangedEvent) {
        this.updateAssetList();
        this.domain.recordToolEdited = true;
    }

    openGridAssetNumberFindForm(index: number) {
        if (!this.recordToolIsScreenReadOnly) {
            let datagrid = this.getGridInstance();
            let record = datagrid.getKeyByRowIndex(index);
            if (!(this.domain.recordToolEdited && record != this.selectedRecordTool)) {
                this.assetNumberFindFormComponent.showFindForm();
            }
        }
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        this.updateAssetList();
        if (rows && rows.selectedRows[0].toolNum) {
            this.selectedRecordTool.toolNumber = rows.selectedRows[0].toolNum;
            this.selectedRecordTool.description = rows.selectedRows[0].toolNumDesc;
            this.domain.recordToolEdited = true;
        }
    }

    openWorkOrderFindForm() {
        if (!this.recordToolIsScreenReadOnly) {
            this.workOrderFindFormComponent.showFindForm();
            if (this.domain.workOrder != this.domain.oldWorkOrder) {
                this.domain.workOrderChanged();
            }
        }
    }

    workOrderFindOkClicked(rowData: WorkOrderFindFormEvent) {
        this.domain.workOrder = rowData.workOrder;
    }

    updateAssetList() {
        this.gridAssetList = this.gridData ? this.gridData.map(x => x.toolNumber) : [];
    }

    addRecordTool() {
        this.isCreatingNewRecordTool = true;
        this.domain.recordToolEdited = true;
        let newRecordTool = {
            "toolNumber":  null,
            "description": null
        };
        this.gridData.push(newRecordTool);
        this.selectedRecordTool = newRecordTool;
        let index = 0;
        let dataGrid = this.getGridInstance();
        dataGrid.selectRowsByIndexes([index]);
        this.openGridAssetNumberFindForm(index);
    }

    cancelRecordToolChanges() {
        if (this.isCreatingNewRecordTool) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRecordTool = this.gridData[0];
            }
        } else {
            let index = this.gridData.indexOf(this.selectedRecordTool);
            this.selectedRecordTool = this.selectedRecordToolOriginalData;
            this.gridData[index] = this.selectedRecordToolOriginalData;
        }
        this.isCreatingNewRecordTool = false;
        this.domain.recordToolEdited = false;
        this.selectMultipleRecordTool = false;
    }

    saveRecordToolChanges() {
        if (this.selectedRecordTool.toolNumber) {
            if (!this.gridAssetList.includes(this.selectedRecordTool.toolNumber)) {
                if (this.domain.workOrder) {
                    this.angularDataService.addMRUEntry('workOrderMRU', this.domain.workOrder);
                }
                let params: SaveUpdateRecordToolUsagesRequestDTO = {
                    "workOrder":     this.domain.workOrder,
                    "operationCode": this.domain.operationCode,
                    "stepOrder":     this.domain.stepOrder,
                    "stepOrderSub":  this.domain.subStepOrder,
                    "toolNum":       this.selectedRecordTool.toolNumber,
                    "businessUnit":  this.userData.businessUnit
                };
                this.saveRecordTool(params);
            } else {
                let warningMessage = this.vari[0].DUPLICATE_RECORD;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_TOOL_NUMBER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRecordTool(params) {
        this.recordToolUsageService.saveOrUpdateRecordToolUsages(params).subscribe(data => {
            if (data && data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.removeFromRecordToolGrid();
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.domain.recordToolEdited = false;
            } else {
                this.isCreatingNewRecordTool = false;
                this.domain.recordToolEdited = false;
                this.selectMultipleRecordTool = false;
            }
        });
    }

    openDeleteRecordToolConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.removeFromRecordToolGrid();
                }
            });
    }

    removeFromRecordToolGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRecordTool);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    this.selectedRecordTool = this.gridData[0];
                } else {
                    this.selectedRecordTool = {};
                }
                this.updateAssetList();
            }
        }
    }

    openWorkOrderOperationStepsFindForm() {
        if (!this.recordToolIsScreenReadOnly) {
            if (!this.domain.workOrder) {
                let warningMessage = this.vari[0].PLEASE_ENTER_VALID_WORK_ORDER_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.openOperationFindForm();
            }
        }
    }

    openOperationFindForm() {
        this.lookupParams.unsetAll = true;
        this.lookupParams.filterOpcodeFindForm = "T";
        this.lookupParams.workOrder = this.domain.workOrder;
        this.operationFindFormComponent.showFindForm(false);
    }

    operationFindFormGridClickOk(rowData: GOperation) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].operationCode) {
            this.domain.operationCode = rowData[0].operationCode;
        }
    }

    openStepSubStepFindForm() {
        if (!this.recordToolIsScreenReadOnly) {
            if (this.isNullOrEmpty(this.domain) || this.isNullOrEmpty(this.domain.workOrder)) {
                let warningMessage = this.getVariMessage('INVALID_OPERATION_ROUTING_COMBINATION');
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.openStepOrderFindForm();
            }
        }
    }

    openStepOrderFindForm(): void {
        if (!this.recordToolIsScreenReadOnly) {
            this.stepOrderFindFormComponent.showFindForm(this.domain.workOrder, this.domain.operationCode);
        }
    }

    stepOrderFindFormGridClickOK(selectedRow: StepOrderFindFormEventType): void {
        if (!listNullOrEmpty(selectedRow) && selectedRow[0].workOrder) {
            this.domain.stepOrder = selectedRow[0].stepOrder;
            this.domain.operationCode = selectedRow[0].operationCode;
            this.domain.subStepOrder = selectedRow[0].stepOrderSub;
        }
    }

    validateWorkOrder() {
        if (this.domain.workOrder && this.domain.workOrder != this.domain.oldWorkOrder) {
            let params: WorkOrderRequestDTO = {
                "workOrder":    this.domain.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.recordToolUsageService.getWorkOrder(params).subscribe(data => {
                if (data && data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    let shouldUpdateWorkOrder = false;
                    this.domain.workOrderChanged(shouldUpdateWorkOrder);
                } else {
                    this.domain.workOrderChanged();
                }
            });
        } else if (!this.domain.workOrder || this.domain.workOrder != this.domain.oldWorkOrder) {
            this.domain.workOrderChanged();
        }
    }

    //watchGtData() {
    //    this.scope.$watch(() => {
    //        return this.userData.gtData.gtype + '#' + this.userData.gtData.stockRoom;
    //    }, (newValue, oldValue) => {
    //        if (newValue != oldValue) {
    //            this.clear();
    //        }
    //    });
    //}

    clear() {
        this.domain.clear();
        this.gridData = [];
        this.selectedRecordTool = {};
    }
}
