// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { CountryCodeListService } from './countryCodeList.service';
import {CountryCodeDomain} from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from '../../../tipBasicComponents/grid/grid.component'
import {UIRouter} from '@uirouter/angular';
import { CountryCodeCommonController } from '../countryCodeCommon.controller';

import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import $log from 'hlog';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';

@Component({
	selector: 'country-code-list',
	templateUrl: './countryCodeList.html'
  })
export class CountryCodeList extends CountryCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    countryCodeListService: CountryCodeListService;
    countryCodeGridContainer: string;
    countryCodeGridGenericName: string;
    countryCodeGridData: any[];
    countryCodeGridDataSource: TipGridDataSource<any>;
    domain: CountryCodeDomain;
    countryCodeGridConfig: TipGridConfig<any>;
    countryCodeGridHelper: GridHelper;
    dataService: DataService;
    uiRouter: UIRouter;
    vari: any[];
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(countryCodeListService: CountryCodeListService, dataService: DataService,
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("countryCodeList", dataService, uiRouter, countryCodeDomain, rootScope);

        this.countryCodeListService = countryCodeListService;

        this.countryCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.COUNTRY_CODE_GRID_CONTAINER;
        this.countryCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.COUNTRY_CODE_GRID_GENERIC_NAME;

        this.domain = countryCodeDomain;
        this.countryCodeGridData = [];
        this.uiRouter = uiRouter;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "COUNTRY_CODE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.countryCodeGridHelper = new GridHelper(this.dataService, this.countryCodeGridContainer, this.countryCodeGridGenericName, this.dataGrid.getGridInstance());
        this.countryCodeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentCountryCodeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentCountryCodeGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.countryCodeGridData = this.domain.originalGridData;
        } else {
            this.countryCodeGridData = [];
        }

        this.countryCodeGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.countryCodeGridContainer);
        gridConfig.columns = this.countryCodeListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.export = {
            "enabled": true,
            "fileName": "DataFile",
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.countryCodeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.countryCodeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.countryCodeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };

        gridConfig.stateStoring = this.countryCodeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.countryCodeGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.clearDomainFlags();
                    this.uiRouter.stateService.go("app.codemaintenance.countrycode.countrycodeformview");
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

}
