// LINT_TAG CD7194E0B4A1C67BB1EA8A7BAB96EAB385DCBBAD16B1F3DA0465A8495B4CA07B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import BaseComponentController from "../../../baseComponent.controller";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {RiPartGroupListService} from "./riPartGroupList.service";
import {GRiPartGroupList} from "src/sm_client/app/common/dataservice/dto/GRiPartGroup.model";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {PartGroupToCommonRelationDomain} from "../riPartGroupToCommonRelation.domain";

@Component({
    selector: 'ri-part-group-list',
    templateUrl: './riPartGroupList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})
export class RiPartGroupList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {

    angularDataService: AngularDataService;
    riPartGroupListService: RiPartGroupListService;
    domain: PartGroupToCommonRelationDomain;
    gridcanedit: boolean;
    riPartGroupGridContainer:string;
    riPartGroupGridGenericName:string;
    riPartGroupGridHelper: GridHelper;
    riPartGroupListGridConfig: TipGridConfig<any>;
    riPartGroupGridDataSource: TipGridDataSource<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(riPartGroupListService: RiPartGroupListService, riPartGroupToCommonRelationDomain:PartGroupToCommonRelationDomain, tipSharedService: TipSharedService, private router: Router) {
        super('riPartGroupList', tipSharedService.tipHelpModalService.angularDataService, tipSharedService.navigationService, riPartGroupToCommonRelationDomain, tipSharedService);
        super.activate();
        this.angularDataService = tipSharedService.tipHelpModalService.angularDataService;
        this.riPartGroupListService = riPartGroupListService;
        this.domain = riPartGroupToCommonRelationDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        this.domain.isPartGroupRelationActive = true;
        this.domain.riPartGroupListGridData = this.domain.getPartGroupListForUI();
        this.vari = this.angularDataService.languageObject;
        this.riPartGroupGridContainer= GRID_CONTAINERS_GENERIC_NAMES.RI_PART_GROUP_GRID_CONTAINER;
        this.riPartGroupGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_PART_GROUP_GENERIC_NAME;
        this.gridcanedit = false;

        this.subscribeToEventQueueService(this.domain, "PART_GROUP_RECORD_CHANGED", (event) => {
            this.changeSelectedRow()
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.riPartGroupGridHelper = new GridHelper(this.angularDataService,this.riPartGroupGridContainer, this.riPartGroupGridGenericName, this.dataGrid.getGridInstance());
        this.riPartGroupGridDataSource = new TipGridDataSource(
            this.domain.getOriginalPartGroupData.bind(this.domain),
            this.domain.getPartGroupList.bind(this.domain),
            this.domain.getCurrentPartGroupData.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setPartGroupList.bind(this.domain),
            this.domain.setCurrentPartGroupData.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.riPartGroupListGridConfig = this.getGridConfig();
    }

    getGridConfig() {
        let gridConfig =  GridComponent.getGridDefaultConfig<GRiPartGroupList>(this.riPartGroupGridContainer)
        gridConfig['columns'] = this.riPartGroupListService.getPartGroupListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "pageSize": 10
        };
        gridConfig['height'] = 500;
        gridConfig['onInitialized'] = (e) =>{
            if (!this.isEmpty(this.domain.partGroupGridState)) {
                if (!this.isEmpty(this.domain.currentPartGroupData)) {
                    this.domain.partGroupGridState.selectedRowKeys = this.domain.currentPartGroupData;
                }
                e.component.state(this.domain.partGroupGridState);
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);

            this.riPartGroupGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });

            this.riPartGroupGridDataSource.applyFilterAndSortingChanges(e.component,{
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });

        };
        gridConfig['onSelectionChanged'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.domain.setCurrentPartGroupData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.changeState();
            }
        };
        gridConfig['onDisposing'] = (e) => {
            this.domain.partGroupGridState = e.component.state() ;
            // TODO: Fix hlog usage - $log.info('onDisposing', e);
        };
        return gridConfig;
    }

    changeState() {
        this.router.navigate([this.navigationService.getRouteForState('app.ripartgrouptocommonrelation.ripartgrouptocommoncrit')]));
    }

    updateHeaderInfo(data) {
        if (data) {
            this.domain.currentPartGroupRecordIndex = this.domain.partGroupListForUI.indexOf(data);
            $("#partGroup").val(data.partGroup);
            $("#partGroupDesc").val(data.partGroupDesc);
        }
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentPartGroupData as any[], false);
        this.updateHeaderInfo(this.domain.currentPartGroupData);
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }
}

