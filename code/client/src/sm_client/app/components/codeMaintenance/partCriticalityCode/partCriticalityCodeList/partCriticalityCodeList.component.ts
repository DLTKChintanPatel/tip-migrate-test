// LINT_TAG D3A5D313831A8982D2753A5E6D4B4218A63F97711996C54C8E687437CE041D8E
'use strict';
// TODO: Fix hlog import - import $log from "hlog";

import { PartCriticalityCodeCommonController } from '../partCriticalityCodeCommon.controller';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PartCriticalityCodeListService } from './partCriticalityCodeList.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { PartCriticalityCodeDomain } from '../partCriticalityCode.domain';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'part-criticality-code-list',
    templateUrl: './partCriticalityCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class PartCriticalityCodeList extends PartCriticalityCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    partCriticalityCodeListService: PartCriticalityCodeListService;
    angularDataService: AngularDataService;
    domain: PartCriticalityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[]

    partCriticalityCodeRowData: any;
    partCriticalityCodeGridData: any[];
    partCriticalityCodeGridConfig: TipGridConfig<any>;
    partCriticalityCodeGridContainer: string;
    partCriticalityCodeGridGenericName: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    partCriticalityGridHelper: GridHelper;
    partCriticalityGridDataSource: TipGridDataSource<any>

    constructor(partCriticalityCodeListService: PartCriticalityCodeListService, angularDataService: AngularDataService, partCriticalityCodeDomain: PartCriticalityCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("partCriticalityCodeList", angularDataService, navigationService, partCriticalityCodeDomain, tipSharedService);
        
        this.partCriticalityCodeListService = partCriticalityCodeListService;
        this.angularDataService = angularDataService;
        this.domain = partCriticalityCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.partCriticalityCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PART_CRITICALITY_CODE_GRID_CONTAINER;
        this.partCriticalityCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.PART_CRITICALITY_CODE_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        
        this.subscribeToEventQueueService(this.domain, 'PART_CRITICALITY_CODE_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.partCriticalityGridHelper = new GridHelper(this.angularDataService, this.partCriticalityCodeGridContainer, this.partCriticalityCodeGridGenericName, this.dataGrid.getGridInstance());
        this.partCriticalityGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.partCriticalityCodeGridData = this.domain.originalGridData;
        } else {
            this.partCriticalityCodeGridData = [];
        }
        this.partCriticalityCodeGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.partCriticalityCodeGridContainer);
        gridConfig.columns = this.partCriticalityCodeListService.getListGridColumns(this.vari[0]);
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
            e.component.beginUpdate();
            superOnContentReady(e);
            this.partCriticalityGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });
            this.partCriticalityGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.partCriticalityGridDataSource.storeState(e.component, this.domain.setPartCriticalityGridState.bind(this.domain));
            this.setAccess(); 
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.partcriticalitycode.partcriticalitycodeformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess(); 
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.partCriticalityGridHelper.initGridStateStoring(this.domain.getPartCriticalityGridState());
        gridConfig.toolbar = this.partCriticalityGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }
}
