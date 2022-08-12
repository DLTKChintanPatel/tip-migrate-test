import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { TempEmptyParentCommonController } from "./tempEmptyParentCommon.controller";
import { TempEmptyParentDomain } from "./tempEmptyParent.domain";
import { TempEmptyParentService } from "./tempEmptyParent.service";

@Component({
    selector: 'temp-empty-parent',
    templateUrl: './tempEmptyParent.html',
})

export class TempEmptyParent extends TempEmptyParentCommonController implements OnInit, OnDestroy{
    tempEmptyParentService: TempEmptyParentService;
    dataService: DataService;
    domain: TempEmptyParentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(tempEmptyParentService: TempEmptyParentService, dataService: DataService, tempEmptyParentDomain: TempEmptyParentDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("tempEmptyParent", dataService, uiRouter, tempEmptyParentDomain, tipSharedService);
        
        this.tempEmptyParentService = tempEmptyParentService;
        this.dataService = dataService;
        this.domain = tempEmptyParentDomain;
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