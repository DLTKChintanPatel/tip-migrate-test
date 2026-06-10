import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { SerialNumAssignmentsListService } from "./serialNumAssignmentsList.service";
import { SerialNumAssignmentsDomain } from "../serialNumAssignments.domain";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { SerialNumberAssignmentsQueryResultObj } from 'src/sm_client/app/common/dataservice/dto/serialNumberAssignmentsQueryResultObj.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { SerialNumAssignmentsCommonController } from '../serialNumAssignmentsCommon.controller';
import { SerialNumAssignmentsService } from '../serialNumAssignments.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";

@Component({
    selector: 'serial-num-assignments-list',
    templateUrl: './serialNumAssignmentsList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipAttributeDirectivesModule
    ]
})
export class SerialNumAssignmentsList extends SerialNumAssignmentsCommonController implements OnInit, OnDestroy, AfterViewInit {
    serialNumAssignmentsListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    serialNumAssignmentsListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    serialNumAssignmentsListGridConfig: TipGridConfig<SerialNumberAssignmentsQueryResultObj>;
    gridDataSource: TipGridDataSource<SerialNumberAssignmentsQueryResultObj>;
    gridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(serialNumAssignmentsService: SerialNumAssignmentsService, private serialNumAssignmentsListService: SerialNumAssignmentsListService, serialNumAssignmentsDomain: SerialNumAssignmentsDomain, tipSharedService: TipSharedService, router: Router) {
            super("serialNumAssignmentsList", serialNumAssignmentsService, serialNumAssignmentsDomain, tipSharedService, router);
        
        this.userData = this.angularDataService.getUser().getUserData();

        this.serialNumAssignmentsListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SN_SERIAL_ASSIGNS_LIST_GRID_CONTAINER;
        this.serialNumAssignmentsListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SN_SERIAL_ASSIGNS_LIST_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'DELETE_RECORD', () => {
            this.loadListData();
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        
        this.gridHelper = new GridHelper(this.angularDataService, this.serialNumAssignmentsListGridContainer, this.serialNumAssignmentsListGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
       );

        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.serialNumAssignmentsListGridConfig = this.listGetGridConfig();
            });
        } else {
            this.serialNumAssignmentsListGridConfig = this.listGetGridConfig();
        }
        
        this.loadListData();
    }

    loadListData(): void {
        if (!this.domain.serialNumAssignmentsGridData) {
            this.domain.serialNumAssignmentsGridData = [];
        }
    }

    listGetGridConfig(): TipGridConfig<SerialNumberAssignmentsQueryResultObj> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.serialNumAssignmentsListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.serialNumAssignmentsListService.getListGridColumns(this.lang(), this.domain.snPwadmin.allowSecControlData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);

            if (this.domain.serialNumAssignmentsGridData.length > 0) {
                this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                })
                this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                });
            }
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };
        
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentSerialNumAssignmentsRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex];
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow(): void {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.selectedListRow], false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentSerialNumAssignmentsRecordIndex);
        });
    }

    setRecordAfterSortOrFilterChanged(): void {
        this.domain.currentSerialNumAssignmentsRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentSerialNumAssignmentsRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentSerialNumAssignmentsRecordIndex = 0;
                this.domain.setSelectedListRow(this.domain.currentGridResults[0]);
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    clearGridSelection() {
        this.domain.currentSerialNumAssignmentsRecordIndex = -1;
        this.domain.selectedListRow = {};
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    navigateToDetailPage() {
        this.navigate(['/app/serialnumassignments/serialnumassignmentsformview'], {});
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (this.domain.dataChanged && !transitionInfo.goingToState.includes("serialnumassignments")) {
                    doLogout = false;
                    this.warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
