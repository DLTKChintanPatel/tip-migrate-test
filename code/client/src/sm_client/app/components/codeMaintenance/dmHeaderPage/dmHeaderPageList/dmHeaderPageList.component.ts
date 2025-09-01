// LINT_TAG DF800967CCE6969464B16842CAA645738CC9AC0547279FD7924A1CFFDF1D97E7
'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import BaseComponentController from '../../../baseComponent.controller';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { DmHeaderPageListService } from './dmHeaderPageList.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {DmHeaderPageDomain, DmHeaderPageDomainEventTypes} from '../dmHeaderPage.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { DmProcessReport } from 'src/sm_client/app/common/dataservice/domain/dmProcessReport.model';
import { DmProcessReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmProcessReportRequestDTO.model';
import * as lodash from 'lodash';

@Component({
	selector: 'dm-header-page-list',
	templateUrl: './dmHeaderPageList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class DmHeaderPageList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dmHeaderPageListService: DmHeaderPageListService;
    domain: DmHeaderPageDomain;
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    vari: any[];
    firstLoad: boolean;
    dmHeaderPageListGridContainer: string;
    dmHeaderPageListGridGenericName: string;
    dmHeaderPageListGridConfig: TipGridConfig<DmProcessReport>;
    dmHeaderPageListGridHelper: GridHelper;
    
    @ViewChild(GridComponent) dmHeaderPageListGrid: GridComponent;

    constructor(dmHeaderPageListService: DmHeaderPageListService, angularDataService: AngularDataService, dmHeaderPageDomain: DmHeaderPageDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("dmHeaderPageList", angularDataService, navigationService, dmHeaderPageDomain, tipSharedService);
        this.dmHeaderPageListService = dmHeaderPageListService;
        this.domain = dmHeaderPageDomain;       
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dmHeaderPageListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_HEADER_PAGE_LIST_GRID_CONTAINER;
        this.dmHeaderPageListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_HEADER_PAGE_LIST_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();

        this.firstLoad = true;

        this.domain.createMapSource();
        
        this.subscribeEvents();
    }

    ngAfterViewInit() {
        this.dmHeaderPageListGridConfig = this.getDmHeaderPageListGridConfig(this);
        this.dmHeaderPageListGridHelper = new GridHelper(this.angularDataService, this.dmHeaderPageListGridContainer, 
            this.dmHeaderPageListGridGenericName, this.dmHeaderPageListGrid.getGridInstance());
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    subscribeEvents() {
        this.subscribeToEventQueueService(this.domain, 'DM_HEADER_PAGE_RECORD_CHANGED', () => {
			this.changeSelectedRow();
		});
    }

    getGridInstance() {
		return this.dmHeaderPageListGrid.getGridInstance();
	}

    loadData() {
        if (!this.domain.dmHeaderPageGridData || this.domain.dmHeaderPageGridData.length < 1) {
            let params: DmProcessReportRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.dmHeaderPageListService.getDmProcessReportList(params).subscribe(data => {
                if (data && data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data && data.dmProcessReportList) {
                        let dateModifiedData = data.dmProcessReportList.map(row => {
                            // this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.dmHeaderPageGridData = dateModifiedData;
                    } else {
                        this.domain.dmHeaderPageGridData = [];
                    }
                    this.domain.createMapSource();
                    this.domain.firstLoad = true;
                }
            });
        }
    }

    getDmHeaderPageListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmHeaderPageListGridContainer)
        gridConfig.columns = self.dmHeaderPageListService.getDmHeaderPageListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            console.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.getGridInstance();

            if (this.domain.dmHeaderPageGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                console.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    self.dmHeaderPageRowData = e.component.getSelectedRowsData();
                    if (self.dmHeaderPageRowData) {
                        this.domain.currentSelectedRecord = self.dmHeaderPageRowData[0];
                        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.dmHeaderPageGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            console.info('My filtered datasource', items);
                            self.domain.dmHeaderPageGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.dmHeaderPageGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
                this.domain.setIsReadOnlyValue(this.userData);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.dmheaderpage.dmheaderpagegeneral')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.dmHeaderPageGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                    this.domain.setIsReadOnlyValue(this.userData);
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
    }
}
