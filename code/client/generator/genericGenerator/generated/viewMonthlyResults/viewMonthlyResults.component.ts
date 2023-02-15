import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ViewMonthlyResultsCommonController } from "./viewMonthlyResultsCommon.controller";
import { ViewMonthlyResultsDomain } from "./viewMonthlyResults.domain";
import { ViewMonthlyResultsService } from "./viewMonthlyResults.service";

@Component({
    selector: 'view-monthly-results',
    templateUrl: './viewMonthlyResults.html',
})

export class ViewMonthlyResults extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy{
    viewMonthlyResultsService: ViewMonthlyResultsService;
    dataService: DataService;
    domain: ViewMonthlyResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(viewMonthlyResultsService: ViewMonthlyResultsService, dataService: DataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("viewMonthlyResults", dataService, uiRouter, viewMonthlyResultsDomain, tipSharedService);
        
        this.viewMonthlyResultsService = viewMonthlyResultsService;
        this.dataService = dataService;
        this.domain = viewMonthlyResultsDomain;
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