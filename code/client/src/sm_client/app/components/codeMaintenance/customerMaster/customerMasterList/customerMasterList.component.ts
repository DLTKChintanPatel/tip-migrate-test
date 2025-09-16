'use strict';

import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import {CustomerMasterDomain} from "../customerMaster.domain";
import {CustomerMasterListService} from "./customerMasterList.service";
import {CustomerMasterCommonController} from "../customerMasterCommon.controller";
import {GCustomer} from "../../../../common/dataservice/domain/gCustomer.model";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../../tipBasicComponents/grid/gridDataSource.util";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import $log from "hlog";
import {TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";

@Component({
    selector: 'customer-master-list',
    templateUrl: './customerMasterList.html'
})
export class CustomerMasterList extends CustomerMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    customerMasterListService: CustomerMasterListService;
    domain: CustomerMasterDomain;

    gridContainer: string;
    gridGenericName: string;
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<GCustomer>;
    gridDataSource: TipGridDataSource<GCustomer>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    clickTimer: any;
    lastRowCLickedId: number;

    constructor(customerMasterListService: CustomerMasterListService,
                customerMasterDomain: CustomerMasterDomain, tipSharedService: TipSharedService) {
        super("customerMasterList", customerMasterDomain, tipSharedService);

        this.customerMasterListService = customerMasterListService;
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CUSTOMER_MASTER_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CUSTOMER_MASTER_GRID_GENERIC_NAME;

        this.domain = customerMasterDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        this.setupGrid();
    }

    setupGrid() : void {
        this.domain.dataGrid = this.dataGrid;
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );
        this.loadGridData();
    }

    loadGridData() : void {
        if (this.domain.originalGridData.length == 0) {
            this.domain.originalGridData = [];
        }
        this.gridConfig = this.getListGridConfig();
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.customerMasterListService.getListGridColumns(this.vari[0]);
        gridConfig.keyExpr = 'gcustomerPk';
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        gridConfig.paging = {
            "enabled": false
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                })
                this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                });
            }
            this.setRecord(this.domain.currentSelectedRecord);
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.currentGridResults.findIndex(customer => customer.gcustomerPk == e.selectedRowsData[0].gcustomerPk);
                this.loadCustomerSiteData(false);
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    // Double click - navigate to general tab
                    this.navToTab('generalTab');
                } else {
                    this.clickTimer = setTimeout(() => {}, 350);
                }
                this.lastRowCLickedId = e.rowIndex;
            }
        };

        return gridConfig;
    }

    changeSelectedRow() : void {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
    }
}
