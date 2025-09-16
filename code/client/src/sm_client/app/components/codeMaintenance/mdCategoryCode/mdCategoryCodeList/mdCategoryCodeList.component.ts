// LINT_TAG 872CBAB336BC65EB168F025CFF5BF6CC13721FD4A5D0ABAE4774315A8F0107D7
'use strict';


import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { MDCategoryCodeDomain } from '../mdCategoryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {  GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from '../../../tipBasicComponents/grid/grid.component'
import {UIRouter} from '@uirouter/angular';


import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import $log from 'hlog';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';

import { MDCategoryCodeCommonController } from '../mdCategoryCodeCommon.controller';
import { MDCategoryCodeListService } from './mdCategoryCodeList.service';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import lodash from 'lodash';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';


@Component({
    selector: 'md-category-code-list',
    templateUrl: './mdCategoryCodeList.html',
    imports: [GridModule]
})
export class MDCategoryCodeList extends MDCategoryCodeCommonController implements OnInit, OnDestroy {
    mdCategoryCodeListService: MDCategoryCodeListService;
    mdCategoryCodeListGridContainer: string;
    mdCategoryCodeListGenericName: string;
    originalGridData: any[];
    originalGridDataSource: TipGridDataSource<any>;
    domain: MDCategoryCodeDomain;
    mdCategoryCodeListGridConfig: TipGridConfig<any>;
    mdCategoryCodeGridHelper: GridHelper;
    angularDataService: AngularDataService;
    uiRouter: UIRouter;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(mdCategoryCodeListService: MDCategoryCodeListService, angularDataService: AngularDataService,
        mdCategoryCodeDomain: MDCategoryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("mdCategoryCodeList", mdCategoryCodeListService,angularDataService, messageDialogBoxService,uiRouter, mdCategoryCodeDomain, tipSharedService);
        this.mdCategoryCodeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_CATEGORY_CODE_LIST_GRID_CONTAINER;
        this.mdCategoryCodeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_CATEGORY_CODE_LIST_GRID_GENERIC_NAME;
        this.mdCategoryCodeListService = mdCategoryCodeListService;
        this.originalGridData = [];
        this.domain = mdCategoryCodeDomain;
        this.uiRouter = uiRouter;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
        this.setAccess();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.mdCategoryCodeListGridConfig = this.listGetGridConfig();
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
        )
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 0) {
            this.originalGridData = this.domain.originalGridData;
        } else {
            this.originalGridData = [];
            this.domain.originalGridData = [];
        }
        this.mdCategoryCodeListGridConfig = this.listGetGridConfig();
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.mdCategoryCodeListGridContainer,true); //Load default config from Grid Component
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
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.originalGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true, // to enforce at least one record is selected in the grid
                changeRecordSelection: this.changeSelectedRow.bind(this) // the method which is called to select record programmatically
            });
            this.originalGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
		// execute other operations if needed
            e.component.endUpdate();
		// After all the update, store the state for persistence
            this.originalGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        
        gridConfig.onSelectionChanged = (e) => {
            this.domain.deleteDisable = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.uiRouter.stateService.go("app.codemaintenance.mdcategorycode.mdcategorycodeformview");
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.deleteDisable = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
                }
            }
        };
        gridConfig.stateStoring = this.mdCategoryCodeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.mdCategoryCodeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }
}

