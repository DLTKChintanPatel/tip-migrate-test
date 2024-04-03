import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessCommonController } from "../dmProcessCommon.controller";
import { DmProcessDomain } from "../dmProcess.domain";
import { DmProcessService } from "../dmProcess.service";
import { DmWhereUsedService } from "./dmWhereUsed.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { DmDocumentManagementRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model";
import { DmWhereUsed } from "src/sm_client/app/common/dataservice/domain/dmWhereUsed.model";

@Component({
    selector: 'dm-where-used',
    templateUrl: './dmWhereUsed.html'
})
export class DmWhereUsedComponent extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    stateName: string;
    dmWhereUsedGridHelper: GridHelper;
    dmWhereUsedGridConfig: TipGridConfig<DmWhereUsed>;
    dmWhereUsedGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    dmWhereUsedGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    dmWhereUsedGridData: DmWhereUsed[];
    @ViewChild("dmWhereUsedGrid") dmWhereUsedGrid: GridComponent;

    constructor(private dmWhereUsedService: DmWhereUsedService, dmProcessService: DmProcessService, 
        domain: DmProcessDomain, tipSharedService: TipSharedService) {
        super('dmWhereUsed', domain, tipSharedService, dmProcessService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.stateName = this.uiRouter.globals.current.name;
        this.dmWhereUsedGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_WHERE_USED_GRID_CONTAINER;
        this.dmWhereUsedGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_WHERE_USED_GRID_GENERIC_NAME;
        this.dmWhereUsedGridData = [];
        this.subscribeToEventQueueService(this.domain,'SELECTED_ROW_CHANGED', () => {
            this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
        });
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
                "businessUnit": this.userData.businessUnit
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

    drilldownRevisedBy(index: number): void {
        let datagrid = this.dmWhereUsedGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].REVISED_BY, {
					drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
					drilldownValue: data.revisedBy,
					businessUnit: data.businessUnit
				});
            });
		}
    }
}