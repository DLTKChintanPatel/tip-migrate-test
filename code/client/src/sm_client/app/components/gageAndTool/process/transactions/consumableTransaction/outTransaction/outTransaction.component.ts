'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { OutTransactionService } from './outTransaction.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';
import { ConsumableTransactionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/consumableTransactionRequestDTO.model';
import { FindFormProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model';
import { ConsumableTransactionDomain } from '../consumableTransaction.domain';
import { ConsumableTransactionCommonController } from "../consumableTransactionCommon.controller";
import { ConsumableTransactionService } from '../consumableTransaction.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'out-transaction',
	templateUrl: './outTransaction.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        WorkOrderFindFormComponent,
        LocationFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        CapitalizeDirective
    ],
})

export class OutTransaction extends ConsumableTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    outTransactionService: OutTransactionService;
    domain: ConsumableTransactionDomain;
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    vari: any[];
    outTransactionGridContainer: string;
	outTransactionGridGenericName: string;
    gridData: any[];
    outTransactionGridConfig: TipGridConfig<any>;
    outTransactionGridHelper: GridHelper;
    transactionAdded: Boolean;
    firstLoad: Boolean;
    fieldLabels: any;

    @ViewChild(GridComponent) outTransactionDataGrid: GridComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;
    @ViewChild(LocationFindFormComponent) locationFindFormComponent : LocationFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;
    @ViewChild(ContractFindFormComponent) contractFindFormComponent: ContractFindFormComponent;
    @ViewChild("outCommentsHtmlEditor") outCommentsHtmlEditorComponent: DxHtmlEditorComponent;

    constructor(outTransactionService: OutTransactionService, angularDataService: AngularDataService, consumableTransactionDomain: ConsumableTransactionDomain, 
        messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService,
        consumableTransactionService: ConsumableTransactionService, protected router: Router) {
        super("outTransaction", consumableTransactionDomain, tipSharedService, consumableTransactionService, router);
        
        this.domain = consumableTransactionDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
        this.messageDialogBoxService = messageDialogBoxService;
        this.outTransactionService = outTransactionService;
        this.outTransactionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CONSUMABLE_TRANSACTION_OUT_GRID_CONTAINER;
        this.outTransactionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CONSUMABLE_TRANSACTION_OUT_GENERIC_NAME;
        this.getCurrentLoggedInUserData();
    }

    ngOnInit(): void {
        super.onInit();

        this.activate();
        this.subscribeToEventQueueService(this.domain, 'TRANSACTIONS_ADDED', () => {
			this.transactionAdded = true;
            this.createMapSource();
            let dataGrid = this.getGridInstance();
            if (dataGrid) {
                dataGrid.selectAll();
            }
		});
    }

    ngAfterViewInit() {
        this.outTransactionGridHelper = new GridHelper(this.angularDataService, this.outTransactionGridContainer, this.outTransactionGridGenericName, this.getGridInstance());
        this.outTransactionGridConfig = this.getListGridConfig();
        this.setEditorConfig();    
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getGridInstance() {
		return this.outTransactionDataGrid.getGridInstance();
	}

    activate() {
        this.domain.clearTab();
        this.firstLoad = true;
        this.createMapSource();
        if (isNullOrUndefined(this.domain.transactionDate)) {
            this.outTransactionService.getCurrentDBTime().subscribe(data => {
                if (data && data.message) {
                    this.domain.transactionDate = new Date();
                } else {
                    if (data) {
                        let currDate: any = data.currentDate;
                        this.domain.transactionDate = new Date(currDate);
                    } else {
                        this.domain.transactionDate = new Date();
                    }
                    this.domain.info.dateTaken = this.domain.transactionDate;
                }
            });
        } else {
            this.domain.info.dateTaken = this.domain.transactionDate;
        }
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.outTransactionGridContainer);
        gridConfig.columns = this.outTransactionService.getListGridColumns(this.vari[0]);
        gridConfig.paging = {
            "pageSize": 8
        };
        gridConfig.selection = {
            "mode":               'multiple',
            "allowSelectAll":     false,
            "selectAllMode":      'allPages',
            "showCheckBoxesMode": 'none'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            console.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                if (this.firstLoad) {
                    this.firstLoad = false;
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && this.domain.currentSelectedRecord == null) {
                        this.setRecord(this.domain.gridDataResults[0]);
                    }
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(this.domain.currentSelectedRecord);
                    if (this.domain.currentRecordIndex >= 0 && !this.transactionAdded) {
                        this.updateGridRow(this.outTransactionDataGrid);
                    } else {
                        this.transactionAdded = false;
                    }
                }
            //    let newFilter = e.component.getCombinedFilter();
            //    let newSortOptions = getAllSortOptions(e.component);
            //    let isFilterOrSortChanged = this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions);
            //    if (isFilterOrSortChanged) {
            //        this.filter = newFilter;
            //        this.sortOptions = newSortOptions;
            //        this.domain.mapSource.filter(this.filter ? this.filter : null);
            //        this.domain.mapSource.sort(this.sortOptions ? this.sortOptions : null);
            //        this.domain.mapSource.load().done((items) => {
            //            console.info('My filtered datasource', items);
            //            this.domain.gridDataResults = items;
            //            this.setRecordAfterSortOrFilterChanged();
            //        });
            //    }
            }
            this.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            console.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0 && !this.domain.recordEdited) {
                this.setRecord(e.selectedRowsData[0]);
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            } else {
                e.component.selectRowsByIndexes([this.domain.currentRecordIndex]);
            }
        };
        gridConfig.onEditingStart = (e) => {
            console.info('onEditingStart', e);
            if (this.domain.recordEdited) {
                e.cancel = true;
            }
        };

        gridConfig.stateStoring = this.outTransactionGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.outTransactionGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    openLocationFindForm() {
        this.locationFindFormComponent.showFindForm();            
    }

    locationFindFormGridClickOK(rowData: LocationFindFormEvent) {
        if (rowData && rowData.length > 0) {
            this.domain.info.location = rowData[0].locateCode;
        }
    }

    openProjectFindForm() {
        this.projectFindFormComponent.showFindForm();
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.info.project = selectedRows[0].project;
            this.domain.info.contract = selectedRows[0].contract;
        }
    }

    setContractFromProject() {
        if (!isNullOrEmpty(this.domain.info.project)) {
            let params: FindFormProjectListRequestDTO = {
                "project":             this.domain.info.project,
                "useProgramToProject": "F",
                "businessUnit":        this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.getProjectList(params).subscribe(data => {
                if (data.projectList && data.projectList.length > 0) {
                    this.domain.info.contract = data.projectList[0].contract;
                }
            });
        }
    }

    openContractFindForm() {
        this.contractFindFormComponent.showFindForm();
    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.domain.info.contract = selectedRow[0].contract;
        }
    }

    openWorkOrderFindForm() {
        this.workOrderFindFormComponent.showFindForm();
    }
    
    workOrderFindOkClicked(rowData: WorkOrderFindFormEvent) {
        if (rowData) {
            this.domain.info.workOrder = rowData.workOrder;
            this.domain.info.project = rowData.project;
            this.domain.info.contract = rowData.contract;
        }    
    }

    setProjectAndContractFromWorkOrder() {
        if (!isNullOrEmpty(this.domain.info.workOrder)) {
            let params: WorkOrderRequestDTO = {
                "workOrder":    this.domain.info.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.outTransactionService.getWorkOrder(params).subscribe(data => {
                if (data && data.workOrder) {
                    this.domain.info.project = data.workOrder.project;
                    this.domain.info.contract = data.workOrder.contract;
                }
            });
        }
    }

    checkOutTransactionData(warningAccepted: string[] = [], continueDespiteFails = false, skipLoginIdValidation = false) {
        this.validateEmployee(skipLoginIdValidation).then(() => {
            let params: ConsumableTransactionRequestDTO = {
                ...this.domain.info,
                "gtType":               this.userData.gtData.gtype,
                "stockRoom":            this.userData.gtData.stockRoom,
                "loginId":              this.domain.header.loginId,
                "warningAccepted":      warningAccepted,
                "businessUnit":         this.userData.businessUnit,
                "continueCheckOut":     continueDespiteFails,
                "gtInventoryTransList": this.domain.originalGridData
            };
            this.outTransactionService.checkOutConsumableTransaction(params).subscribe(data => {
                if (data && data.message) {
                    this.showWarningMessage(data.message);
                } else if (data && !isNullOrEmpty(data.fails)) {
                    this.validateCheckOutServerSide(data.fails);
                } else {
                    this.cancelTransaction();
                }
            });
        });
    }

    validateCheckOutServerSide(fails) {
        let failList: string[] = [];
        let preventList: string[] = [];
        this.fieldLabels = {
            "location":  this.vari[0].LOCATION_CODE,
            "workOrder": this.vari[0].WORK_ORDER,
            "project":   this.vari[0].PROJECT,
            "contract":  this.vari[0].CONTRACT
        };
        for (let field in fails) {
            if (fails[field] == this.enums.VALIDATION_TYPE.VALIDATION || fails[field] == this.enums.VALIDATION_TYPE.NULL_ALLOW) {
                if (!preventList.includes(field)) {
                    preventList.push(field);
                }
            } else {
                failList.push(field);
            }
        }
        if (preventList.length > 0) {
            let message = this.getVariMessage('ENTER_VALID_VARIABLE');
            message = message.replace('%1%', preventList.map(field => this.fieldLabels[field]).join(', '));
            this.showWarningMessage(message).then(() => {
                this.doFocus(preventList[0]);
            });
        } else if (failList.length > 0) {
            this.showNextWarningMessage(failList);
        }
    }

    showNextWarningMessage(failList, acceptedWarnings: string[] = []) {
        if (failList.length == 0) {
            this.checkOutTransactionData(acceptedWarnings, true, true);
        } else {
            let field = failList[0];
            let message = this.getVariMessage('YES_NO_VARIABLE');
            message = message.replace('%1%', this.fieldLabels[field]);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    failList.shift();
                    acceptedWarnings.push(field);
                    this.showNextWarningMessage(failList, acceptedWarnings);
                } else {
                    setTimeout(() => {
                        this.doFocus(failList[0]);
                    }, 0);
                }
            });
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.outCommentsHtmlEditorComponent, editorConfig);
    }
}
