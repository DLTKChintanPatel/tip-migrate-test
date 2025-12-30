import { Component, OnInit, OnDestroy, AfterViewInit, viewChild, signal, ChangeDetectionStrategy } from "@angular/core";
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
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmWhereUsedComponent extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    stateName: string;
    dmWhereUsedGridHelper: GridHelper;
    dmWhereUsedGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    dmWhereUsedGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;

    // Signal-based view children
    dmWhereUsedGrid = viewChild.required<GridComponent>("dmWhereUsedGrid");

    // Signal-based properties
    dmWhereUsedGridData = signal<DmWhereUsed[]>([]);
    dmWhereUsedGridConfig = signal<TipGridConfig<DmWhereUsed> | undefined>(undefined);

    constructor(private dmWhereUsedService: DmWhereUsedService, dmProcessService: DmProcessService, domain: DmProcessDomain, tipSharedService: TipSharedService, notificationService: NotificationService, router: Router) {
        super('dmWhereUsed', domain, tipSharedService, dmProcessService, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.stateName = this.navigationService.getCurrentState().name;
        this.dmWhereUsedGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_WHERE_USED_GRID_CONTAINER;
        this.dmWhereUsedGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_WHERE_USED_GRID_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain,'SELECTED_ROW_CHANGED', () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });
        super.recordLockCheck();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.dmWhereUsedGridHelper = new GridHelper(this.angularDataService, this.dmWhereUsedGridContainer, this.dmWhereUsedGridGenericName,
            this.dmWhereUsedGrid().getGridInstance());
        this.dmWhereUsedGridConfig.set(this.getDmWhereUsedGridConfig());
        this.loadData();
    }

    loadData(): void {
        const dmData = this.domain.dmData();
        if (dmData.dmRecord) {
            let params: DmDocumentManagementRequestDTO = {
                "dmsn":         dmData.dmRecord.dmsn,
                "businessUnit": dmData.dmRecord.businessUnit
            };
            this.dmWhereUsedService.getDmWhereUsedList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.dmWhereUsedGridData.set(data.dmWhereUsedList ?? []);
                }
            });
        }
    }

    getDmWhereUsedGridConfig(): TipGridConfig<DmWhereUsed> {
        let gridConfig: TipGridConfig<DmWhereUsed> = GridComponent.getGridDefaultConfig(this.dmWhereUsedGridContainer);
        gridConfig.columns = this.dmWhereUsedService.getDmWhereUsedGridColumns(this.lang());
        gridConfig.stateStoring = this.dmWhereUsedGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.dmWhereUsedGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    drilldownRevisedBy(value): void {
        this.showInfoDrillDown(this.lang().REVISED_BY, {
            drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: value,
            businessUnit: this.userData.businessUnit
        });
    }
}// Missing CommonModule export
