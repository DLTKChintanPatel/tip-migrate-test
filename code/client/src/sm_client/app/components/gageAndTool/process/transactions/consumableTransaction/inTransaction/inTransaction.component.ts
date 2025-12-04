'use strict';

import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { InTransactionService } from './inTransaction.service';
// MIGRATION: UI-Router removed
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../../../components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ConsumableTransactionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/consumableTransactionRequestDTO.model';
import { ConsumableTransactionDomain } from '../consumableTransaction.domain';
import { ConsumableTransactionCommonController } from "../consumableTransactionCommon.controller";
import { ConsumableTransactionService } from '../consumableTransaction.service';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';

@Component({
	selector: 'in-transaction',
	templateUrl: './inTransaction.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,        GridComponent,
        FormsModule
    ],    
})

export class InTransaction extends ConsumableTransactionCommonController implements OnInit, OnDestroy, AfterViewInit {
    inTransactionService: InTransactionService;
    domain: ConsumableTransactionDomain;
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    vari: any[];
    inTransactionGridContainer: string;
	inTransactionGridGenericName: string;
    gridData: any[];
    inTransactionGridConfig: TipGridConfig<any>;
    inTransactionGridHelper: GridHelper;
    transactionAdded: Boolean;
    firstLoad: Boolean;

    @ViewChild(GridComponent) inTransactionDataGrid: GridComponent;
    @ViewChild("inCommentsHtmlEditor") inCommentsHtmlEditorComponent: DxHtmlEditorComponent;
    
    constructor(inTransactionService: InTransactionService, angularDataService: AngularDataService, consumableTransactionDomain: ConsumableTransactionDomain,
        messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, 
        consumableTransactionService: ConsumableTransactionService, protected router: Router) {
        super("inTransaction", consumableTransactionDomain, tipSharedService, consumableTransactionService, router);
        
        this.domain = consumableTransactionDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
        this.messageDialogBoxService = messageDialogBoxService;
        this.inTransactionService = inTransactionService;
        this.inTransactionGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CONSUMABLE_TRANSACTION_IN_GRID_CONTAINER;
        this.inTransactionGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CONSUMABLE_TRANSACTION_IN_GENERIC_NAME;
        this.getCurrentLoggedInUserData();
    }

    ngOnInit(): void {
        super.onInit();

        this.activate();
        let self = this;

        this.subscribeToEventQueueService(this.domain, 'TRANSACTIONS_ADDED', () => {
			self.transactionAdded = true;
            self.createMapSource();
            let dataGrid = this.getGridInstance();
            if (dataGrid) {
                dataGrid.selectAll();
            }
		});
    }

    ngAfterViewInit() {
        this.inTransactionGridHelper = new GridHelper(this.angularDataService, this.inTransactionGridContainer, this.inTransactionGridGenericName, this.getGridInstance());
        this.inTransactionGridConfig = this.getListGridConfig();
        this.setEditorConfig();    
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getGridInstance() {
		return this.inTransactionDataGrid.getGridInstance();
	}

    activate() {
        this.domain.clearTab();
        this.firstLoad = true;
        this.createMapSource();
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.inTransactionGridContainer);
        gridConfig.columns = this.inTransactionService.getListGridColumns(this.vari[0]);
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
            //e.component.beginUpdate();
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
                        this.updateGridRow(this.inTransactionDataGrid);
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
            //this.domain.gridSettings = e.component.state();
            //66e.component.endUpdate();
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

        gridConfig.stateStoring = this.inTransactionGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.inTransactionGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    checkInTransactionData() {
        this.validateEmployee(false).then(() => {
            let params: ConsumableTransactionRequestDTO = {
                ...this.domain.info,
                "gtType":               this.userData.gtData.gtype,
                "stockRoom":            this.userData.gtData.stockRoom,
                "loginId":              this.domain.header.loginId,
                "businessUnit":         this.userData.businessUnit,
                "gtInventoryTransList": this.domain.originalGridData
            };
            this.inTransactionService.checkInConsumableTransaction(params).subscribe(data => {
                if (data && data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.cancelTransaction();
                }
            });
        });
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.inCommentsHtmlEditorComponent, editorConfig);
    }
}
