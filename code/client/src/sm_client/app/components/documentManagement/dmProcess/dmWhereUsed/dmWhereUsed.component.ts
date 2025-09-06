import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessCommonController } from "../dmProcessCommon.controller";
import { DmProcessDomain } from "../dmProcess.domain";
import { DmProcessService } from "../dmProcess.service";
import { DmWhereUsedService } from "./dmWhereUsed.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { DmDocumentManagementRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model";
import { DmWhereUsed } from "src/sm_client/app/common/dataservice/domain/dmWhereUsed.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";

@Component({
    selector: 'dm-where-used',
    templateUrl: './dmWhereUsed.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})
export class DmWhereUsedComponent extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    stateName: string;
    dmWhereUsedGridHelper: GridHelper;
    dmWhereUsedGridConfig: TipGridConfig<DmWhereUsed>;
    dmWhereUsedGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    dmWhereUsedGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    dmWhereUsedGridData: DmWhereUsed[];
    @ViewChild("dmWhereUsedGrid") dmWhereUsedGrid: GridComponent;

    constructor(private dmWhereUsedService: DmWhereUsedService, dmProcessService: DmProcessService, domain: DmProcessDomain, tipSharedService: TipSharedService, notificationService: NotificationService, protected router: Router) {
        super('dmWhereUsed', domain, tipSharedService, dmProcessService, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.stateName = this.navigationService.getCurrentState().name;
        this.dmWhereUsedGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_WHERE_USED_GRID_CONTAINER;
        this.dmWhereUsedGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_WHERE_USED_GRID_GENERIC_NAME;
        this.dmWhereUsedGridData = [];
        this.subscribeToEventQueueService(this.domain,'SELECTED_ROW_CHANGED', () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: { "reload": this.stateName } }).then(() => window.location.reload());
        });
        super.recordLockCheck();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.dmWhereUsedGridHelper = new GridHelper(this.angularDataService, this.dmWhereUsedGridContainer, this.dmWhereUsedGridGenericName, 
            this.dmWhereUsedGrid.getGridInstance());
        this.dmWhereUsedGridConfig = this.getDmWhereUsedGridConfig();
        this.loadData();
    }

    loadData(): void {
        if (this.domain.dmData.dmRecord) {
            let params: DmDocumentManagementRequestDTO = {
                "dmsn":         this.domain.dmData.dmRecord.dmsn,
                "businessUnit": this.domain.dmData.dmRecord.businessUnit
            };
            this.dmWhereUsedService.getDmWhereUsedList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.dmWhereUsedGridData = data.dmWhereUsedList ?? [];
                }
            });
        }
    }

    getDmWhereUsedGridConfig(): TipGridConfig<DmWhereUsed> {
        let gridConfig: TipGridConfig<DmWhereUsed> = GridComponent.getGridDefaultConfig(this.dmWhereUsedGridContainer);
        gridConfig.columns = this.dmWhereUsedService.getDmWhereUsedGridColumns(this.vari[0]);
        gridConfig.stateStoring = this.dmWhereUsedGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.dmWhereUsedGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    drilldownRevisedBy(value): void {
        this.showInfoDrillDown(this.vari[0].REVISED_BY, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: value,
            businessUnit: this.userData.businessUnit
        });
    }
}// Missing CommonModule export
