'use strict';

import {ProgramCodeCommonController} from "../programCodeCommon.controller";
import {Component, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ProgramCodeDomain} from "../programCode.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ProgramCodeFormViewService} from "./programCodeFormView.service";
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'program-code-form-view',
    templateUrl: './programCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class ProgramCodeFormView extends ProgramCodeCommonController implements OnInit, OnDestroy{
    programCodeFormViewService: ProgramCodeFormViewService;
    angularDataService: AngularDataService;
    domain: ProgramCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    record: any;

    constructor(programCodeFormViewService : ProgramCodeFormViewService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, programCodeDomain: ProgramCodeDomain, messageDialogBoxService: MessageDialogBoxService, router: Router) {
        super("programCodeFormView", angularDataService, navigationService, programCodeDomain, messageDialogBoxService, tipSharedService, router);
        this.programCodeFormViewService = programCodeFormViewService;
        this.domain = programCodeDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit() {
        super.onInit();

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }
        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":        this.userData.businessUnit,
                "appliesToFracas":     "F",
                "useAutogenTraceInRi": "F",
                "useProgramMrbAppr":   "F",
            };
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'VALIDATE_SAVE_DATA', () => {
            if (this.record.programCode && this.record.programCode != "") {
                this.domain.dispatchEvent("SAVE_DATA", {record: this.record});
            } else {
                let warningMessage = this.getVariMessage("ENTER_PROGRAM_CODE");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        })

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record = [];
            this.record = {
                "businessUnit":        this.userData.businessUnit,
                "appliesToFracas":     "F",
                "useAutogenTraceInRi": "F",
                "useProgramMrbAppr":   "F",
            };
        })

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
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
