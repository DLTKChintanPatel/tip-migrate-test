// LINT_TAG 2A5B73BADA0F7A4206CE34AD51FC7AF4926E01CA780403D88544438125B5659B
'use strict';
import $log from 'hlog';
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import {ComplaintCodeCommonController} from "../complaintCodeCommon.controller";
import DataService from "../../../../common/dataservice/dataService";
import {ComplaintCodeDomain} from "../complaintCode.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import {ComplaintCodeFormViewService} from "./complaintCodeFormView.service";
import lodash from "lodash";
import {ComplaintCodeService} from "../complaintCode.service";
@Component({
    selector: 'complaint-code-form-view',
    templateUrl: './complaintCodeFormView.html',
})

export class ComplaintCodeFormView extends ComplaintCodeCommonController implements OnInit, OnDestroy{
    complaintCodeFormViewService: ComplaintCodeFormViewService;
    dataService: DataService;
    domain: ComplaintCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    record: any;
    constructor(complaintCodeService: ComplaintCodeService, complaintCodeFormViewService: ComplaintCodeFormViewService, dataService: DataService,uiRouter : UIRouter,
                @Inject('$rootScope') rootScope: any, complaintCodeDomain: ComplaintCodeDomain, messageDialogBoxService: MessageDialogBoxService) {
        super(complaintCodeService, dataService, uiRouter, complaintCodeDomain, rootScope, messageDialogBoxService);
        this.complaintCodeFormViewService = complaintCodeFormViewService;
        this.domain = complaintCodeDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
        }

    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (this.record.complaintCode && this.record.complaintCode != "") {
                this.saveData(this.record);
            } else {
                let warningMessage = this.vari[0].ENTER_COMPLAINT_CODE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        })

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record = [];
            this.record = {
                "businessUnit": this.userData.businessUnit,
            };
        })

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })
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
