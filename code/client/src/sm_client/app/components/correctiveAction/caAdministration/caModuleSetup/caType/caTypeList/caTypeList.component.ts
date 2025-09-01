// LINT_TAG F46804D09E66BDEC9BA4E794C1EB56F14CBD3110CAD8FFE6509B2BDC322E56DF
'use strict';

// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeService } from '../caType.service';
import { CaTypeListService } from './caTypeList.service';
import { CaTypeDomain } from '../caType.domain';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'ca-type-list',
	templateUrl: './caTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        DownloadModuleTypeSettingsComponent,        GridComponent,        FormsModule
    ],    
  })
export class CaTypeList extends CaTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    caTypeListService: CaTypeListService;
    caTypeService: CaTypeService;
    caTypeListGridContainer: string;
    caTypeListGenericName: string;
    caTypeGridData: any[];
    caTypeGridDataSource: TipGridDataSource<any>;
    domain: CaTypeDomain;
    caTypeListCurrentGridConfig: TipGridConfig<any>;
    caTypeGridHelper: GridHelper;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    vari: any[];
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(caTypeListService: CaTypeListService, caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("caTypeList", caTypeService, caTypeDomain, navigationService, tipSharedService);
        this.caTypeListService = caTypeListService;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        this.caTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_TYPE_LIST_GRID_CONTAINER;
        this.caTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_TYPE_LIST_GRID_GENERIC_NAME;
        
        this.subscribeToEventQueueService(this.domain, "CA_TYPE_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "CA_SHOW_HISTORY_CHANGED", () => {
            this.domain.createMapSource();
            this.domain.dataGrid.getGridInstance().refresh();
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.caTypeGridHelper = new GridHelper(this.angularDataService, this.caTypeListGridContainer, this.caTypeListGenericName, this.dataGrid.getGridInstance());
        this.domain.caTypeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentCaTypeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentCaTypeGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.caTypeListCurrentGridConfig = this.getCaTypeListCurrentGridConfig(this);
        if (this.domain.showHistory) {
            return;
        }
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.caTypeListService.getCaTypeCurrentList(params).subscribe(data => {
            if (data?.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data?.caTypeList) {
                    let dateModifiedData = data.caTypeList.map(row => {
                        this.convertDataForUi(row);

                        return row;
                    });
                    this.domain.caTypeGridOriginalData = dateModifiedData;
                } else {
                    this.domain.caTypeGridData = [];
                }
                this.caTypeFilter();
                this.domain.firstLoad = true;
            }
        });
    }

	getCaTypeListCurrentGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caTypeListGridContainer);
        gridConfig.columns = self.caTypeListService.getCaTypeListCurrentGridColumns(this.vari[0]);
        if (this.domain.showHistory) {
            let additionalColumns = this.caTypeListService.getAdditionalGridColumnsForHistory(this.vari[0]);
            gridConfig.columns?.push(...additionalColumns);
        }
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid =this.domain.dataGrid.getGridInstance(this.caTypeListGridContainer);

            if (this.domain.caTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                this.domain.firstLoad = false;
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && isObjectNullOrEmpty(lastSelectedRow) ) {
                    e.component.selectRowsByIndexes([0]);
                    self.caTypeRowData = e.component.getSelectedRowsData()[0];
                    if (self.caTypeRowData) {
                        this.domain.currentSelectedRecord = self.caTypeRowData;
                        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.setRecord(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.caTypeGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            self.domain.caTypeGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.caTypeGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                } else {
                    self.domain.currentRecordIndex = self.domain.caTypeGridResults.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex === -1 && self.domain.caTypeGridResults.length > 0) {
                        self.domain.currentRecordIndex = 0;
                        self.setRecord(self.domain.caTypeGridResults[self.domain.currentRecordIndex]);
                    }
                    self.changeSelectedRow();
                }
            }
        };
		gridConfig.stateStoring = this.caTypeGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.caTypeGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.catype.activation')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.caTypeGridResults.indexOf(e.data);
                    this.setScreenStatus();
                    this.changeSelectedRow();
                }
            }
        };
        // let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.caTypeGridResults.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.caTypeGridResults[self.domain.currentRecordIndex];
            // superOnRowScroll(e);
        };

        return gridConfig;
    }

	caTypeFilter() {
        let previousLength = this.domain.caTypeGridData.length;
        this.domain.caTypeGridData = this.domain.caTypeGridOriginalData
			.filter(item => item.type.startsWith(this.domain.caTypeFilterValue));
        if (previousLength != this.domain.caTypeGridData.length) {
            let dataGrid = this.domain.dataGrid.getGridInstance(this.caTypeListGridContainer);
            dataGrid.clearSelection();
            this.domain.currentSelectedRecord = {};
        }
        this.domain.createMapSource();
    }

	changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance(this.caTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('CA', businessUnit, selectedModuleType);
    }
}
