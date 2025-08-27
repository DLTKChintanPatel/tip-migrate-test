// LINT_TAG 449ACBDD62492911E5AFAB5323E8847E2840CF3CE63EF29C9385168D3BB865D8
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {ProductSubgroupCommonController} from "../productSubgroupCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ProductSubgroupDomain} from "../productSubgroup.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ProductSubgroupFormViewService} from "./productSubgroupFormView.service";
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'product-subgroup-form-view',
    templateUrl: './productSubgroupFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})

export class ProductSubgroupFormView extends ProductSubgroupCommonController implements OnInit, OnDestroy{
    productSubgroupFormViewService: ProductSubgroupFormViewService;
    angularDataService: AngularDataService;
    domain: ProductSubgroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;
    constructor(productSubgroupFormViewService: ProductSubgroupFormViewService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, productSubgroupDomain: ProductSubgroupDomain, messageDialogBoxService: MessageDialogBoxService) {
        super('productSubgroupFormView', angularDataService, navigationService, productSubgroupDomain, messageDialogBoxService, tipSharedService);

        this.productSubgroupFormViewService = productSubgroupFormViewService;
        this.domain = productSubgroupDomain;
        this.angularDataService = angularDataService;
        this.navigationService = navigationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
        this.record = {};

    }

    ngOnInit() {
        super.onInit();

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }
        if (this.domain.recordEdited) {
            this.record.rstatus = "A";
            this.record.businessUnit = this.userData.businessUnit;
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'VALIDATE_SAVE_DATA', () => {
            if (this.record.productSubgroup && this.record.productSubgroup != "") {
                this.domain.dispatchEvent("SAVE_DATA", {record: this.record});
            } else {
                let warningMessage = this.getVariMessage("ENTER_PRODUCT_SUBGROUP");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        })

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record = [];
            this.record = {
                "rstatus":      "A",
                "businessUnit": this.userData.businessUnit,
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
