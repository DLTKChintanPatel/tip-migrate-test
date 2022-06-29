// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { MdTaskCodeFormViewService } from './mdTaskCodeFormView.service';
import { MdTaskCodeDomain } from '../mdTaskCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';

@Component({
    selector: 'md-task-code-form-view',
    templateUrl: './mdTaskCodeFormView.html'
})
export class MdTaskCodeFormView extends BaseComponentController implements OnInit, OnDestroy {
    mdTaskCodeFormViewService: MdTaskCodeFormViewService;
    dataService: DataService;
    domain: MdTaskCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newMdTaskCodeRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(mdTaskCodeFormViewService: MdTaskCodeFormViewService, dataService: DataService,
        mdTaskCodeDomain: MdTaskCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("mdTaskCodeFormView", dataService, uiRouter, mdTaskCodeDomain, rootScope)

        this.mdTaskCodeFormViewService = mdTaskCodeFormViewService;
        this.domain = mdTaskCodeDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.taskCode) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_TASK_CODE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_TASK_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_TASK_CODE_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    saveData() {
        // if (this.validationCheck()) {
        //     return;
        // }
        // // Add your save data logic here

        // // use following methods to update/push data in grid and change record after saving
        // this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record);
        // this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
        // this.domain.clearFlags();
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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

    getDate(date: Date) : string | null {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    appliesToAPQChanged() {
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.domain.recordEdited = true;
        this.record.riskAssesmentRequired = this.record.appliesToAPQ ? this.record.riskAssesmentRequired : false;
        this.record.alwScheduleStatImpactApq = this.record.appliesToAPQ ? this.record.alwScheduleStatImpactApq : false;
        this.record.taskApprovalRequired = this.record.appliesToAPQ ? this.record.taskApprovalRequired : false;
    }

    appliesToCMChanged() {
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    disableTaskCompletion() {
        return this.domain.viewOnly || !this.record.appliesToDM;
    }

    headerChanged() {
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.record.riskAssesmentRequired = this.record.header ? false : this.record.riskAssesmentRequired ;
        this.record.taskApprovalRequired = this.record.header ? false : this.record.taskApprovalRequired ;
    }
}
