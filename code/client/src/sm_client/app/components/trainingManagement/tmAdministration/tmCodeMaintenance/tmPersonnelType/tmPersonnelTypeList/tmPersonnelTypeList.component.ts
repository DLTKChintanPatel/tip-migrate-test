// LINT_TAG 7FF9ED8DC7E09865BB75FF8093CB44DDE674A7EBDFE75C737BD50C26F45EB53A
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { TmPersonnelTypeCommonController } from '../tmPersonnelTypeCommon.controller';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmPersonnelTypeListService } from './tmPersonnelTypeList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmPersonnelTypeDomain } from '../tmPersonnelType.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TmPersonnelType } from 'src/sm_client/app/common/dataservice/domain/tmPersonnelType.model';
import {GRID_CONTAINERS_GENERIC_NAMES} from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';

@Component({
	selector: 'tm-personnel-type-list',
	templateUrl: './tmPersonnelTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
})

export class TmPersonnelTypeList extends TmPersonnelTypeCommonController implements OnInit, OnDestroy {
    
    tmPersonnelTypeListService: TmPersonnelTypeListService;
    tmPersonnelTypeGridContainer: string;
    tmPersonnelTypeListGridGenericName: string;
    tmPersonnelTypeListGridData: TmPersonnelType[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    tmPersonnelTypeGridConfig: TipGridConfig<any>;
    $state: any;
    tmPersonnelTypeGridHelper: GridHelper;
    domain: TmPersonnelTypeDomain;
    tmPersonnelTypeGridDataSource: any;
    firstLoad: boolean;

    constructor(tmPersonnelTypeListService: TmPersonnelTypeListService, tmPersonnelTypeDomain: TmPersonnelTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService ) {
        super('tmPersonnelTypeList', navigationService, tmPersonnelTypeDomain, tipSharedService);

        this.tmPersonnelTypeListService = tmPersonnelTypeListService;
        this.domain = tmPersonnelTypeDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.tmPersonnelTypeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_TYPE_LIST_GRID_CONTAINER;
        this.tmPersonnelTypeListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_TYPE_LIST_GRID_GENERIC_NAME;

    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
       });

       this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
           this.changeSelectedRow();
      });
            
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.tmPersonnelTypeGridHelper = new GridHelper(this.angularDataService, this.tmPersonnelTypeGridContainer, this.tmPersonnelTypeListGridGenericName, this.dataGrid.getGridInstance());
        this.tmPersonnelTypeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.tmPersonnelTypeGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmPersonnelTypeGridContainer);
        gridConfig.columns = self.tmPersonnelTypeListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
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
            e.component.beginUpdate();
            superOnContentReady(e);
            this.tmPersonnelTypeGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });
            this.tmPersonnelTypeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.tmPersonnelTypeGridDataSource.storeState(e.component, this.domain.setTmPersonnelTypeGridState.bind(this.domain));
            this.setAccess();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.tmPersonnelTypeGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.tmPersonnelTypeGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }

}

