// LINT_TAG F154FD054619F1436C8D55BB471288081AA0C34E6E84AB8FB327C4EEE634A338
'use strict';


import { Component, OnDestroy, OnInit, Inject, ViewChild} from '@angular/core';
import DataService from '../../../../../../common/dataservice/dataService';
import { TmJobTypeDomain } from '../tmJobType.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {  GridComponent } from '../../../../../tipBasicComponents/grid/grid.component';
import {gridDoubleClick} from '../../../../../tipBasicComponents/grid/grid.component'
import {UIRouter} from '@uirouter/angular';


import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../../common/enums-angular';
import $log from 'hlog';
import { TipGridColumn, TipGridConfig } from '../../../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../../../tipBasicComponents/grid/gridHelper.util';

import { TmJobTypeCommonController } from '../tmJobTypeCommon.controller';
import { TmJobTypeListService } from './tmJobTypeList.sevice';
import { TipGridDataSource } from '../../../../../tipBasicComponents/grid/gridDataSource.util';
import lodash from 'lodash';

@Component({
	selector: 'tm-job-type-list',
	templateUrl: './tmJobTypeList.html'
  })
  export class TmJobTypeList extends TmJobTypeCommonController implements OnInit, OnDestroy {
    constructor(tmJobTypeListService: TmJobTypeListService, dataService: DataService,
        tmJobTypeDomain: TmJobTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super(tmPersonnelClassListService, dataService, $state, tmpersonnelclassdomain, $stateParams, $q, $scope, messageDialogBoxService);
        super("tmJobTypeList", tmJobTypeListService,dataService, messageDialogBoxService,uiRouter, tmJobTypeDomain, rootScope);
        this.tmJobTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_JOB_TYPE_LIST_GRID_CONTAINER;
        this.tmJobTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_JOB_TYPE_LIST_GRID_GENERIC_NAME;
        this.tmJobTypeListService = tmJobTypeListService;
        this.originalGridData = [];
        this.domain = tmJobTypeDomain;
        this.uiRouter = uiRouter;
        this.dataService = dataService;
        this.vari = this.dataService.languageObject;

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.updateGridRow();
        } );
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.rootScope.$on('LANGUAGE_READY', () => {
            this.vari = this.dataService.returnLanguage();
            this.tmJobTypeListGridConfig = this.listGetGridConfig();
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.tmJobTypeGridHelper = new GridHelper(this.dataService, this.tmJobTypeListGridContainer, this.tmJobTypeListGenericName, this.dataGrid.getGridInstance());
        this.originalGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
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
        this.tmJobTypeListGridConfig = this.listGetGridConfig();
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        if (this.domain.currentSelectedRecord) {
            // let key = {
            //     'personnelClass': this.domain.currentSelectedRecord.personnelClass,
            //     'businessUnit':   this.domain.currentSelectedRecord.businessUnit
            // };
            dataGrid.selectRows(this.domain.currentSelectedRecord, false);
            // dataGrid.selectRows(key, false);
            // dataGrid.option('focusedRowIndex', this.domain.currentRecordIndex);
        } else {
            dataGrid.selectRows(null, false);
        }
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmJobTypeListGridContainer,true); //Load default config from Grid Component
        gridConfig.columns = this.tmJobTypeListService.getListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'row'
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

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.deleteDisable = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
                }
            }
        };
        gridConfig.stateStoring = this.tmJobTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.tmJobTypeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        // gridConfig.keyExpr = [ 'personnelClass', 'businessUnit' ];
        // gridConfig.focusedRowEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e, true);
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridResults = self.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentGridResults = items;
                            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                            self.updateGridRow();
                        });
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                    self.updateGridRow();
                }
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
            // e.component.option('focusedRowIndex', self.domain.currentRecordIndex);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = e.data;
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'personnelClass',
                "caption":   lang.PERSONNEL_CLASS
            },
            {
                "alignment": 'center',
                "dataField": 'personnelClassDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            }
        ];
        return columns;
    }
}

