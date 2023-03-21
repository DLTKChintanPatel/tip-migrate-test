// LINT_TAG 360656CA0BF1311A9FA6D35994489FF5E0F6D43E83D0E4783EBF30E36FA5D8DB
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../amCommodityToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import DevExpress from 'devextreme';
import { data } from 'jquery';
import { isEmpty } from 'lodash';
import dataService from 'src/sm_client/app/common/dataservice/dataService';
import { AmCommodityToCommoncritCommonController } from '../amCommdityToCommonCritCommon.controller';
import DataSource from 'devextreme/data/data_source';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { AmCommodityToCommonRealtionDomain } from '../amCommodityToCommonRelation.domain';
import { AmCommodityCodeListService } from './amCommodityCodeList.service';

@Component({
    selector: 'am-commodity-code-list',
    templateUrl: './amCommodityCodeList.html'
})
export class AmCommodityCodeList extends AmCommodityToCommoncritCommonController implements OnInit, OnDestroy, AfterViewInit  {
    amCommodityCodeListGenericName: string;
    amCommodityCodeListGridConfig: TipGridConfig<any>;
    amCommodityCodeListGridContainer: string;
    amCommodityListGridData: GCommCode[];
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
        tipSharedService: TipSharedService
    ) {
        super('amCommodityCodeList', domain, tipSharedService);

        this.amCommodityCodeListGenericName = 'amCommodityCodeListGenericName';
        this.amCommodityCodeListGridContainer = 'amCommodityCodeListGridContainer';
        this.amCommodityCodeListService = amCommodityCodeListService;
        this.domain = domain;
        this.userData = this.dataService.getUser().getUserData();

        this.mapSource = new DataSource({
            "store":    this.amCommodityListGridData,
            "paginate": false
        });
        this.gridcanedit = false;
        this.firstLoad = true;
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'COMMODITY_CHANGED', ()=>{
            this.changeSelectedRow();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(
            this.tipSharedService.dataService,
            this.amCommodityCodeListGridContainer,
            this.amCommodityCodeListGenericName,
            this.dataGrid.getGridInstance()
        );
        this.amCommodityCodeListGridConfig = this.getGridConfig();
        this.amCommodityListGridData = this.domain.getCommodityListForUI();
    }

    getGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.amCommodityCodeListGridContainer);
        gridConfig['columns'] = this.amCommodityCodeListService.getCommodityListGridColumns(this.vari[0]);
        gridConfig['height'] = 500;
        gridConfig['bindingOptions'] =  { "dataSource": 'vm.results', };
        gridConfig.scrolling = {
            "mode"              : 'standard',
            "showScrollbar"     : 'always',
            "useNative"         : false,
            "scrollByContent"   : true,
            "scrollByThumb"     : true
        };
        gridConfig['onInitialized'] = (e) =>{
            if (!this.isEmpty(this.domain.commodityGridState)) {
                if (!this.isEmpty(this.domain.currentCommodityCodeData)) {
                    this.domain.commodityGridState.selectedRowKeys = this.domain.currentCommodityCodeData;
                }
                e.component.state(this.domain.commodityGridState);
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = this.domain.dataGrid.getGridInstance();
            if( this.firstLoad ) {
                this.firstLoad = false;
                let filter =  dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                
                if (filter) { this.domain.currentCommodityCodeData = {}; }
                
                if (!this.isEmpty(this.domain.currentCommodityCodeData)) {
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
                    this.mapSource.load()
                        .then(function (items) {
                            $log.info('My filtered datasource', items);

                            this.domain.commodityList = items;
                            this.domain.setCommodityListForUI(items);
                        });
                }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.setCurrentCommodityCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
            GridHelper.scrollToSelectedListRowStandard(this.domain.dataGrid.getGridInstance(), this.domain.currentCommodityCodeData);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.changeState();
            }
        };
        gridConfig['onDisposing'] = (e) => {
            this.domain.commodityGridState = e.component.state() ;
            $log.info('onDisposing', e);
        };
        return gridConfig;
    }

    changeState() {
        // this.$state.go('app.amcommoditytocommonrelation.amcommoditytocommoncrit');
        this.uiRouter.stateService.go('app.amcommoditytocommonrelation.amcommoditytocommoncrit');
    }

    updateHeaderInfo(data: GCommCode) {
        if(data) {
            this.domain.currentCommodityRecordIndex = this.domain.commodityListForUI.indexOf(data);
            $("#commodityCode").val(data.commRefNum);
            $("#commCodeDesc").val(data.commDesc);
        }
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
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

    isEmpty(obj: any) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }
}
