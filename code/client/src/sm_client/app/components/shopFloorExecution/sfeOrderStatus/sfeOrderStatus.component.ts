import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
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
        CommonModule;
        GridComponent,        FormsModule
    ]    
})
export class SfeOrderStatusComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {

    ipInspectRecordDetailGridContainer: string;
    ipInspectRecordDetailGridGenericName: string;
    testInspectRecordDetailGridContainer: string;
    testInspectRecordDetailGridGenericName: string;
    nonconformanceGridContainer: string;
    nonconformanceGridGenericName: string;

    traceableConfigurationGridContainer: string;
    traceableConfigurationGridGenericName: string;
    ipInspectRecordDetailGridData: WOIPRecordsExtendedDTO[];
    testInspectRecordDetailGridData: WOTIRecordsExtendedDTO[];
    nonconformanceGridData: WONCRecordsDTO[];
    traceableConfigurationGridData: WOTCRecordsDTO[];

    traceableConfigurationGridConfig: TipGridConfig<WOTCRecordsDTO>;
    nonconformanceGridConfig: TipGridConfig<WONCRecordsDTO>;
    testInspectRecordDetailGridConfig: TipGridConfig<WOTIRecordsExtendedDTO>;
    ipInspectRecordDetailGridConfig: TipGridConfig<WOIPRecordsExtendedDTO>;

    traceableConfigurationGridHelper: GridHelper;
    nonconformanceGridHelper: GridHelper;
    testInspectRecordDetailGridHelper: GridHelper;
    ipInspectRecordDetailGridHelper: GridHelper;

    showCurrentOperationSelected: boolean;
    displayIPInspectRecordDetailList: boolean;
    displayTestInspectRecordDetailList: boolean;
    displayNonconformanceList: boolean;
    displayTraceableConfigurationList: boolean;
    noListExpanded: boolean;
    initializeGrids: boolean;
    ipInspectRecordDetailListExpanded !: boolean;
    testInspectRecordDetailListExpanded !: boolean;
    nonconformanceListExpanded !: boolean;
    traceableConfigurationListExpanded : boolean;

    @ViewChild("ipInspectRecordDetailGrid") ipInspectRecordDetailDataGrid: GridComponent;
    @ViewChild("testInspectRecordDetailGrid") testInspectRecordDetailDataGrid: GridComponent;
    @ViewChild("nonconformanceGrid") nonconformanceDataGrid: GridComponent;
    @ViewChild("traceableConfigurationGrid") traceableConfigurationDataGrid: GridComponent;
    
    constructor(public sfeOrderStatusService: SfeOrderStatusService, public domain: ShopFloorExecutionDomain, public tipSharedService: TipSharedService, public shopFloorExecutionService: ShopFloorExecutionService, private router: Router) {
        super("sfeOrderStatus", domain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService);

    }

