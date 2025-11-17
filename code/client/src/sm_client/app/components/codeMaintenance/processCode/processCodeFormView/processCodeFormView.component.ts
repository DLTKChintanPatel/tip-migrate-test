'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import * as lodash from 'lodash';
import {ProcessCodeDomain} from "../processCode.domain";
import { ProcessCodeCommonController } from "../processCodeCommon.controller";
import { ProcessCodeFormViewService } from "./processCodeFormView.service";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'process-code-form-view',
    templateUrl: './processCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class ProcessCodeFormView extends ProcessCodeCommonController implements OnInit, OnDestroy {
    processCodeFormViewService: ProcessCodeFormViewService;
    angularDataService: AngularDataService;
    domain: ProcessCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;
    warningMessOkClickAction = null;
    constructor(processCodeFormViewService: ProcessCodeFormViewService, angularDataService: AngularDataService,
        processCodeDomain: ProcessCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router){
        super("processCodeFormViewService", angularDataService, navigationService, processCodeDomain, tipSharedService, router);
    
        this.processCodeFormViewService = processCodeFormViewService;
        this.angularDataService = angularDataService;
        this.domain = processCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.warningMessOkClickAction = null;
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                businessUnit: this.userData.businessUnit,
                appliesToAm:  'F',
                appliesToIp:  'F',
                appliesToRi:  'F',
                appliesToNc:  'F',
                appliesToCa:  'F',
                appliesToDm:  'F',
                appliesToSr:  'F',
                appliesToNcCreate: "F",
                appliesToNcIdent:  "F",
                customerApproval:  "N/A",
            };
        }
    }

    saveData(record) {
        let params = {
            "isNew":          this.domain.newRecord,
            "processRecord":  record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.processCodeFormViewService.saveUpdateProcessCode( params )
            .subscribe( data => {
                if (data?.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    if(warningMessage.includes("%1%")) {
                        warningMessage = warningMessage.replace("%1%", this.vari[0].PROCESS_CODE);
                    }
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let processRecord = data?.processRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(processRecord);
                        this.domain.gridDataResults.push(processRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, processRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = processRecord;
                    }
                    this.domain.currentSelectedRecord = processRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (this.record.processCode && this.record.processCode != "") {
                this.saveData(this.record);
            } else {
                this.warningMessage = this.vari[0].ENTER_PROCESS_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#processcode').focus();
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
                businessUnit:      this.userData.businessUnit,
                appliesToAm:       "F",
                appliesToCa:       "F",
                appliesToIp:       "F",
                appliesToNcCreate: "F",
                appliesToNcIdent:  "F",
                appliesToSr:       "F",
                customerApproval:  "N/A",
            };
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
