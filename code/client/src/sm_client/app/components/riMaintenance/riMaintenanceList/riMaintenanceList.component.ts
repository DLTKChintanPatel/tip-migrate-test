// LINT_TAG 951031106FA66DF2C6F2C6F66B4FD88EA4BAE2EF60EC27237DE2E2052E97E2E5
'use strict';
// TODO: Fix hlog import - import $log from "hlog";

import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { RiMaintenanceDomain } from '../riMaintenance.domain';
import { RiMaintenanceListService } from './riMaintenanceList.service';
import { ReceivingMaintenanceService } from '../riMaintenance.service';
import { RiMaintenanceCommonController } from '../riMaintenanceCommon.controller';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { ReceivingInspectionRecordDTO } from 'src/sm_client/app/common/dataservice/dto/receivingInspectionRecordDTO.model';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';

@Component({
    templateUrl: './riMaintenanceList.html',
    standalone: true,
    imports: [QueryBuilderComponent, DxCheckBoxModule, GridComponent],
    selector: 'ri-maintenance-list'
})
export class RiMaintenanceList extends RiMaintenanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    navigationService: NavigationService;
    riMaintenanceGridContainer: string;
    riMaintenanceGenericName: string;
    savedQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    riMaintenanceGridConfig: TipGridConfig<ReceivingInspectionRecordDTO>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    riMaintenanceListGridHelper: GridHelper;
    doubleClickDelay: boolean;
    suppressSelectionEvent = false;

    constructor(public domain: RiMaintenanceDomain, receivingMaintenanceService: ReceivingMaintenanceService, public riMaintenanceListService: RiMaintenanceListService, public tipSharedService: TipSharedService, private router: Router) {
		super('riMaintenanceList', receivingMaintenanceService, domain, tipSharedService);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.stateInfoService = tipSharedService.stateInfoService;
    }

    ngOnInit(): void {
        this.riMaintenanceGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_MAINTENANCE_LIST_GRID_CONTAINER;
        this.riMaintenanceGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_MAINTENANCE_LIST_GENERIC_NAME;
        this.savedQuery = null;

        this.addCol = {};
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
        this.addCol.showTrace = {
            "display": 'SHOW_TRACE',
            "val":     false
        };
        this.addCol.showTraceQueryTab = {
            "display": 'SHOW_TRACE',
            "val":     false
        };
        this.queryArg = {
            "queryType":    'RI',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     !listNullOrEmpty(this.domain.getCurrentGridResults()) ? false : true,
            "addCol":       this.addCol
        };

        this.subscribeToEventQueueService(this.domain, 'RI_MAINTENANCE_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'RI_MAINTENANCE_RECORD_DELETED', () => {
            this.domain.createMapSource();
        });

        this.domain.firstRILoad = true;
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.riMaintenanceListGridHelper = new GridHelper(this.angularDataService, this.riMaintenanceGridContainer, 
            this.riMaintenanceGenericName, this.dataGrid.getGridInstance());
        this.domain.riMaintenanceListGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );

        this.riMaintenanceGridConfig = this.getListGridConfig();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    refreshList() {
        if (this.savedQuery) {
            this.loadRIListGrid(this.savedQuery);
        }
    }

    handleQuery($event: QueryParamsType): void {
        let params: QueryBuilderQueryType = $event.params;
        if (params) {
            if (this.domain && this.domain.queryCheckBoxData) {
                params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
                params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
                params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
                params.waitingSourceInspection = this.domain.queryCheckBoxData.waitingSourceInspection;
                params.startedSourceInspection = this.domain.queryCheckBoxData.startedSourceInspection;
                params.completedSourceInspection = this.domain.queryCheckBoxData.completedSourceInspection;
                if ( this.domain.queryCheckBoxData.skippable ) {
                    params.skippable = "T";
                } else if ( this.domain.queryCheckBoxData.skippable === false) {
                    params.skippable = "F";
                }
            }
            //TFS-2180483 As RI Maintenance is admin screen we don't want to filter RI records based on log in id 
            params.allowViewRecordsInpectedByOthers = true;

            if (!params.showTrace && this.addCol.showTraceQueryTab.val == true) {
                params.showTrace = true;
            }
            
            this.savedQuery = lodash.cloneDeep(params);
            this.loadRIListGrid(params, $event.querySource);
        }
    }

    loadRIListGrid(params: QueryBuilderQueryType, qsource?: QuerySourceType) {

        if (qsource == 'QF') {
            this.qfQuery = lodash.cloneDeep(params);
        }
        // TODO: Fix hlog usage - $log.info(`queryRIList start: ${new Date().getTime() - this.domain.startMs}`);
        this.riMaintenanceListService.queryRIList(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info(`queryRIList received: ${new Date().getTime() - this.domain.startMs}`);
            // TODO: Fix hlog usage - $log.info("queryRIList result: ", data);
            if ( data.message && data.messageType != "INFO") {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.clear();
                this.clearGridSelection();
                this.domain.riMaintenanceListData = data.riRecords;
                this.domain.currentRiMaintenanceGridResults = lodash.cloneDeep(this.domain.riMaintenanceListData);
                this.domain.createMapSource();
                if ( this.domain.riMaintenanceListData && this.domain.riMaintenanceListData.length > 0 ) {
                    this.buildAdditionalGridColumns();
                }
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRI], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.getCurrentRecordIndex(), this.domain.getCurrentSelectedRecord());
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riMaintenanceGridContainer);
        gridConfig.columns = this.riMaintenanceListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            if (superOnContentReady) {
                superOnContentReady(e);
            }
            this.domain.riMaintenanceListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.domain.riMaintenanceListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRowAfterSortOrFilterChanged.bind(this)
            });
            e.component.endUpdate();
            this.domain.riMaintenanceListGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };
        gridConfig.stateStoring = this.riMaintenanceListGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.riMaintenanceListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshList.bind(this)));

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (this.doubleClickDelay) {
                    this.doubleClickDelay = false;
                    this.domain.currentSelectedRI = e.data;
                    this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(e.data);
                    this.domain.modifiedRiIdentRec = {riRecord: {}};
                    super.initializeRiRecord();
                    this.changeSelectedRow();
                    setTimeout(() => {
                        this.router.navigate([this.navigationService.getRouteForState('app.rimaintenance.rimaintenanceidentification')]));
                    }, 300);
                } else {
                    if (!this.doubleClickDelay) {
                        this.doubleClickDelay = true;
                        setTimeout(() => {
                            if (this.doubleClickDelay) {
                                this.doubleClickDelay = false;
                                this.domain.currentSelectedRI = e.data;
                                this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(e.data);
                                this.domain.modifiedRiIdentRec = {riRecord: {}};
                                super.initializeRiRecord();
                                this.changeSelectedRow();
                            }
                        }, 305);
                    }
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if(this.suppressSelectionEvent){
                this.suppressSelectionEvent = false;
                return ;
            }
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRI = e.selectedRowsData[0];
                this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(e.selectedRowsData[0]);
                super.initializeRiRecord(true).then(()=>{
                    this.suppressSelectionEvent = true;
                    this.changeSelectedRow();
                });          
            } 
        };

        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRIIndex = -1;
        this.domain.currentSelectedRI = null;
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    changeSelectedRowAfterSortOrFilterChanged() {
        super.initializeRiRecord();
        this.changeSelectedRow();
    }

    isSourceInspActive() {
        return this.domain.riSetup && this.domain.riSetup.activateSrcInsp == 'T';
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    clearQuery(): void {
        this.savedQuery = null;
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.dataGrid.getGridInstance();
        let columns = this.riMaintenanceListService.getListGridColumns(this.vari[0]);

        this.updateCustomColumnNames();

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.riMaintenanceListData, columns, [ 'RI_TRANSACT_SN' ]);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }

    updateCustomColumnNames(): void {
        this.domain.riMaintenanceListData[0].additionalFields.forEach(field => {
            if(field.name == 'CUSTOM1' && this.domain.riSetup && !isNullOrEmptyString(this.domain.riSetup.custom1Label)) {
                field.displayName = this.domain.riSetup.custom1Label;
            } else if(field.name == 'CUSTOM2' && this.domain.riSetup && !isNullOrEmptyString(this.domain.riSetup.custom2Label)) {
                field.displayName = this.domain.riSetup.custom2Label;
            } else if(field.name == 'CUSTOM3' && this.domain.riSetup && !isNullOrEmptyString(this.domain.riSetup.custom3Label)) {
                field.displayName = this.domain.riSetup.custom3Label;
            }
        })
    }
}
