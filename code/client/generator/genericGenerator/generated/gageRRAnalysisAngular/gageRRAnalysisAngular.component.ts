import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRAnalysisAngularCommonController } from "./gageRRAnalysisAngularCommon.controller";
import { GageRRAnalysisAngularDomain } from "./gageRRAnalysisAngular.domain";
import { GageRRAnalysisAngularService } from "./gageRRAnalysisAngular.service";

@Component({
    selector: 'gage-rr-analysis-angular',
    templateUrl: './gageRRAnalysisAngular.html',
})

export class GageRRAnalysisAngular extends GageRRAnalysisAngularCommonController implements OnInit, OnDestroy{
    gageRRAnalysisAngularService: GageRRAnalysisAngularService;
    dataService: DataService;
    domain: GageRRAnalysisAngularDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(gageRRAnalysisAngularService: GageRRAnalysisAngularService, dataService: DataService, gageRRAnalysisAngularDomain: GageRRAnalysisAngularDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRAnalysisAngular", dataService, uiRouter, gageRRAnalysisAngularDomain, tipSharedService);
        
        this.gageRRAnalysisAngularService = gageRRAnalysisAngularService;
        this.dataService = dataService;
        this.domain = gageRRAnalysisAngularDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}