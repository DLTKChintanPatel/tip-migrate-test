'use strict';
import {ExportClassificationCommonController} from "../exportClassificationCommon.controller";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ExportClassificationDomain} from "../exportClassification.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ExportClassificationFormViewService} from "./exportClassificationFormView.service";
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

@Component({
    selector: 'export-classification-form-view',
    templateUrl: './exportClassificationFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        CapitalizeDirective,
        TipTrimSpaceModule
    ]
})

export class ExportClassificationFormView extends ExportClassificationCommonController implements OnInit, OnDestroy{
    exportClassificationFormViewService: ExportClassificationFormViewService;
    angularDataService: AngularDataService;
    domain: ExportClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;
    constructor(exportClassificationFormViewService: ExportClassificationFormViewService,angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, exportClassificationDomain: ExportClassificationDomain, messageDialogBoxService: MessageDialogBoxService, router: Router) {
        super("exportClassificationFormView", angularDataService, navigationService, exportClassificationDomain, messageDialogBoxService, tipSharedService, router);

        this.exportClassificationFormViewService = exportClassificationFormViewService;
        this.domain = exportClassificationDomain;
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
                "businessUnit":        this.userData.businessUnit
            };
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'VALIDATE_SAVE_DATA', () => {
            if (this.record.exportClassification && this.record.exportClassification != "") {
                this.domain.dispatchEvent("SAVE_DATA", {record: this.record});
            } else {
                let warningMessage = this.getVariMessage("ENTER_EXPORT_CLASSIFICATION");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        })

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record = [];
            this.record = {
                "businessUnit":        this.userData.businessUnit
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
