'use strict';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GCaCode } from 'src/sm_client/app/common/dataservice/domain/gCaCode.model';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { CorrectiveActionCodeDomain } from '../correctiveActionCode.domain';
import { CorrectiveActionCodeCommonController } from '../correctiveActionCodeCommon.controller';
import { CorrectiveActionCodeListService } from './correctiveActionCodeList.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

@Component({
    selector: 'corrective-action-code-list',
    templateUrl: './correctiveActionCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class CorrectiveActionCodeList extends CorrectiveActionCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    correctiveActionCodeListService: CorrectiveActionCodeListService;
    dataSerice: AngularDataService;
    domain: CorrectiveActionCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    correctiveActionCodeGridHelper: GridHelper;
    correctiveActionCodeGridConfig: TipGridConfig<GCaCode>
    correctiveActionCodeGridDataSource: TipGridDataSource<GCaCode>;
    gridListGenericName: string;
    gridListContainer: string;
    correctiveActionCodeGridData: GCaCode [];

    constructor(correctiveActionCodeListService: CorrectiveActionCodeListService, angularDataService: AngularDataService, correctiveActionCodeDomain: CorrectiveActionCodeDomain,
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('correctiveActionCodeList', angularDataService, navigationService, correctiveActionCodeDomain, tipSharedService, router);
        this.correctiveActionCodeListService = correctiveActionCodeListService;
        this.angularDataService = angularDataService;
        this.domain = correctiveActionCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.gridListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.MD_CORRECTIVE_ACTION_LIST_GENERIC_NAME;
        this.gridListContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.MD_CORRECTIVE_ACTION_LIST_GRID_CONTAINER;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", (event) => {
            this.updateGridRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.correctiveActionCodeGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.correctiveActionCodeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )

        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.correctiveActionCodeGridData = this.domain.originalGridData;
        } else {
            this.correctiveActionCodeGridData = [];
        }
        this.correctiveActionCodeGridConfig = this.getListGridConfigs();
    }

    updateGridRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedRecord);
    }

    getListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig<GCaCode>(this.gridListContainer);
        gridConfig.columns = this.correctiveActionCodeListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.correctiveActionCodeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.correctiveActionCodeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.correctiveActionCodeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.stateStoring = this.correctiveActionCodeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.correctiveActionCodeGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.data);
                }
            }
        };
        return gridConfig;
    }
}// Missing CommonModule export
