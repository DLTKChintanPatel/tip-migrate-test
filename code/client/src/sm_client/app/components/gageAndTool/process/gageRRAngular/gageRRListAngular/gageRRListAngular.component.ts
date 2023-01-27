import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRAngularCommonController } from "../gageRRAngularCommon.controller";
import { GageRRAngularDomain, GageRRAngularDomainEventTypes } from "../gageRRAngular.domain";
import { GageRRListAngularService } from "./gageRRListAngular.service";
import { CodeMaintenanceGridInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GageRRAnalysisObjDTO } from "src/sm_client/app/common/dataservice/dto/gageRRAnalysisObjDTO.model";
import { GenericCodeMaintenanceListComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";

@Component({
    selector: 'gage-rr-list-angular',
    templateUrl: './gageRRListAngular.html',
})

export class GageRRListAngular extends GageRRAngularCommonController implements OnInit, OnDestroy, AfterViewInit{
    gageRRListAngularService: GageRRListAngularService;
    dataService: DataService;
    domain: GageRRAngularDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GageRRAnalysisObjDTO> = {};

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(gageRRListAngularService: GageRRListAngularService, dataService: DataService, gageRRAngularDomain: GageRRAngularDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRListAngular", dataService, uiRouter, gageRRAngularDomain, tipSharedService);
        this.gageRRListAngularService = gageRRListAngularService;
        this.dataService = dataService;
        this.domain = gageRRAngularDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.gridInfo.gridContainer = this.enums.GAGE_R_R_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = this.enums.GAGE_R_R_LIST_GENERIC_NAME;
    }

    ngAfterViewInit(): void {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GageRRAnalysisObjDTO, GageRRAngularDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.gageRRListAngularService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}