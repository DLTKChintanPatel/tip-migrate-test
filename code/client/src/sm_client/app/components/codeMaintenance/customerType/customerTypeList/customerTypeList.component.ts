// LINT_TAG 40C61A4E572E7596C0B268B4CA38E4E63D6E2D1E53E0512B6105087D95D67F22
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, AfterViewInit, Inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { CustomerTypeDomain } from '../customerType.domain';
import { CustomerTypeCommonController } from '../customerTypeCommon.controller';
import { CustomerTypeListService } from './customerTypeList.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'customer-type-list',
    templateUrl: './customerTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class CustomerTypeList extends CustomerTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    customerTypeListService: CustomerTypeListService;
    angularDataService: AngularDataService;
    domain: CustomerTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    customerTypeListGridContainer: string;
    customerTypeListGridGenericName: string;
    currentCustomerTypeGridResults: any[];
    customerTypeGridConfig: TipGridConfig<any>;
    customerTypeGridDataSource: TipGridDataSource<any>;
    customerTypeGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(customerTypeListService: CustomerTypeListService, angularDataService: AngularDataService, customerTypeDomain: CustomerTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('customerTypeList', angularDataService, navigationService, customerTypeDomain, tipSharedService);
        
        this.customerTypeListService = customerTypeListService;
        this.angularDataService = angularDataService;
        this.domain = customerTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.customerTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_CUSTOMER_TYPE_LIST_GRID_CONTAINER;
        this.customerTypeListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_CUSTOMER_TYPE_LIST_GRID_GENERIC_NAME;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'CUSTOMER_TYPE_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.customerTypeGridHelper = new GridHelper(this.angularDataService, this.customerTypeListGridContainer, this.customerTypeListGridGenericName, this.dataGrid.getGridInstance());
        this.customerTypeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        )
        this.loadData();
    }
    loadData() {
        if (this.domain.originalGridData) {
            this.currentCustomerTypeGridResults = this.domain.originalGridData;
        } else {
            this.currentCustomerTypeGridResults = [];
        }

        this.customerTypeGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.customerTypeListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.customerTypeListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.export = {
            "enabled": true,
            "fileName": 'DataFile',
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                if (this.domain.originalGridData.length > 0) {
                    this.customerTypeGridDataSource.initializeSelectionOnContentReady(e.component, {
                        forceSelection: true,
                        changeRecordSelection: this.changeSelectedRow.bind(this)
                    });
                    this.customerTypeGridDataSource.applyFilterAndSortingChanges(e.component, {
                        changeRecordSelection: this.changeSelectedRow.bind(this)
                    });
                }
            }
            e.component.endUpdate();
            this.customerTypeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.stateStoring = this.customerTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.customerTypeGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.customertype.customertypeformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}
