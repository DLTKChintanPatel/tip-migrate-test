// LINT_TAG D85274360E7E7DF2A0D3FC0F010E8C29FC1B165A9397F6EA0F42288AACA8BFF7
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {ProductSubgroupCommonController} from "../productSubgroupCommon.controller";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ProductSubgroupDomain} from "../productSubgroup.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ProductSubgroupListService} from "./productSubgroupList.service";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'product-subgroup-list',
    templateUrl: './productSubgroupList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class ProductSubgroupList extends ProductSubgroupCommonController implements OnInit, OnDestroy, AfterViewInit {
    productSubgroupListService: ProductSubgroupListService;
    angularDataService: AngularDataService;
    domain: ProductSubgroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    gridListGenericName: string;
    gridListContainer: string;
    gridListConfig: TipGridConfig<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    productSubgroupGridHelper: GridHelper;
    productSubgroupGridDataSource: TipGridDataSource<any>;
    constructor(productSubgroupListService: ProductSubgroupListService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, productSubgroupDomain: ProductSubgroupDomain, messageDialogBoxService: MessageDialogBoxService) {
        super('productSubgroupList', angularDataService, navigationService, productSubgroupDomain, messageDialogBoxService, tipSharedService);

        this.productSubgroupListService = productSubgroupListService;
        this.angularDataService = angularDataService;
        this.domain = productSubgroupDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_PRODUCT_SUBGROUP_GENERIC_NAME;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_PRODUCT_SUBGROUP_GRID_CONTAINER;

    }

    ngOnInit() {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateGridRow();
        });
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.productSubgroupGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.productSubgroupGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.activate();
    }

    activate() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.gridListConfig = this.getListGridConfigs(this);
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer) //Load default config from Grid Component
        gridConfig.columns = this.productSubgroupListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "enabled": true,
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            this.productSubgroupGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.productSubgroupGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.productSubgroupGridDataSource.storeState(e.component, this.domain.setProductSubgroupGridState.bind(this.domain));
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.data);
                    this.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = this.productSubgroupGridHelper.initGridStateStoring(this.domain.getProductSubgroupGridState());
        gridConfig.toolbar = this.productSubgroupGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}
