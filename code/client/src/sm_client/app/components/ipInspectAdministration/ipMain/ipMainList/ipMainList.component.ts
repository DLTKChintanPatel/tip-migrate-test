import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { IpInspectRecordType, IpMainDomain } from "../ipMain.domain";
import { IpMainService } from "../ipMain.service";
import { IpMainCommonController } from "../ipMainCommon.controller";
import { IpMainListService } from "./ipMainList.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import * as lodash from 'lodash';
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';

@Component({
    selector: 'ip-main-list',
    templateUrl: './ipMainList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        QueryBuilderComponent,
        DxCheckBoxModule,
        GridComponent
    ],
})
export class IpMainListComponent extends IpMainCommonController implements OnInit, AfterViewInit, OnDestroy {
    gridContainer: string;
    ipListGenericName: string;
    ipMaintenanceListGridConfig: TipGridConfig<IpInspectRecordType>;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    gridHelper: GridHelper;
    firstLoad: boolean;

    @ViewChild(GridComponent) gridComponent: GridComponent;
    
    constructor(private ipMainListService: IpMainListService,public domain: IpMainDomain, tipSharedService: TipSharedService
        , ipMainService: IpMainService, router: Router) {

        super('ipMainList', ipMainService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain, 'IP_RECORD_CHANGED', () =>  {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP', ( ) => {
            // TODO: Fix hlog usage - $log.info("Broadcast for prep_querybuilder");
            this.domain.dispatchEvent("PREP_QUERYBUILDER", this.queryArg);
        });
    }

    ngAfterViewInit(): void {

        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.ipListGenericName,
            this.gridComponent.getGridInstance());
        this.ipMaintenanceListGridConfig = this.getListGridConfig();
        
    }

    ngOnDestroy(): void {
       super.onDestroy();
    }

    onConstructor(): void {
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_MAIN_LIST_GRID_CONTAINER;
        this.ipListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_MAIN_LIST_GRID_GENERIC_NAME;
        this.firstLoad = true;

        this.addCol = {};
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
        this.queryArg = {
            "queryType":    'IP',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     (this.domain.ipMaintenanceListGridData.length > 0) ? false : true,
            "addCol":       this.addCol
        };
        this.domain.createMapSource();
        this.activate();
  
    }

    activate(): void {
        super.activate();
    }

    queryIp($event: QueryParamsType): void {
        this.loadIpListGrid($event.params, $event.querySource);
    }

    clearIpQuery(): void {
        this.domain.qfQuery = {};
    }

    loadIpListGrid(params: QueryBuilderQueryType, qsource: QuerySourceType): void {
        if (!params) {
            return;
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        // // 871 is the inspection status field
        if (params.conditions && params.conditions.includes(':871,')) {
            this.domain.queryCheckBoxData.waitingInspection = false;
            this.domain.queryCheckBoxData.startedInspection = false;
            this.domain.queryCheckBoxData.completedInspection = false;
        } else {
            params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
            params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
            params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
        }
        this.domain.clear();
        if (params.rStatus) {
            this.domain.inactiveList = params.rStatus === 'I' ? true : false;
        }
        this.ipMainListService.queryIpList(params).subscribe(data => {
            if (data.message && data.messageType != "INFO") {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.ipMaintenanceListGridData = data.records;
                this.domain.createMapSource();
                if (this.domain.ipMaintenanceListGridData.length > 0) {
                    this.domain.ipSelectRow = lodash.cloneDeep(this.domain.ipMaintenanceListGridData[0]);
                    this.domain.currentIpRecordIndex = 0;
                    this.changeSelectedRow();
                }
                this.buildAdditionalGridColumns();
            }
        });
    }

    getListGridConfig(): TipGridConfig<IpInspectRecordType> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.ipMainListService.getIpMaintenanceListColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
      
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
      
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);

            if (this.domain.ipMaintenanceListGridData.length > 0) {
                let dataGrid = e.component;
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                if (this.domain.ipSelectRow && this.firstLoad) {
                    dataGrid.selectRowsByIndexes([dataGrid.getRowIndexByKey(this.domain.ipSelectRow)]);
                    this.changeSelectedRow();
                }
                this.firstLoad = false;

                this.domain.ipMapSource.filter(filter ? filter : null);
                this.domain.ipMapSource.sort(sortOptions ? sortOptions : null);
                this.domain.currentIpGridResults = (this.domain.ipMapSource.store() as any)._array.slice();

                if (filter || sortOptions) {
                    this.domain.ipMapSource.load()
                        .then((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.domain.currentIpGridResults = items;
                            this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.findIndex(x => x.ipsn == this.domain.ipSelectRow.ipsn && x.businessUnit == this.domain.ipSelectRow.businessUnit);
                        });
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.ipSelectRow = e.key;
                    this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.indexOf(e.key);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow(): void {
        let dataGrid = this.gridComponent.getGridInstance();
        if (this.domain.ipSelectRow) {
            dataGrid.selectRows([this.domain.ipSelectRow], false);
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentIpRecordIndex, this.domain.ipSelectRow); // Updated
            
        }
        if (!(this.domain.inspectDetails.ipRec.ipsn && this.domain.inspectDetails.ipRec.ipsn == this.domain.ipSelectRow.ipsn)) {
            this.getInspectionData();
        }
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.gridComponent.getGridInstance();
        let columns = this.ipMainListService.getIpMaintenanceListColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.ipMaintenanceListGridData, columns, [ 'IP_TRANSACT_SN' ]);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }
}

export { IpMainListComponent as IpMainList };
