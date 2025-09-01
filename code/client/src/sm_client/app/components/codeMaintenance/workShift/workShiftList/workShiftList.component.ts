// LINT_TAG 2844025D343F88751054342CA5AB4DCB37D43CCDDE6205D91F1E64F55D901B79
'use strict';
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {WorkShiftCommonController} from "../workShiftCommon.controller";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {WorkShiftDomain} from "../workShift.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {WorkShiftListService} from "./workShiftList.service";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";

@Component({
    selector: 'work-shift-list',
    templateUrl: './workShiftList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})

export class WorkShiftList extends WorkShiftCommonController implements OnInit, OnDestroy, AfterViewInit {
    workShiftListService: WorkShiftListService;
    angularDataService: AngularDataService;
	domain: WorkShiftDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    workShiftGridContainer: string;
    workShiftGenericName: string;
    workShiftGridConfig: TipGridConfig<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    workShiftGridHelper: GridHelper;
    workShiftGridDataSource: TipGridDataSource<any>;

    constructor(workShiftListService : WorkShiftListService, angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, workShiftDomain: WorkShiftDomain, messageDialogBoxService: MessageDialogBoxService, private router: Router) {
        super("workShiftList", angularDataService, navigationService, workShiftDomain, messageDialogBoxService, tipSharedService);
        this.workShiftListService = workShiftListService;
        this.domain = workShiftDomain;

        this.workShiftGridContainer = GRID_CONTAINERS_GENERIC_NAMES.WORK_SHIFT_LIST_GRID_CONTAINER;
        this.workShiftGenericName = GRID_CONTAINERS_GENERIC_NAMES.WORK_SHIFT_LIST_GENERIC_NAME;
    }

    ngOnInit() {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'WORK_SHIFT_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_WORK_SHIFT_RECORD', () => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.workShiftGridHelper = new GridHelper(this.angularDataService, this.workShiftGridContainer, this.workShiftGenericName, this.dataGrid.getGridInstance());
        this.workShiftGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    loadData() {  
        if (!this.domain.originalGridData) {
            this.domain.gridDataResults = this.domain.originalGridData;
        } else {
            this.domain.gridDataResults = [];
        }
        if (!this.workShiftGridConfig) {
            this.workShiftGridConfig = this.getListGridConfig(this);
        }
    }

    changeSelectedRow() {
        let dataGrid =  this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.workShiftGridContainer);
        gridConfig.columns = self.workShiftListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);

            this.workShiftGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.workShiftGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.workShiftGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };
        gridConfig.stateStoring =  this.workShiftGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.workShiftGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.workshift.workshiftformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}
