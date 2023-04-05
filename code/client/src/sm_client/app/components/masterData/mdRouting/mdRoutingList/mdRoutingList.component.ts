// LINT_TAG 3E45256C9C4A03C3B93E2907415FA1907DC6D07C64DB22E9B13DE87AABA3E252
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DataSource from 'devextreme/data/data_source';
import $log from 'hlog';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../../baseComponent.controller';
import { getAllSortOptions, GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { MdRoutingComponent } from '../mdRouting.component';
import { MdRoutingDomain } from '../mdRouting.domain';
import { MdRoutingListService } from './mdRoutingList.service';

@Component({
    selector: 'md-routing-list',
    templateUrl: './mdRoutingList.html',
})
export class MdRoutingListComponent extends BaseComponentController implements OnInit, OnDestroy{
    domain: MdRoutingDomain;
    angularDataService: AngularDataService;
    mdRoutingListService: MdRoutingListService;
    routingListGridData: any[];
    gridListContainer: string;
    routingListGenericName: string;
    gridListConfig: TipGridConfig<any>;
    mdRoutingComponent: MdRoutingComponent;
    doubleClicked: boolean;
    firstLoad: boolean;
    sortOptions: any;
    filter: any;
    gridListHelper: GridHelper;
    @ViewChild('gridListComponent') gridListComponent: GridComponent;

    constructor(mdRoutingListService : MdRoutingListService, angularDataService: AngularDataService, mdRoutingDomain: MdRoutingDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, angularDataService: AngularDataService, mdRoutingComponent: MdRoutingComponent){
        super("mdRoutingList", angularDataService, uiRouter, mdRoutingDomain,  tipSharedService);
        this.domain = mdRoutingDomain;
        this.angularDataService = angularDataService;
        this.mdRoutingComponent = mdRoutingComponent;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdRoutingListService = mdRoutingListService;
        this.vari = this.angularDataService.returnLanguage();

        this.routingListGridData = [];
        this.gridListContainer = 'opRoutingGridListContainer';
        this.routingListGenericName = 'opRoutingListGenericName';
       

        if ( !this.vari ) {
            this.initLanguage();
        }

        var self = this;

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            self.mdRoutingComponent.navigateToRouteTab();
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED', () => {
            self.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED_AND_GRID_UPDATED', () => {
            self.createMapSource();
            self.updateGridRow();
        });

        this.doubleClicked = false;

        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit(): void{
        this.gridListHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.routingListGenericName, this.gridListComponent.getGridInstance());
        this.gridListConfig = this.getListGridConfigs(this);
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.routingList) {
            this.domain.routingList = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DataSource({
            "store":    this.domain.routingList.slice(),
            "paginate": false
        });
        this.domain.gridDataResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0],  self.isBUOracleERPIntegrated);
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        const defaultContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            defaultContentReady(e);
            if (self.domain.routingList.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedRouting == null) {
                        self.domain.selectedRouting = self.domain.gridDataResults[0];
                    }
                    self.domain.selectedRoutingIndex = self.domain.gridDataResults.indexOf(self.domain.selectedRouting);
                    if (self.domain.selectedRoutingIndex >= 0) {
                        self.updateGridRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.gridDataResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.selectedRouting = e.selectedRowsData[0];
                self.domain.selectedRoutingIndex = self.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
                self.domain.isRouteReadOnly = self.domain.selectedRouting.planNumber > 0;
                self.getRouteCodeDataIfNotDoubleClicked();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.doubleClicked = true;
                    self.mdRoutingComponent.getRouteCodeData(self.domain.selectedRouting, true);
                } else {
                    self.domain.selectedRouting = e.data;
                    self.domain.selectedRoutingIndex = self.domain.gridDataResults.indexOf(e.data);
                    self.getRouteCodeDataIfNotDoubleClicked();
                }
            }
        };
        gridConfig.stateStoring = this.gridListHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridListHelper.getToolBarConfig(gridConfig.columns);
    
        return gridConfig;
    }

    getRouteCodeDataIfNotDoubleClicked() {
        setTimeout(() => {
            if (!this.doubleClicked) {
                this.mdRoutingComponent.getRouteCodeData(this.domain.selectedRouting, false);
            }
        }, 310); // since double click counts if user clicks twice within 300ms
    }

    clearGridSelection() {
        this.domain.selectedRoutingIndex = -1;
        this.domain.selectedRouting = null;
        let dataGrid = this.gridListComponent.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.selectedRoutingIndex = this.domain.gridDataResults.indexOf(this.domain.selectedRouting);
        if (this.domain.selectedRoutingIndex == -1) {
            if (this.domain.gridDataResults.length > 0) {
                this.domain.selectedRoutingIndex = 0;
                this.domain.selectedRouting = this.domain.gridDataResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    updateGridRow() {
        let dataGrid = this.gridListComponent.getGridInstance();
        dataGrid.selectRows(this.domain.selectedRouting, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.selectedRoutingIndex);
        });
    }

    getListGridColumns(lang : Map<string, string>, isBUOracleERPIntegrated) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang["ROUTE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang["ROUTING_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang["ROUTING_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang["MRP_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang["ROUTING_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang["ALTERNATE"]
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang['HOST_ORG']
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang["ROUTE_SEQ_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'origRouteCode',
                "caption":   lang["ORIGINAL_ROUTE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'supersedePrev',
                "caption":   lang["SUPERSEDE_PREVIOUS_REVISIONS"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang["NC_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang["NCSN"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang["NC_LETTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang["LINE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "format":    'MM/dd/yyyy hh:mm',
                "caption":   lang["DATE_REVISED"]
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'workCenter',
            //     "caption":   lang.WORK_CENTER
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'workCenterDesc',
            //     "caption":   lang.WORK_CENTER_DESCRIPTION
            // },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang["PLAN_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang["PLAN_REVISION"]
            }
        ];
        if (!isBUOracleERPIntegrated) {
            columns.push({
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang["ROUTING_RELEASED"]
            });
        }
        return columns;
    }
}


