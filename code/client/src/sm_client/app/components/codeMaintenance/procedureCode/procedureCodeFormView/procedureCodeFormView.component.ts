import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProcedureCodeFormViewService } from './procedureCodeFormView.service';
import { ProcedureCodeDomain } from '../procedureCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
@Component({
    selector: 'procedure-code-form-view',
    templateUrl: './procedureCodeFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    DxCheckBoxModule,
    CapitalizeDirective,
    TipTrueFalseValueDirective
  ]
})
export class ProcedureCodeFormView extends BaseComponentController implements OnInit, OnDestroy {
    procedureCodeFormViewService: ProcedureCodeFormViewService;
    angularDataService: AngularDataService;
    domain: ProcedureCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newProcedureCodeRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(procedureCodeFormViewService: ProcedureCodeFormViewService, angularDataService: AngularDataService,
        procedureCodeDomain: ProcedureCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("procedureCodeFormView", angularDataService, navigationService, procedureCodeDomain, tipSharedService, router);

        this.procedureCodeFormViewService = procedureCodeFormViewService;
        this.domain = procedureCodeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        if(!this.domain.currentSelectedRecord) {
            this.domain.currentSelectedRecord = {};
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.commRefNum || !this.record.commRefNum.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_PROCEDURE_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#commRefNum').focus();
            });
            return false;
        } 
        return true;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }

        let params = {
            "isNew":                this.domain.newRecord,
            "businessUnit":         this.userData.businessUnit,
            "commRefNum":           this.record.commRefNum,
            "commDesc":             this.record.commDesc,
            "status":               "A",
            "appliesToCalibration": this.record.appliesToCalibration == 'T' ? 'T' : 'F',
            "appliesToPm":          this.record.appliesToPm == 'T' ? 'T' : 'F',

        };

        this.procedureCodeFormViewService.saveUpdateProcedureCode(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].PROCEDURE_CODE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#commRefNum').focus();
                });
            } else if (data) {
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(data, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(data);
                this.domain.clearFlags();
            }
        });
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
         return item.commRefNum == record.commRefNum;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || 
        record.status == 'I' || record.businessUnit != this.userData.businessUnit;
    }
}