    ngOnInit(): void {
        this.angularDataService = this.tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.initializeGridContainerAndGenericNames();
        this.initializeGridData();
        this.showCurrentOperationSelected = false;
        this.displayIPInspectRecordDetailList = true;
        this.displayTestInspectRecordDetailList = true;
        this.displayNonconformanceList = true;
        this.displayTraceableConfigurationList = true;
        this.noListExpanded = true;
        this.initializeGrids = true;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;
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
        this.traceableConfigurationGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.traceableConfigurationGridContainer, 
            this.traceableConfigurationGridGenericName, this.traceableConfigurationDataGrid.getGridInstance());
        this.nonconformanceGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.nonconformanceGridContainer, this.nonconformanceGridGenericName, 
            this.nonconformanceDataGrid.getGridInstance());
        this.testInspectRecordDetailGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.testInspectRecordDetailGridContainer, this.testInspectRecordDetailGridGenericName,
            this.testInspectRecordDetailDataGrid.getGridInstance());
        this.ipInspectRecordDetailGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ipInspectRecordDetailGridContainer, this.ipInspectRecordDetailGridGenericName,
            this.ipInspectRecordDetailDataGrid.getGridInstance());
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

    initializeGridData(): void {
        this.ipInspectRecordDetailGridData = [];
        this.testInspectRecordDetailGridData = [];
        this.nonconformanceGridData = [];
        this.traceableConfigurationGridData = [];
    }

    activate (): void {
        let allowViewNonconformTab: boolean = this.domain.getSfePwadmin().allowViewNonconformTab === 'T';
        this.displayIPInspectRecordDetailList = this.userData.menuAccessMap.IPfrmIpInspect4 && this.userData.menuAccessMap.IPfrmIpInspect4.accessType !== 'N';
        this.displayTestInspectRecordDetailList = this.userData.menuAccessMap.SNfrmSnTestInsp5 && this.userData.menuAccessMap.SNfrmSnTestInsp5.accessType !== 'N';
        this.displayNonconformanceList = allowViewNonconformTab && this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType !== 'N';
        this.displayTraceableConfigurationList = this.userData.menuAccessMap.SNfrmSnConfiguration5 && this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType !== 'N';
        this.ipInspectRecordDetailGridConfig = this.getGridConfig(this.sfeOrderStatusService.getIPInspectRecordDetailColumns(this.vari[0]), row => this.clickIPInspectRecordDetail(row), 
            this.ipInspectRecordDetailGridContainer);
        this.testInspectRecordDetailGridConfig = this.getGridConfig(this.sfeOrderStatusService.getTestInspectRecordDetailColumns(this.vari[0]), row => this.clickTestInspectRecordDetail(row),
            this.testInspectRecordDetailGridContainer);
        this.nonconformanceGridConfig = this.getGridConfig(this.sfeOrderStatusService.getNonconformanceColumns(this.vari[0]), row => this.clickNonconformance(row),
            this.nonconformanceGridContainer);
        this.traceableConfigurationGridConfig = this.getGridConfig(this.sfeOrderStatusService.getTraceableConfigurationColumns(this.vari[0]), row => this.clickTraceableConfiguration(row),
            this.traceableConfigurationGridContainer);
        this.updateData();
        super.activate();
    }

    toggleShowCurrentOperation(): void {
        this.showCurrentOperationSelected = !this.showCurrentOperationSelected;
        this.updateData();
    }

    expandIPInspectRecordDetailList(): void {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = true;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;
        this.ipInspectRecordDetailDataGrid.getGridInstance().option('height', 750);
    }

    expandTestInspectRecordDetailList(): void {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = true;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;
        this.testInspectRecordDetailDataGrid.getGridInstance().option('height', 750);
    }

    expandNonconformanceList(): void {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = true;
        this.traceableConfigurationListExpanded = false;
        this.nonconformanceDataGrid.getGridInstance().option('height', 750);
    }

    expandTraceableConfigurationList(): void {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = true;
        this.traceableConfigurationDataGrid.getGridInstance().option('height', 750);
    }

    showAllLists(): void {
        this.noListExpanded = true;
        let ipInspectRecordDetailListWasExpanded = this.ipInspectRecordDetailListExpanded;
        let testInspectRecordDetailListWasExpanded = this.testInspectRecordDetailListExpanded;
        let nonconformanceListWasExpanded = this.nonconformanceListExpanded;
        let traceableConfigurationListWasExpanded = this.traceableConfigurationListExpanded;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;
        if (ipInspectRecordDetailListWasExpanded) {
            this.ipInspectRecordDetailDataGrid.getGridInstance().option('height', 250);
        }
        if (testInspectRecordDetailListWasExpanded) {
            this.testInspectRecordDetailDataGrid.getGridInstance().option('height', 250);
        }
        if (nonconformanceListWasExpanded) {
            this.nonconformanceDataGrid.getGridInstance().option('height', 250);
        }
        if (traceableConfigurationListWasExpanded) {
            this.traceableConfigurationDataGrid.getGridInstance().option('height', 250);
        }
    }

    updateData (): void {
        const workOrder: string = this.domain.currentOperationInfo.woOperationStepRecord.workOrder;
        const partNumber: string = this.domain.selectedWorkOrderData.partNumber;
        let isSerialized: boolean = (this.domain.selectedWorkOrderData.woSerialCount && this.domain.selectedWorkOrderData.woSerialCount > 0) ? true : false;
        if (!this.showCurrentOperationSelected) {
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
        this.ipInspectRecordDetailGridData = data.ip;
        if (lodash.size(this.ipInspectRecordDetailGridData) > 0) {
            for (let entry of this.ipInspectRecordDetailGridData) {
                entry.linkedNC = entry.ncNumber != null && entry.ncNumber != "";
            }
        }
        this.testInspectRecordDetailGridData = data.ti;
        if (lodash.size(this.testInspectRecordDetailGridData) > 0) {
            for (let entry of this.testInspectRecordDetailGridData) {
                entry.linkedNC = entry.defectnum != null && entry.defectnum != "";
            }
        }
        this.nonconformanceGridData = data.nc;
        this.traceableConfigurationGridData = data.tc;
        if (lodash.size(this.traceableConfigurationGridData) > 0) {
            // for(let entry of this.traceableConfigurationGridData) {
            //     entry.completed = entry.isConfigComplete === 'T';
            //     entry.approved = entry.deviceApproved === 'T';
            // }
        }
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
        this.router.navigate([this.navigationService.getRouteForState('app.shopfloorexecution.sfeipinspect.sfeipinspectinspect')]), { queryParams: { "ipSelectRow": { "ipRecordPk": row.ipRecordPk } } });
    }

    clickTestInspectRecordDetail(row: WOTIRecordsExtendedDTO): void {
        this.warningMessage = "Test/Inspection display is not implemented.";
        showModal("#warningMessWOStatus");
    }

    clickNonconformance(row: WONCRecordsDTO): void {
        this.router.navigate([this.navigationService.getRouteForState('app.shopfloorexecution.sfenonconformance.sfencidentification')]), { queryParams: { "ncsn": row.ncsn } });
    }

    clickTraceableConfiguration(row: WOTCRecordsDTO) {
        this.router.navigate([this.navigationService.getRouteForState('app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail')]), { queryParams: { "ulsn": row.ulsn }  });
    }

}
