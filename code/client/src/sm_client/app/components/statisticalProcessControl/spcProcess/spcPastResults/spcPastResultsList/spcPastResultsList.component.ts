'use strict';
import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, ChangeDetectorRef, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { SpcPastResultsDomain } from '../spcPastResults.domain';
import { SpcPastResultsListService } from './spcPastResultsList.service';
import { SpcSubgroupDTO } from 'src/sm_client/app/common/dataservice/dto/spcSubgroupDTO.model';
import { NavigationService } from '../../../../../services/navigation.service';

@Component({
    selector: 'spc-past-results-list',
    templateUrl: './spcPastResultsList.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
})
export class SpcPastResultsListComponent extends BaseComponentController implements OnInit, OnDestroy {
    spcPastResultsListService: SpcPastResultsListService;
    spcPastResultsGridContainer: string;
    spcPastResultsGridGenericName: string;
    domain: SpcPastResultsDomain;
    spcPastResultsGridComponent = viewChild.required<GridComponent>('spcPastResultsGridComponent');
    spcPastResultsGridHelper : GridHelper;

    // Signal properties for grid
    spcPastResultsGridConfig = signal<TipGridConfig<any> | null>(null);
    spcPastResultsRowData = signal<any>(null);
    gridData = signal<any[]>([]);

    constructor(spcPastResultsListService : SpcPastResultsListService, spcPastResultsDomain: SpcPastResultsDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, router: Router, private cdr: ChangeDetectorRef){
        super("spcPastResultsList", angularDataService, navigationService, spcPastResultsDomain,  tipSharedService, router);

        this.spcPastResultsListService = spcPastResultsListService;
        this.domain = spcPastResultsDomain;
        let self = this;
        this.spcPastResultsGridContainer = 'spcPastResultsGridContainer';
        this.spcPastResultsGridGenericName = 'spcPastResultsGridGenericName';
        this.domain.createMapSource();

        this.subscribeToEventQueueService(this.domain, 'SPC_PAST_RESULTS_RECORD_CHANGED', () => {
            self.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();

        // Initialize gridData signal from domain
        if (this.domain.gridData) {
            this.gridData.set(this.domain.gridData);
        }
        this.cdr.markForCheck();
    }

    ngAfterViewInit(): void{
        this.spcPastResultsGridHelper = new GridHelper(this.angularDataService, this.spcPastResultsGridContainer, this.spcPastResultsGridGenericName, this.spcPastResultsGridComponent().getGridInstance());
        this.loadData();
    }

    loadData() {
        this.spcPastResultsGridConfig.set(this.getGridConfig());
        // Sync domain grid data to signal
        if (this.domain.gridData) {
            this.gridData.set(this.domain.gridData);
        }
        this.cdr.markForCheck();
    }

    // Helper method to update grid data signal
    updateGridData(data: any[]): void {
        this.gridData.set(data);
        this.cdr.markForCheck();
    }

    getGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.spcPastResultsGridContainer);
        gridConfig.columns = self.spcPastResultsListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
       
        gridConfig.keyExpr = [ 'sessionSn', 'businessUnit' ];
        gridConfig.focusedRowEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            let dataGrid = this.spcPastResultsGridComponent().getGridInstance();

            if (this.domain.gridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions: any = dataGrid.getDataSource().sort();
                //Override coloring based on refined sortOptions
                //as sortOptions are getting additional garbage item even when no sorting is applied
                sortOptions = sortOptions.filter(option => typeof (option.selector) === 'string');
                sortOptions = sortOptions.length > 0 ? sortOptions : "";

                var filteredIcons = $(e.element).find('.dx-header-row .dx-header-filter:not(.dx-header-filter-empty)');
                $.each(filteredIcons, function(ind, item) {
                    //$(item).closest('td').addClass('.filterApplied');
                    $(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
                    $(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
                });
                var notFilteredIcons = $(e.element).find('.dx-header-row .dx-header-filter.dx-header-filter-empty');
                $.each(notFilteredIcons, function(ind, item) {
                    //$(item).closest('td').removeClass('.filterApplied');
                    if ((filteredIcons && filteredIcons.length > 0) || sortOptions || filter) {
                        $(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
                        $(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
                    } else {
                        $(item).closest('td').css('background-color', '#FFFFFF');   //tipweb-normal-clr
                        $(item).closest('td').css('color', '#3178B9');
                    }
                });

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                   // e.component.option();
                    const rowData = e.component.getSelectedRowsData()[0];
                    self.spcPastResultsRowData.set(rowData);
                    if (rowData) {
                        this.domain.currentSelectedRecord = rowData;
                        this.domain.sessionAvailable = true;
                        self.cdr.markForCheck();
                    }
                    let selectedRowData = e.component.getSelectedRowsData()[0];
                    if (selectedRowData) {
                        let key = {
                            'sessionSn':    selectedRowData.sessionSn,
                            'businessUnit': selectedRowData.businessUnit
                        };
                        dataGrid.option('focusedRowIndex', dataGrid.getRowIndexByKey(key));
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.gridDataResults = self.domain.mapSource.store()._array;
                self.domain.dispatchEvent('SPC_PAST_RESULTS_RECORD_CHANGED');

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            self.domain.gridDataResults = items;
                            self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(self.domain.currentSelectedRecord);
                            self.domain.dispatchEvent('SPC_PAST_RESULTS_RECORD_CHANGED');
                        });
                }
            }
            e.component.endUpdate();
        };

        gridConfig.stateStoring = this.spcPastResultsGridHelper.initGridStateStoring();
        gridConfig.toolbar =  this.spcPastResultsGridHelper.getToolBarConfig(gridConfig.columns);
    
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigate(['/app/statisticalprocesscontrol/spcpastresults/spcpastresultsdetails'], {});
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.data);
                    this.domain.sessionAvailable = true;
                    this.domain.dispatchEvent('SPC_PAST_RESULTS_RECORD_CHANGED');
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.spcPastResultsGridComponent().getGridInstance();
        let key = {
            'sessionSn':    this.domain.currentSelectedRecord.sessionSn,
            'businessUnit': this.domain.currentSelectedRecord.businessUnit
        };
        dataGrid.selectRows([key], false);
        dataGrid.option('focusedRowIndex', dataGrid.getRowIndexByKey(key));
        this.cdr.markForCheck();
    }

    navigateToLinkedDocument(spcSubgroupDTO: SpcSubgroupDTO) {
        switch(spcSubgroupDTO.modLinkFrom) {
            case "IP":
                this.navigate(['/app/ipinspect/ipinspectident'], {
                        "ipsn": spcSubgroupDTO.modLinkSn,
                        "stateToReturn": "/app/statisticalprocesscontrol/spcpastresults/spcpastresultsquery",
                        "sessionSn": spcSubgroupDTO.sessionSn,
                    }
                 );
                break;
            case "RI":
                this.navigate(['/app/receivinginspection/receivinginspectionidentification'], {
                        "risn": spcSubgroupDTO.modLinkSn,
                        "stateToReturn": "/app/statisticalprocesscontrol/spcpastresults/spcpastresultsquery",
                        "sessionSn": spcSubgroupDTO.sessionSn,
                    }
                 );
                break;
            default:
                console.warn(`no action for modLinkFrom = ${spcSubgroupDTO.modLinkFrom}`)
                return;
        }
    }
}

