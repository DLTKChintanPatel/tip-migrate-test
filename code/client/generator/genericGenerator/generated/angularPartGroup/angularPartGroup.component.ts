import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { AngularPartGroupCommonController } from "./angularPartGroupCommon.controller";
import { AngularPartGroupDomain } from "./angularPartGroup.domain";
import { AngularPartGroupService } from "./angularPartGroup.service";

@Component({
    selector: 'angular-part-group',
    templateUrl: './angularPartGroup.html',
})

export class AngularPartGroup extends AngularPartGroupCommonController implements OnInit, OnDestroy{
    angularPartGroupService: AngularPartGroupService;
    dataService: DataService;
    domain: AngularPartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(angularPartGroupService: AngularPartGroupService, dataService: DataService, angularPartGroupDomain: AngularPartGroupDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("angularPartGroup", dataService, uiRouter, angularPartGroupDomain, tipSharedService);
        
        this.angularPartGroupService = angularPartGroupService;
        this.dataService = dataService;
        this.domain = angularPartGroupDomain;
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