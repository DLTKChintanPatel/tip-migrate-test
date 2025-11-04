import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TraceableBOMCommonController } from "../traceableBOM.controller";
import { TraceableBOMDomain } from "../traceableBOM.domain";
import { TraceableBOMService } from "../traceableBOM.service";
import { TraceableBOMUpperListService } from "./traceableBOMUpperList.service";
import * as lodash from 'lodash';
import { SnBomUpper } from "src/sm_client/app/common/dataservice/domain/snBomUpper.model";

@Component({
    selector: 'traceableBOM-upper-list',
    templateUrl: './traceableBOMUpperList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        
        FormsModule
    ],      
})
export class TraceableBOMUpperListComponent extends TraceableBOMCommonController implements OnInit, AfterViewInit, OnDestroy {

    traceableBOMUpperListService: TraceableBOMUpperListService;
    domain: TraceableBOMDomain;
    traceableBOMUpperListGridContainer: string;
    traceableBOMUpperListGenericName: string;
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<SnBomUpper>;
    traceableBOMUpperRowData: SnBomUpper;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(traceableBOMUpperListService: TraceableBOMUpperListService, domain: TraceableBOMDomain, tipSharedService: TipSharedService, traceableBOMService: TraceableBOMService, router: Router) {
        super("traceableBOM", traceableBOMService, domain, tipSharedService, router);

        this.traceableBOMUpperListService = traceableBOMUpperListService;
        this.domain = domain;
        this.traceableBOMUpperListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_BOM_UPPER_LIST_GRID_CONTAINER;
        this.traceableBOMUpperListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_BOM_UPPER_LIST_GRID_GENERIC_NAME;

        this.loadBomUpperMapSource();
        super.activate();
    }

    protected convertStateToRoute(stateName: string): string {
        // Convert UI-Router state format to Angular Router paths
        return stateName ? "/" + stateName.replace(/\./g, "/") : "";
    }

    ngOnInit(): void {
        super.onInit();
        this.setState(false, true, false);

        this.subscribeToEventQueueService(this.domain, 'TRACEABLE_BOM_RECORD_CHANGED', () => {
            this.changeSelectedRow();
            if(this.domain.newRecord) {
                this.dataGrid.getGridInstance().refresh();
            }
        })

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateGridRow();
        })
        
    }

    ngAfterViewInit(): void {

        this.gridHelper = new GridHelper(this.angularDataService, this.traceableBOMUpperListGridContainer, this.traceableBOMUpperListGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getTraceableBOMUpperListGridConfig();
        
    }

    ngOnDestroy(): void {

        super.onDestroy();
        
    }

    updateGridRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false );
        dataGrid.refresh();

    }

    getTraceableBOMUpperListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceableBOMUpperListGridContainer);
        gridConfig.columns = this.traceableBOMUpperListService.getTraceableBOMUpperListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowAdding":   false,
            "allowDeleting": false,
            "allowUpdating": false
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        gridConfig.height = 500;
   
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();

            if (this.domain.traceableBOMUpperListGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = this.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.traceableBOMUpperRowData = e.component.getSelectedRowsData()[0];
                    if (this.traceableBOMUpperRowData) {
                        this.domain.currentSelectedRecord = this.traceableBOMUpperRowData;
                        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    }
                } else {
                    e.component.selectRows([this.domain.currentSelectedRecord], false);
                }

                this.domain.mapSource.filter(filter ? filter : null);
                this.domain.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.traceableBOMUpperGridResults = this.domain.mapSource.store() ? (this.domain.mapSource.store() as any)._array : [];

                if (filter || sortOptions) {
                    this.domain.mapSource.load()
                        .then(function (items) {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.domain.traceableBOMUpperGridResults = items;
                            this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.findIndex(item => item.snBomUpperPk == this.domain.currentSelectedRecord.snBomUpperPk);
                        });
                } else {
                    this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.findIndex(item => item.snBomUpperPk == this.domain.currentSelectedRecord.snBomUpperPk);
                }
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring()
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            let prevIndex = this.domain.currentRecordIndex;
            let newIndex =  this.domain.traceableBOMUpperGridResults.findIndex(data => data.snBomUpperPk === e.data.snBomUpperPk);
            if (prevIndex != newIndex) {
                this.domain.currentSelectedLowerRecord = {};
            }
            if (!this.domain.recordEdited) {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.convertStateToRoute('app.traceablebom.traceablebomlowerrel')]);
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.findIndex(item => item.snBomUpperPk == e.data.snBomUpperPk);;
                    setTimeout(() => {
                        this.loadTraceableConfiguration();
                    }, 350);
                }
            } else {
                e.component.selectRows([this.domain.currentSelectedRecord], false);
                e.event.preventDefault();
                e.event.stopImmediatePropagation();
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false).then(() => {
            setTimeout(() => {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
            }, 0);
        });
        this.loadTraceableConfiguration();
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState)) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

}

