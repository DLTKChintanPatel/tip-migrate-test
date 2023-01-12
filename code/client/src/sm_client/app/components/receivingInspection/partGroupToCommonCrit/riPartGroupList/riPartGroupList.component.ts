// LINT_TAG CD7194E0B4A1C67BB1EA8A7BAB96EAB385DCBBAD16B1F3DA0465A8495B4CA07B
'use strict';
import $log from 'hlog';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import BaseComponentController from "../../../baseComponent.controller";
import {
    CodeMaintenanceGridInfo,
    DomainEventTypes
} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import DataService from "../../../../common/dataservice/dataService";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import RiPartGroupListService from "./riPartGroupList.service";
import {GRiPartGroupList} from "../../../../common/dataservice/dto/GRiPartGroup.model";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import {TipGridDataSource} from "../../../tipBasicComponents/grid/gridDataSource.util";
import {PartGroupToCommonRelationDomain} from "../riPartGroupToCommonRelation.domain";
import lodash from "lodash";


@Component({
    selector: 'ri-part-group-list',
    templateUrl: './riPartGroupList.html'
})
export class RiPartGroupList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {

    dataService: DataService;
    riPartGroupListService: RiPartGroupListService;
    vari: any[];
    domain: PartGroupToCommonRelationDomain;
    gridcanedit: boolean;
    riPartGroupGridContainer:string;
    riPartGroupGridGenericName:string;
    riPartGroupGridHelper: GridHelper;
    riPartGroupListGridConfig: TipGridConfig<any>;
    riPartGroupGridDataSource: TipGridDataSource<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(riPartGroupListService: RiPartGroupListService, dataService: DataService,  riPartGroupToCommonRelationDomain:PartGroupToCommonRelationDomain, uiRouter:UIRouter, tipSharedService: TipSharedService,  @Inject('$rootScope') rootScope: any) {
        super('riPartGroupList', dataService, uiRouter, riPartGroupToCommonRelationDomain, tipSharedService);
        super.activate();

        this.dataService = dataService;
        this.riPartGroupListService = riPartGroupListService;
        this.domain = riPartGroupToCommonRelationDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isPartGroupRelationActive = true;
        this.domain.riPartGroupListGridData = this.domain.getPartGroupListForUI();
        this.vari = this.dataService.languageObject;
        this.riPartGroupGridContainer= GRID_CONTAINERS_GENERIC_NAMES.RI_PART_GROUP_GRID_CONTAINER;
        this.riPartGroupGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_PART_GROUP_GENERIC_NAME;
        this.gridcanedit = false;
        var self = this;

        this.subscribeToEventQueueService(this.domain, "PART_GROUP_RECORD_CHANGED", (event) => {
            self.changeSelectedRow()
        });
        this.vari = this.dataService.languageObject;
    }

    ngAfterViewInit() {
        this.riPartGroupGridHelper = new GridHelper(this.dataService,this.riPartGroupGridContainer, this.riPartGroupGridGenericName, this.dataGrid.getGridInstance());
        this.riPartGroupGridDataSource = new TipGridDataSource(
            this.domain.getOriginalPartGroupData.bind(this.domain),
            this.domain.getPartGroupList.bind(this.domain),
            this.domain.getCurrentPartGroupData.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setPartGroupList.bind(this.domain),
            this.domain.setCurrentPartGroupData.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );

        this.loadData();

    }
    loadData():void{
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
            $log.info('onSelectionChanged', e);
            this.domain.setCurrentPartGroupData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.changeState();
            }
        };
        gridConfig['onDisposing'] = (e) => {
            this.domain.partGroupGridState = e.component.state() ;
            $log.info('onDisposing', e);
        };
        return gridConfig;
    }

    changeState() {
        this.uiRouter.stateService.go('app.ripartgrouptocommonrelation.ripartgrouptocommoncrit');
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



    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }
}

