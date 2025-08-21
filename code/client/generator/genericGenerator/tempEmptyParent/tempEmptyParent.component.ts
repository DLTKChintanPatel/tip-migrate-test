import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../../services/navigation.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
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
    angularDataService: AngularDataService;
    domain: TempEmptyParentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(tempEmptyParentService: TempEmptyParentService, angularDataService: AngularDataService, tempEmptyParentDomain: TempEmptyParentDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("tempEmptyParent", angularDataService, navigationService, tempEmptyParentDomain, tipSharedService);
        
        this.tempEmptyParentService = tempEmptyParentService;
        this.angularDataService = angularDataService;
        this.domain = tempEmptyParentDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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