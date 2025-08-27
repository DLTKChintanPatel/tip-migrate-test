// LINT_TAG A1E5E4B442CD42DABECC1FDC61282701A76944AB3F1647F4FC73B1906A44FA2
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {ProgramCodeCommonController} from "../programCodeCommon.controller";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ProgramCodeDomain} from "../programCode.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ProgramCodeListService} from "./programCodeList.service";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'program-code-list',
    templateUrl: './programCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})

export class ProgramCodeList extends ProgramCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    programCodeListService: ProgramCodeListService;
    angularDataService: AngularDataService;
    domain: ProgramCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];

    gridListGenericName: string;
    gridListContainer: string;
    gridListConfig: TipGridConfig<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    programCodeGridHelper: GridHelper;
    programCodeGridDataSource: TipGridDataSource<any>;
    constructor(programCodeListService : ProgramCodeListService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, programCodeDomain: ProgramCodeDomain, messageDialogBoxService: MessageDialogBoxService) {
        super("programCodeList", angularDataService, navigationService, programCodeDomain, messageDialogBoxService, tipSharedService);
        this.programCodeListService = programCodeListService;
        this.domain = programCodeDomain;

        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_PROGRAM_CODE_GENERIC_NAME;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_PROGRAM_CODE_GRID_CONTAINER;
    }

    ngOnInit() {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateGridRow();
        });
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.programCodeGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.programCodeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.activate();
    }

    activate() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.gridListConfig = this.getListGridConfigs(this);
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer) //Load default config from Grid Component
        gridConfig.columns = this.programCodeListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            allowUpdating: false,
            mode: 'row'
        };
        gridConfig.paging = {
            enabled: true,
            pageSize: 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            this.programCodeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.programCodeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.programCodeGridDataSource.storeState(e.component, this.domain.setProgramCodeGridState.bind(this.domain));
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.data);
                    this.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = this.programCodeGridHelper.initGridStateStoring(this.domain.getProgramCodeGridState());
        gridConfig.toolbar = this.programCodeGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}// Missing CommonModule export
