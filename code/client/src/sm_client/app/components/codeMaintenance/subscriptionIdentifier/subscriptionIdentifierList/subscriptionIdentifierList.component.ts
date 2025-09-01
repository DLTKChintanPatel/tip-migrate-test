'use strict';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GSubscriptionIdent } from 'src/sm_client/app/common/dataservice/domain/gSubscriptionIdent.model';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { SubscriptionIdentifierDomain } from '../subscriptionIdentifier.domain';
import { SubscriptionIdentifierCommonController } from '../subscriptionIdentifierCommon.controller';
import { SubscriptionIdentifierListService } from './subscriptionIdentifierList.service';

@Component({
    selector: 'subscription-identifier-list',
    templateUrl: './subscriptionIdentifierList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class SubscriptionIdentifierList extends SubscriptionIdentifierCommonController implements OnInit, OnDestroy, AfterViewInit {
    subscriptionIdentifierListService: SubscriptionIdentifierListService;
    dataSerice: AngularDataService;
    domain: SubscriptionIdentifierDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    subscriptionIdentifierGridHelper: GridHelper;
    subscriptionIdentifierGridConfig: TipGridConfig<GSubscriptionIdent>
    subscriptionIdentifierGridDataSource: TipGridDataSource<GSubscriptionIdent>;
    subscriptionIdentifierGridContainer: string;
    subscriptionIdentifierGenericName: string;
    subscriptionIdentifierListData: GSubscriptionIdent [];

    constructor(subscriptionIdentifierListService: SubscriptionIdentifierListService, angularDataService: AngularDataService, subscriptionIdentifierDomain: SubscriptionIdentifierDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('subscriptionIdentifierList', angularDataService, navigationService, subscriptionIdentifierDomain, tipSharedService);
        this.subscriptionIdentifierListService = subscriptionIdentifierListService;
        this.angularDataService = angularDataService;
        this.domain = subscriptionIdentifierDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.subscriptionIdentifierGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUBSCRIPTION_IDENTIFIER_LIST_GRID_CONTAINER;
        this.subscriptionIdentifierGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUBSCRIPTION_IDENTIFIER_LIST_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "SUBSCRIPTION_IDENTIFIER_RECORD_CHANGED", (event) => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_SUBSCRIPTION_IDENTIFIER_RECORD", (event) => {
            this.subscriptionIdentifierListData = this.domain.originalGridData;
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.subscriptionIdentifierGridHelper = new GridHelper(this.angularDataService, this.subscriptionIdentifierGridContainer, this.subscriptionIdentifierGenericName, this.dataGrid.getGridInstance());
        this.subscriptionIdentifierGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentSubscriptionIdentifierGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentSubscriptionIdentifierGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )

        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.subscriptionIdentifierListData = this.domain.originalGridData;
        } else {
            this.subscriptionIdentifierListData = [];
        }
        this.subscriptionIdentifierGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() { 
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedRecord);
     }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<GSubscriptionIdent>(this.subscriptionIdentifierGridContainer);
        gridConfig.columns = this.subscriptionIdentifierListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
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
            e.component.beginUpdate();
            superOnContentReady(e);
            this.subscriptionIdentifierGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.subscriptionIdentifierGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.subscriptionIdentifierGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.stateStoring = this.subscriptionIdentifierGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.subscriptionIdentifierGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.subscriptionidentifier.subscriptionidentifierformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}// Missing CommonModule export
