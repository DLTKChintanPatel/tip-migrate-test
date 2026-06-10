import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { WONCRecordsDTO } from "src/sm_client/app/common/dataservice/dto/wONCRecordsDTO.model";
import { WOStatusResponseDTO } from "src/sm_client/app/common/dataservice/dto/wOStatusResponseDTO.model";
import { WOTCRecordsDTO } from "src/sm_client/app/common/dataservice/dto/wOTCRecordsDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { ShopFloorExecutionDomain } from "../shopFloorExecution.domain";
import { ShopFloorExecutionService } from "../shopFloorExecution.service";
import { ShopFloorExecutionCommonController } from "../shopFloorExecutionCommon.controller";
import { SfeOrderStatusService } from "./sfeOrderStatus.service";
import * as lodash from 'lodash';
import { WOIPRecordsExtendedDTO, WOTIRecordsExtendedDTO } from "../shopFloorExecution.types";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";

@Component({
    selector: 'sfe-order-status',
    templateUrl: './sfeOrderStatus.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SfeOrderStatusComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {

    // Static string constants - keep as properties
    ipInspectRecordDetailGridContainer: string;
    ipInspectRecordDetailGridGenericName: string;
    testInspectRecordDetailGridContainer: string;
    testInspectRecordDetailGridGenericName: string;
    nonconformanceGridContainer: string;
    nonconformanceGridGenericName: string;
    traceableConfigurationGridContainer: string;
    traceableConfigurationGridGenericName: string;

    // Grid helpers - keep as properties
    traceableConfigurationGridHelper: GridHelper;
    nonconformanceGridHelper: GridHelper;
    testInspectRecordDetailGridHelper: GridHelper;
    ipInspectRecordDetailGridHelper: GridHelper;

    // Internal flag - keep as property
    initializeGrids: boolean;

    // Signals for reactive properties
    // Display & expansion flags
    showCurrentOperationSelected = signal<boolean>(false);
    displayIPInspectRecordDetailList = signal<boolean>(true);
    displayTestInspectRecordDetailList = signal<boolean>(true);
    displayNonconformanceList = signal<boolean>(true);
    displayTraceableConfigurationList = signal<boolean>(true);
    noListExpanded = signal<boolean>(true);
    ipInspectRecordDetailListExpanded = signal<boolean>(false);
    testInspectRecordDetailListExpanded = signal<boolean>(false);
    nonconformanceListExpanded = signal<boolean>(false);
    traceableConfigurationListExpanded = signal<boolean>(false);

    // Grid data arrays
    ipInspectRecordDetailGridData = signal<WOIPRecordsExtendedDTO[]>([]);
    testInspectRecordDetailGridData = signal<WOTIRecordsExtendedDTO[]>([]);
    nonconformanceGridData = signal<WONCRecordsDTO[]>([]);
    traceableConfigurationGridData = signal<WOTCRecordsDTO[]>([]);

    // Grid configs
    ipInspectRecordDetailGridConfig = signal<TipGridConfig<WOIPRecordsExtendedDTO> | null>(null);
    testInspectRecordDetailGridConfig = signal<TipGridConfig<WOTIRecordsExtendedDTO> | null>(null);
    nonconformanceGridConfig = signal<TipGridConfig<WONCRecordsDTO> | null>(null);
    traceableConfigurationGridConfig = signal<TipGridConfig<WOTCRecordsDTO> | null>(null);

    // Grid refresh signal for OnPush change detection
    refreshGrids = signal<boolean>(false);

    // ViewChild as signals
    ipInspectRecordDetailDataGrid = viewChild<GridComponent>('ipInspectRecordDetailGrid');
    testInspectRecordDetailDataGrid = viewChild<GridComponent>('testInspectRecordDetailGrid');
    nonconformanceDataGrid = viewChild<GridComponent>('nonconformanceGrid');
    traceableConfigurationDataGrid = viewChild<GridComponent>('traceableConfigurationGrid');
    
    constructor(public sfeOrderStatusService: SfeOrderStatusService, public domain: ShopFloorExecutionDomain, public tipSharedService: TipSharedService, public shopFloorExecutionService: ShopFloorExecutionService, router: Router) {
        super("sfeOrderStatus", domain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService, router);
    }

    ngOnInit(): void {
        this.angularDataService = this.tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.initializeGridContainerAndGenericNames();
        // Signals are already initialized in their declarations, no need to set them here
        this.initializeGrids = true;
        this.showFirstPane();

        this.domain.tab = 'OS';
        let self1 = this;

        this.subscribeToEventQueueService(this.domain, "OPERATION_CHANGED", () => {
            self1.activate();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeGridHelpers();
        this.activate();
    }

    initializeGridHelpers(): void {
        const traceableConfigGrid = this.traceableConfigurationDataGrid();
        const nonconformanceGrid = this.nonconformanceDataGrid();
        const testInspectGrid = this.testInspectRecordDetailDataGrid();
        const ipInspectGrid = this.ipInspectRecordDetailDataGrid();

        if (traceableConfigGrid) {
            this.traceableConfigurationGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.traceableConfigurationGridContainer,
                this.traceableConfigurationGridGenericName, traceableConfigGrid.getGridInstance());
        }
        if (nonconformanceGrid) {
            this.nonconformanceGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.nonconformanceGridContainer, this.nonconformanceGridGenericName,
                nonconformanceGrid.getGridInstance());
        }
        if (testInspectGrid) {
            this.testInspectRecordDetailGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.testInspectRecordDetailGridContainer, this.testInspectRecordDetailGridGenericName,
                testInspectGrid.getGridInstance());
        }
        if (ipInspectGrid) {
            this.ipInspectRecordDetailGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ipInspectRecordDetailGridContainer, this.ipInspectRecordDetailGridGenericName,
                ipInspectGrid.getGridInstance());
        }
    }

    initializeGridContainerAndGenericNames(): void {
        this.ipInspectRecordDetailGridContainer = "ipInspectRecordDetailGridContainer";
        this.ipInspectRecordDetailGridGenericName = "ipInspectRecordDetailGridGenericName";
        this.testInspectRecordDetailGridContainer = "testInspectRecordDetailGridContainer";
        this.testInspectRecordDetailGridGenericName = "testInspectRecordDetailsGridGenericName"
        this.nonconformanceGridContainer = "nonconformanceGridContainer";
        this.nonconformanceGridGenericName = "nonconformanceGridGenericName";
        this.traceableConfigurationGridContainer = "traceableConfigurationGridContainer";
        this.traceableConfigurationGridGenericName = "traceableConfigurationGridGenericName";
    }

    // Grid data is already initialized as signals with default empty arrays, no longer needed

    activate (): void {
        let allowViewNonconformTab: boolean = this.domain.getSfePwadmin().allowViewNonconformTab === 'T';
        this.displayIPInspectRecordDetailList.set(this.userData.menuAccessMap.IPfrmIpInspect4 && this.userData.menuAccessMap.IPfrmIpInspect4.accessType !== 'N');
        this.displayTestInspectRecordDetailList.set(this.userData.menuAccessMap.SNfrmSnTestInsp5 && this.userData.menuAccessMap.SNfrmSnTestInsp5.accessType !== 'N');
        this.displayNonconformanceList.set(allowViewNonconformTab && this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType !== 'N');
        this.displayTraceableConfigurationList.set(this.userData.menuAccessMap.SNfrmSnConfiguration5 && this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType !== 'N');
        this.ipInspectRecordDetailGridConfig.set(this.getGridConfig(this.sfeOrderStatusService.getIPInspectRecordDetailColumns(this.lang()), row => this.clickIPInspectRecordDetail(row),
            this.ipInspectRecordDetailGridContainer));
        this.testInspectRecordDetailGridConfig.set(this.getGridConfig(this.sfeOrderStatusService.getTestInspectRecordDetailColumns(this.lang()), row => this.clickTestInspectRecordDetail(row),
            this.testInspectRecordDetailGridContainer));
        this.nonconformanceGridConfig.set(this.getGridConfig(this.sfeOrderStatusService.getNonconformanceColumns(this.lang()), row => this.clickNonconformance(row),
            this.nonconformanceGridContainer));
        this.traceableConfigurationGridConfig.set(this.getGridConfig(this.sfeOrderStatusService.getTraceableConfigurationColumns(this.lang()), row => this.clickTraceableConfiguration(row),
            this.traceableConfigurationGridContainer));
        this.updateData();
        super.activate();
    }

    toggleShowCurrentOperation(): void {
        this.showCurrentOperationSelected.update(val => !val);
        this.updateData();
    }

    expandIPInspectRecordDetailList(): void {
        this.noListExpanded.set(false);
        this.ipInspectRecordDetailListExpanded.set(true);
        this.testInspectRecordDetailListExpanded.set(false);
        this.nonconformanceListExpanded.set(false);
        this.traceableConfigurationListExpanded.set(false);
        const grid = this.ipInspectRecordDetailDataGrid();
        if (grid) {
            grid.getGridInstance().option('height', 750);
        }
    }

    expandTestInspectRecordDetailList(): void {
        this.noListExpanded.set(false);
        this.ipInspectRecordDetailListExpanded.set(false);
        this.testInspectRecordDetailListExpanded.set(true);
        this.nonconformanceListExpanded.set(false);
        this.traceableConfigurationListExpanded.set(false);
        const grid = this.testInspectRecordDetailDataGrid();
        if (grid) {
            grid.getGridInstance().option('height', 750);
        }
    }

    expandNonconformanceList(): void {
        this.noListExpanded.set(false);
        this.ipInspectRecordDetailListExpanded.set(false);
        this.testInspectRecordDetailListExpanded.set(false);
        this.nonconformanceListExpanded.set(true);
        this.traceableConfigurationListExpanded.set(false);
        const grid = this.nonconformanceDataGrid();
        if (grid) {
            grid.getGridInstance().option('height', 750);
        }
    }

    expandTraceableConfigurationList(): void {
        this.noListExpanded.set(false);
        this.ipInspectRecordDetailListExpanded.set(false);
        this.testInspectRecordDetailListExpanded.set(false);
        this.nonconformanceListExpanded.set(false);
        this.traceableConfigurationListExpanded.set(true);
        const grid = this.traceableConfigurationDataGrid();
        if (grid) {
            grid.getGridInstance().option('height', 750);
        }
    }

    showAllLists(): void {
        this.noListExpanded.set(true);
        let ipInspectRecordDetailListWasExpanded = this.ipInspectRecordDetailListExpanded();
        let testInspectRecordDetailListWasExpanded = this.testInspectRecordDetailListExpanded();
        let nonconformanceListWasExpanded = this.nonconformanceListExpanded();
        let traceableConfigurationListWasExpanded = this.traceableConfigurationListExpanded();
        this.ipInspectRecordDetailListExpanded.set(false);
        this.testInspectRecordDetailListExpanded.set(false);
        this.nonconformanceListExpanded.set(false);
        this.traceableConfigurationListExpanded.set(false);
        if (ipInspectRecordDetailListWasExpanded) {
            const grid = this.ipInspectRecordDetailDataGrid();
            if (grid) {
                grid.getGridInstance().option('height', 250);
            }
        }
        if (testInspectRecordDetailListWasExpanded) {
            const grid = this.testInspectRecordDetailDataGrid();
            if (grid) {
                grid.getGridInstance().option('height', 250);
            }
        }
        if (nonconformanceListWasExpanded) {
            const grid = this.nonconformanceDataGrid();
            if (grid) {
                grid.getGridInstance().option('height', 250);
            }
        }
        if (traceableConfigurationListWasExpanded) {
            const grid = this.traceableConfigurationDataGrid();
            if (grid) {
                grid.getGridInstance().option('height', 250);
            }
        }
    }

    updateData (): void {
        const workOrder: string = this.domain.currentOperationInfo.woOperationStepRecord.workOrder;
        const partNumber: string = this.domain.selectedWorkOrderData.partNumber;
        let isSerialized: boolean = (this.domain.selectedWorkOrderData.woSerialCount && this.domain.selectedWorkOrderData.woSerialCount > 0) ? true : false;
        if (!this.showCurrentOperationSelected()) {
            this.sfeOrderStatusService.getSpecificWOStatus(workOrder, null, null, null, null, partNumber, isSerialized).subscribe(data => {
                this.updateDataWithWOStatus(data);
            });
        } else {
            const operation: string = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
            const stepOrder: number | string = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            const subStepOrder: number | string = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
            this.sfeOrderStatusService.getSpecificWOStatus(workOrder, operation, stepOrder as unknown as string, subStepOrder as unknown as string, null, partNumber, isSerialized).subscribe(data => {
                this.updateDataWithWOStatus(data);
            });
        }
    }

    updateDataWithWOStatus(data: WOStatusResponseDTO): void {
        // Update IP Inspect data - cast to Extended type to add linkedNC property
        const ipData: WOIPRecordsExtendedDTO[] = (data.ip || []) as WOIPRecordsExtendedDTO[];
        if (lodash.size(ipData) > 0) {
            for (let entry of ipData) {
                entry.linkedNC = entry.ncNumber != null && entry.ncNumber != "";
            }
        }
        this.ipInspectRecordDetailGridData.set(ipData);

        // Update Test Inspect data - cast to Extended type to add linkedNC property
        const tiData: WOTIRecordsExtendedDTO[] = (data.ti || []) as WOTIRecordsExtendedDTO[];
        if (lodash.size(tiData) > 0) {
            for (let entry of tiData) {
                entry.linkedNC = entry.defectnum != null && entry.defectnum != "";
            }
        }
        this.testInspectRecordDetailGridData.set(tiData);

        // Update Nonconformance data
        this.nonconformanceGridData.set(data.nc || []);

        // Update Traceable Configuration data
        const tcData = data.tc || [];
        if (lodash.size(tcData) > 0) {
            // for(let entry of tcData) {
            //     entry.completed = entry.isConfigComplete === 'T';
            //     entry.approved = entry.deviceApproved === 'T';
            // }
        }
        this.focusElementById("barCodeInput");
        this.traceableConfigurationGridData.set(tcData);
        // Trigger grid refresh for OnPush change detection
        this.refreshGrids.update(val => !val);
        
    }

    getGridConfig(columns: TipGridColumn[], clickHandler: Function, gridContainer: string): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(gridContainer); //Load default config from Grid Component
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 250;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                clickHandler(e.data);
            }
        };

        return gridConfig;
    }

    clickIPInspectRecordDetail(row: WOIPRecordsExtendedDTO): void {
        this.navigate(['/app/shopfloorexecution/sfeipinspect/sfeipinspectinspect'], { "ipSelectRow": { "ipRecordPk": row.ipRecordPk } });
    }

    clickTestInspectRecordDetail(row: WOTIRecordsExtendedDTO): void {
        this.warningMessage.set("Test/Inspection display is not implemented.");
        showModal("#warningMessWOStatus");
    }

    clickNonconformance(row: WONCRecordsDTO): void {
        this.navigate(['/app/shopfloorexecution/sfenonconformance/sfencidentification'], { "ncsn": row.ncsn });
    }

    clickTraceableConfiguration(row: WOTCRecordsDTO) {
        this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail'], { "ulsn": row.ulsn });
    }

}
