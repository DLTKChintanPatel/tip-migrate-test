'use strict';

import { Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MDCategoryCodeDomain } from '../mdCategoryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {  GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { MDCategoryCodeCommonController } from '../mdCategoryCodeCommon.controller';
import { MDCategoryCodeListService } from './mdCategoryCodeList.service';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { CategoryCodeListState } from 'src/sm_client/app/interfaces/categoryCodeList.interface';
import * as lodash from 'lodash';

@Component({
	selector: 'md-category-code-list',
	templateUrl: './mdCategoryCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MDCategoryCodeList extends MDCategoryCodeCommonController implements OnInit, OnDestroy {
    mdCategoryCodeListService: MDCategoryCodeListService;
    mdCategoryCodeListGridContainer: string;
    mdCategoryCodeListGenericName: string;
    originalGridDataSource: TipGridDataSource<any>;
    domain: MDCategoryCodeDomain;
    mdCategoryCodeGridHelper: GridHelper;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;

    listState = signal<CategoryCodeListState>({
        originalGridData: [],
        gridConfig: null,
        selectedRecordIndex: -1,
        deleteDisabled: true,
        isGridReady: false
    });

    originalGridData = computed(() => this.listState().originalGridData);
    mdCategoryCodeListGridConfig = computed(() => this.listState().gridConfig);
    deleteDisabled = computed(() => this.listState().deleteDisabled);

    constructor(mdCategoryCodeListService: MDCategoryCodeListService, angularDataService: AngularDataService, mdCategoryCodeDomain: MDCategoryCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, protected router: Router) {
        super("mdCategoryCodeList", mdCategoryCodeListService,angularDataService, messageDialogBoxService,navigationService, mdCategoryCodeDomain, tipSharedService, router);
        this.mdCategoryCodeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_CATEGORY_CODE_LIST_GRID_CONTAINER;
        this.mdCategoryCodeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_CATEGORY_CODE_LIST_GRID_GENERIC_NAME;
        this.mdCategoryCodeListService = mdCategoryCodeListService;
        this.domain = mdCategoryCodeDomain;
        this.navigationService = navigationService;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
        this.setAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeListState();

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.updateGridConfig();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.mdCategoryCodeGridHelper = new GridHelper(this.angularDataService, this.mdCategoryCodeListGridContainer, this.mdCategoryCodeListGenericName, this.dataGrid.getGridInstance());
        this.originalGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentMDCategoryCodeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentMDCategoryCodeGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
        this.listState.update(current => ({
            ...current,
            isGridReady: true
        }));
    }

    private initializeListState(): void {
        const gridData = this.domain.originalGridData && this.domain.originalGridData.length > 0
            ? this.domain.originalGridData
            : [];

        this.listState.set({
            originalGridData: gridData,
            gridConfig: null,
            selectedRecordIndex: this.domain.currentRecordIndex || -1,
            deleteDisabled: true,
            isGridReady: false
        });
    }

    private updateGridConfig(): void {
        const config = this.listGetGridConfig();
        this.listState.update(current => ({
            ...current,
            gridConfig: config
        }));
    }

    loadData() {
        const gridData = this.domain.originalGridData && this.domain.originalGridData.length > 0
            ? this.domain.originalGridData
            : [];

        this.listState.update(current => ({
            ...current,
            originalGridData: gridData
        }));

        this.domain.originalGridData = gridData;
        this.updateGridConfig();
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.mdCategoryCodeListGridContainer,true);
        gridConfig.columns = this.mdCategoryCodeListService.getListGridColumns(this.vari[0]);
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
            e.component.beginUpdate();
            superOnContentReady(e);
            this.originalGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.originalGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.originalGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.onSelectionChanged = (e) => {
            const isDeleteDisabled = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
            this.domain.deleteDisable = isDeleteDisabled;
            this.listState.update(current => ({
                ...current,
                deleteDisabled: isDeleteDisabled
            }));
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigate(['/app/codemaintenance/mdcategorycode/mdcategorycodeformview']);
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);

                    const isDeleteDisabled = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
                    this.domain.deleteDisable = isDeleteDisabled;

                    this.listState.update(current => ({
                        ...current,
                        selectedRecordIndex: this.domain.currentRecordIndex,
                        deleteDisabled: isDeleteDisabled
                    }));
                }
            }
        };

        gridConfig.stateStoring = this.mdCategoryCodeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.mdCategoryCodeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow() {
        if (this.domain.dataGrid) {
            let dataGrid = this.domain.dataGrid.getGridInstance();
            dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
            GridHelper.scrollToSelectedListRowStandard(dataGrid);
        }
    }
}
