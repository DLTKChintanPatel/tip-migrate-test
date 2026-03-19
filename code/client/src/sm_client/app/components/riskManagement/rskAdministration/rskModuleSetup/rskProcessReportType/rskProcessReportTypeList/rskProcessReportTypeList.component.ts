import { Component, OnDestroy, OnInit, viewChild, AfterViewInit, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskProcessReportTypeListService } from './rskProcessReportTypeList.service';
import {RskProcessReportTypeDomain} from '../rskProcessReportType.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {RskProcessReportTypeCommonController} from "../rskProcessReportTypeCommon.controller";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import {BaseRequestDTO} from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Component({
	selector: 'rsk-process-report-type-list',
	templateUrl: './rskProcessReportTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class RskProcessReportTypeList extends RskProcessReportTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
    readonly gridListConfig = computed(() => this.getListGridConfigs());
    readonly gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER;
    readonly gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME;
    readonly dataGrid = viewChild<GridComponent>(GridComponent);
    readonly rskProcessReportTypeGridHelper = signal<GridHelper>(null);
    rskProcessReportTypeGridDataSource: TipGridDataSource<any>;

    constructor(
        readonly rskProcessReportTypeListService: RskProcessReportTypeListService,
        readonly angularDataService: AngularDataService,
        readonly domain: RskProcessReportTypeDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskProcessReportTypeList", angularDataService, domain, navigationService, tipSharedService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });
    }

    ngAfterViewInit() {
        const dataGrid = this.dataGrid();
        if (dataGrid) {
            this.domain.setDataGrid(dataGrid);
            this.rskProcessReportTypeGridHelper.set(new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, dataGrid.getGridInstance()));
            this.getRskProcessReportTypeList();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getRskProcessReportTypeList() {
        const originalGridData = this.domain.getOriginalGridData();
        if (!originalGridData || originalGridData.length < 1) {
            let params : BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.rskProcessReportTypeListService.getRskProcessReportList(params)
                .subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setOriginalGridData(data.rskProcessReportList);
                    this.activate();
                }
            });
        } else {
            this.activate();
        }
    }

    activate() {
        const originalGridData = this.domain.getOriginalGridData();
        if (!originalGridData) {
            this.domain.setOriginalGridData([]);
        }
        this.rskProcessReportTypeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        // gridListConfig is now a computed signal - no manual assignment needed
    }

    updateGridRow() {
        const dataGrid = this.domain.getDataGrid();
        const currentSelectedRecord = this.domain.getCurrentSelectedRecord();
        const currentRecordIndex = this.domain.getCurrentRecordIndex();
        if (dataGrid) {
            const gridInstance = dataGrid.getGridInstance();
            gridInstance.selectRows(currentSelectedRecord as any[], false);
            GridHelper.scrollToSelectedListRowAndPage(gridInstance, currentRecordIndex, currentSelectedRecord);
        }
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer)
        gridConfig.columns = this.rskProcessReportTypeListService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            if (!this.rskProcessReportTypeGridDataSource) {
                return;
            }
            e.component.beginUpdate();
            superOnContentReady(e);
            this.rskProcessReportTypeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.rskProcessReportTypeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.rskProcessReportTypeGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
            this.setAccess();
            const currentSelectedRecord = this.domain.getCurrentSelectedRecord();
            this.domain.setRecord(structuredClone(currentSelectedRecord));
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToGeneralTab();
                } else {
                    this.domain.setCurrentSelectedRecord(e.data);
                    this.domain.setRecord(structuredClone(e.data));
                    this.setAccess();
                    const currentGridResults = this.domain.getCurrentGridResults();
                    this.domain.setCurrentRecordIndex(currentGridResults.indexOf(e.data));
                    this.updateGridRow();
                }
            }
        };
        const gridHelper = this.rskProcessReportTypeGridHelper();
        if (gridHelper) {
            gridConfig.stateStoring = gridHelper.initGridStateStoring(this.domain.getGridSetting());
            gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);
        }
        return gridConfig;
    }
}
