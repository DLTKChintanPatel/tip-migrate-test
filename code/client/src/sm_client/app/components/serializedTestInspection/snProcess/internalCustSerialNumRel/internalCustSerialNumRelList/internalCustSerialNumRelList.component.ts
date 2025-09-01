// LINT_TAG D4D5D92C59649C07D59230F41BB52CFE339F6A49E3CB9A1E5CFE40136E785797
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';

import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {InternalCustSerialNumRelDomain} from "../internalCustSerialNumRel.domain";
import {InternalCustSerialNumRelListService} from "./internalCustSerialNumRelList.service";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {InternalCustSerialNumRelQueryResponseObj} from "src/sm_client/app/common/dataservice/dto/internalCustSerialNumRelQueryResponseObj.model";
import {InternalCustSerialNumRelCommonController} from "../internalCustSerialNumRelCommonController";
@Component({
    selector: 'internal-cust-serial-num-rel-list',
    templateUrl: './internalCustSerialNumRelList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})
export  class InternalCustSerialNumRelList extends InternalCustSerialNumRelCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: InternalCustSerialNumRelDomain;
    internalCustSerialNumRelListService: InternalCustSerialNumRelListService;
    gridCanEdit: boolean;
    qyeryButton: boolean;
    repaintGrid: boolean;
    multipleSelection: boolean;
    internalCustSerialNumRelListGenericName: string;
    internalCustSerialNumRelListGridContainer: string;
    internalCustSerialNumRelListGridConfig: TipGridConfig<InternalCustSerialNumRelQueryResponseObj>;
    internalCustSerialNumRelGridDataSource: TipGridDataSource<InternalCustSerialNumRelQueryResponseObj>;
    internalCustSerialNumRelGridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(internalCustSerialNumRelListService: InternalCustSerialNumRelListService, internalcustserialnumreldomain: InternalCustSerialNumRelDomain, public tipSharedService: TipSharedService, private router: Router) {
        super('internalCustSerialNumRelList', internalcustserialnumreldomain, tipSharedService);

        this.domain = internalcustserialnumreldomain;
        this.internalCustSerialNumRelListService = internalCustSerialNumRelListService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.multipleSelection = false;
        this.internalCustSerialNumRelListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INTERNAL_CUST_SN_REL_LIST_GRID_CONTAINER;
        this.internalCustSerialNumRelListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INTERNAL_CUST_SN_REL_LIST_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", (event) => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.internalCustSerialNumRelGridHelper = new GridHelper(this.angularDataService, this.internalCustSerialNumRelListGridContainer, this.internalCustSerialNumRelListGenericName, this.dataGrid.getGridInstance());
        this.internalCustSerialNumRelGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentSelectedIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentSelectedIndex.bind(this.domain)
        );
        this.internalCustSerialNumRelListGridConfig = this.listGetGridConfig();
    }

    listGetGridConfig ( this ) {
        let gridConfig = GridComponent.getGridDefaultConfig<InternalCustSerialNumRelQueryResponseObj>(this.internalCustSerialNumRelListGridContainer);
        gridConfig.columns = this.internalCustSerialNumRelListService.getListGridColumns( this.vari[0], this.domain.snPwadmin.allowSecControlData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 7
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            this.internalCustSerialNumRelGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.internalCustSerialNumRelGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentInternalCustSerialNumRelRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentGridResults[this.domain.currentInternalCustSerialNumRelRecordIndex]);
                    this.domain.selectedListRow = lodash.cloneDeep(this.domain.originalRecord);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = this.internalCustSerialNumRelGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.internalCustSerialNumRelGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows( [this.domain.selectedListRow], false ).then(()=>{
            const index = this.domain.getCurrentSelectedIndex();
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, index, this.domain.selectedListRow);
        });
    }

    clearGridSelection() {
        this.domain.currentInternalCustSerialNumRelRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    navigateToDetailPage() {
        this.router.navigate([this.navigationService.getRouteForState('app.internalcustserialnumrel.internalcustserialnumrelformview')]));
    }

}

