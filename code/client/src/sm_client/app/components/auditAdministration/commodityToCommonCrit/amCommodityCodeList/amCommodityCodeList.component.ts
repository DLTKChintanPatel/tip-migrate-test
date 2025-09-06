'use strict';

import * as lodash from 'lodash';
import DataSource from 'devextreme/data/data_source';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AmCommodityToCommoncritCommonController } from '../amCommdityToCommonCritCommon.controller';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AmCommodityToCommonRealtionDomain } from '../amCommodityToCommonRelation.domain';
import { AmCommodityCodeListService } from './amCommodityCodeList.service';

@Component({
    selector: 'am-commodity-code-list',
    templateUrl: './amCommodityCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class AmCommodityCodeList extends AmCommodityToCommoncritCommonController implements OnInit, OnDestroy, AfterViewInit  {
    amCommodityCodeListGenericName: string;
    amCommodityCodeListGridConfig: TipGridConfig<any>;
    amCommodityCodeListGridContainer: string;
    amCommodityListGridData: GCommCode[] = [];
    amCommodityCodeListService: AmCommodityCodeListService;
    domain: AmCommodityToCommonRealtionDomain;
    firstLoad: boolean;
    gridcanedit: boolean;
    gridHelper: GridHelper;
    mapSource: DataSource;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(
        amCommodityCodeListService: AmCommodityCodeListService,
        domain: AmCommodityToCommonRealtionDomain,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super('amCommodityCodeList', domain, tipSharedService, router);

        this.amCommodityCodeListService = amCommodityCodeListService;
        this.domain = domain;
    }
    ngOnInit(): void {
        super.onInit();

        this.initializeVariables();
        this.subscribeToEventQueueService(this.domain, 'COMMODITY_CHANGED', ()=>{
            this.changeSelectedRow();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(
            this.tipSharedService.angularDataService,
            this.amCommodityCodeListGridContainer,
            this.amCommodityCodeListGenericName,
            this.dataGrid.getGridInstance()
        );
        this.amCommodityCodeListGridConfig = this.getGridConfig();
        this.amCommodityListGridData = this.domain.getCommodityListForUI();
        this.refreshMapSource();
    }

    initializeVariables(){
        this.amCommodityCodeListGenericName = 'amCommodityCodeListGenericName';
        this.amCommodityCodeListGridContainer = 'amCommodityCodeListGridContainer';
        this.firstLoad = true;
        this.gridcanedit = false;
    }

    refreshMapSource() {
        this.mapSource = new DataSource({
            "store"     : this.amCommodityListGridData? this.amCommodityListGridData.slice() : [],
            "paginate"  : false
        });
    }

    getGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.amCommodityCodeListGridContainer);

        gridConfig.columns = this.amCommodityCodeListService.getCommodityListGridColumns(this.vari[0]);
        gridConfig.height = 500;
        gridConfig.scrolling = {
            "mode"              : 'standard',
            "showScrollbar"     : 'always',
            "useNative"         : false,
            "scrollByContent"   : true,
            "scrollByThumb"     : true
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            let dataGrid = this.dataGrid.getGridInstance();
            if( this.firstLoad ) {
                this.firstLoad = false;
                let filter =  dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                
                if (filter) {
                    this.domain.currentCommodityCodeData = {};
                }
                if (!lodash.isEmpty(this.domain.currentCommodityCodeData)) {
                    this.changeSelectedRow();
                } else {
                    e.component.selectRowsByIndexes([0]);
                    this.domain.currentCommodityCodeData = e.component.getSelectedRowsData()[0];
                    this.updateHeaderInfo(e.component.getSelectedRowsData()[0]);
                }
                
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
                this.domain.commodityList = (this.mapSource.store() as any)._array;
                this.domain.setCommodityListForUI((this.mapSource.store() as any)._array);
                
                if (filter || sortOptions) {
                    this.mapSource.load().then((items)=>{
                        // TODO: Fix hlog usage - $log.info('filtered datasource', items);
                        this.domain.commodityList = items;
                        this.domain.setCommodityListForUI(items);
                    });
                }
            }
        };

        gridConfig.onInitialized = (e) =>{
            if (!lodash.isEmpty(this.domain.commodityGridState)) {
                if (!lodash.isEmpty(this.domain.currentCommodityCodeData)) {
                    this.domain.commodityGridState.selectedRowKeys = this.domain.currentCommodityCodeData;
                }
                e.component.state(this.domain.commodityGridState);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.domain.setCurrentCommodityCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
            GridHelper.scrollToSelectedListRowStandard(this.dataGrid.getGridInstance(), this.domain.currentCommodityCodeData);
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.navToCommonCrit();
            }
        };
        gridConfig.onDisposing = (e) => {
            this.domain.commodityGridState = e.component.state() ;
            // TODO: Fix hlog usage - $log.info('onDisposing', e);
        };
        return gridConfig;
    }

    updateHeaderInfo(data: GCommCode) {
        if(data) {
            this.domain.currentCommodityRecordIndex = this.domain.commodityListForUI.indexOf(data);
            // $("#commodityCode").val(data.commRefNum);
            // $("#commCodeDesc").val(data.commDesc);
            this.domain.currentCommodityCodeData.commDesc = data.commDesc;
            this.domain.currentCommodityCodeData.commRefNum = data.commRefNum;
        }
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentCommodityCodeData], false);
    }

    scrollToSelectedListRow(dataGrid: any, rowIndex: number) {
        if(rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }
}
