// LINT_TAG 6E0BE7B0B98E9144F3BB063C5A5AA8B73DD011C0B2D5CFEA290984970F688C07
'use strict';
import $log from 'hlog';
import { Component, OnInit, OnDestroy, Inject } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from "../../../../common/dataservice/dataService";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import PartGroupDomain from "../partGroup.domain";
import { PartGroupCommonController } from "../partGroupCommon.controller";
import lodash from 'lodash'
import { PartGroupFormViewService } from "./partGroupFormView.service";
import { MESSAGE_DIALOG_BOX } from "../../../common/enums-angular";

@Component({
    selector: 'part-group-form-view',
    templateUrl: './partGroupFormView.html',
})

export class PartGroupFormView extends PartGroupCommonController implements OnInit, OnDestroy {
    partGroupFormViewService: PartGroupFormViewService;
    dataService: DataService;
    domain: PartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    record: any;
    warningMessOkClickAction: any;
    constructor(partGroupFormViewService: PartGroupFormViewService, dataService: DataService,
        partGroupDomain: PartGroupDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
            super('partGroupFormView', dataService, uiRouter, partGroupDomain, tipSharedService);

            this.partGroupFormViewService = partGroupFormViewService;
            this.dataService = dataService;
            this.domain = partGroupDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.uiRouter = uiRouter;
            this.vari = this.dataService.languageObject;

            this.record = {};
            if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
                this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            }

            if (this.domain.newRecord) {
                this.domain.recordEdited = true;
            }

            if (this.domain.recordEdited) {
                this.record = {
                    "businessUnit": this.userData.businessUnit
                };
            }
        }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });
        
        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (this.record.partGroup && this.record.partGroup != "") {
                // this.saveData(this.record); //IN PARENT
            } else {
                this.warningMessage = this.vari[0].ENTER_PART_GROUP;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#partGroup').focus();
                    }, 500);
                };
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });
        
        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });
        
        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record = [];
            this.record = {
                "businessUnit": this.userData.businessUnit
            };
            this.domain.recordEdited = true;
        });
        
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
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
