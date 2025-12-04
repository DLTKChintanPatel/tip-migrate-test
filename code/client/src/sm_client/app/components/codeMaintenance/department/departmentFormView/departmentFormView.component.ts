'use strict';
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {DepartmentCommonController} from "../departmentCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {DepartmentDomain} from "../department.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {DepartmentFormViewService} from "./departmentFormView.service";
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";
@Component({
    selector: 'department-form-view',
    templateUrl: './departmentFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        CapitalizeDirective,
        TipTrueFalseValueDirective,
        TipTrimSpaceModule
    ]
})
export class DepartmentFormView extends DepartmentCommonController implements OnInit, OnDestroy{
    departmentFormViewService: DepartmentFormViewService;
    angularDataService: AngularDataService;
    domain: DepartmentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;
    constructor(departmentFormViewService: DepartmentFormViewService, angularDataService: AngularDataService, navigationService: NavigationService,
                tipSharedService: TipSharedService, departmentDomain: DepartmentDomain, messageDialogBoxService: MessageDialogBoxService, router: Router) {
        super("departmentformview", angularDataService, navigationService, departmentDomain, messageDialogBoxService, tipSharedService, router);
        this.departmentFormViewService = departmentFormViewService;
        this.domain = departmentDomain;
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
                "businessUnit":      this.userData.businessUnit,
                "appliesToDmViewer": "F"
            };
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'VALIDATE_SAVE_DATA', () => {
            if (!this.validationCheck()) {
                this.domain.dispatchEvent("SAVE_DATA", {record: this.record});
            }
        })

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record = [];
            this.record = {
                "businessUnit":      this.userData.businessUnit,
                "appliesToDmViewer": "F"
            };
        })

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })
    }
    ngOnDestroy() {
        super.onDestroy();
    }

    validationCheck() {
        if ( !this.record.deptNumber ) {
            let warningMessage = this.vari[0].ENTER_DEPARTMENT_NUMBER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        } else if ( !this.record.deptCode ) {
            let warningMessage = this.vari[0].ENTER_DEPARTMENT_CODE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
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
