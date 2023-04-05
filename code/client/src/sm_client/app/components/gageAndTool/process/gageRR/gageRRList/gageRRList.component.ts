import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRCommonController } from "../gageRRCommon.controller";
import { GageRRDomain, GageRRDomainEventTypes } from "../gageRR.domain";
import { GageRRListService } from "./gageRRList.service";
import { CodeMaintenanceGridInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GageRRAnalysisObjDTO } from "src/sm_client/app/common/dataservice/dto/gageRRAnalysisObjDTO.model";
import { GenericCodeMaintenanceListComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";

@Component({
    selector: 'gage-rr-list',
    templateUrl: './gageRRList.html',
})

export class GageRRList extends GageRRCommonController implements OnInit, OnDestroy, AfterViewInit{
    gageRRListService: GageRRListService;
    dataService: DataService;
    domain: GageRRDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GageRRAnalysisObjDTO> = {};

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(gageRRListService: GageRRListService, dataService: DataService, gageRRDomain: GageRRDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRList", dataService, uiRouter, gageRRDomain, tipSharedService);
        this.gageRRListService = gageRRListService;
        this.dataService = dataService;
        this.domain = gageRRDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.gridInfo.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.GAGE_R_R_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.GAGE_R_R_LIST_GENERIC_NAME;
    }

    ngAfterViewInit(): void {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GageRRAnalysisObjDTO, GageRRDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.gageRRListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}