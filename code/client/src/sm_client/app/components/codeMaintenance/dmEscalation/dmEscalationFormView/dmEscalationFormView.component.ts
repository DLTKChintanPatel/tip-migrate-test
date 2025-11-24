import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DmEscalationFormViewService } from './dmEscalationFormView.service';
import { DmEscalationDomain } from '../dmEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX, INFO_DRILLDOWN_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { DmDocument } from 'src/sm_client/app/common/dataservice/domain/dmDocument.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'dm-escalation-form-view',
    templateUrl: './dmEscalationFormView.html',
    standalone: true,
    imports: [
    CommonModule,
    GenericCodeMaintenanceFormViewComponent,
    LoginIdFindFormModule,
    TipDateFieldModule,
    FormsModule,
    LoginIdFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipInfoDrilldownComponent,
    TipAttributeDirectivesModule
  ]
})
export class DmEscalationFormView extends BaseComponentController implements OnInit, OnDestroy {
    dmEscalationFormViewService: DmEscalationFormViewService;
    angularDataService: AngularDataService;
    domain: DmEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newDmEscalationRecord: any;
    record: DmDocument;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;

    constructor(dmEscalationFormViewService: DmEscalationFormViewService, angularDataService: AngularDataService,
        dmEscalationDomain: DmEscalationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dmEscalationFormView", angularDataService, navigationService, dmEscalationDomain, tipSharedService, router);

        this.dmEscalationFormViewService = dmEscalationFormViewService;
        this.domain = dmEscalationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    saveData() {
        this.validateEscalationId().then((resolved: boolean) => {
            if(resolved) {
                this.record.nextEscDate = dateToFrmtDate(this.record.nextEscDate);
                let params = {
                    "dmDocument":   this.record,
                    "businessUnit": this.userData.businessUnit
                };

                this.dmEscalationFormViewService.updateRecord(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.record = data.dmDocument;
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                        this.domain.clearFlags();
                    }
                });
            }
        });
    }

    filterBy(record: DmDocument, item: DmDocument) {
        return item.dmsn == record.dmsn;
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

    recordChanged(record: DmDocument) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || this.record.businessUnit != this.userData.businessUnit;
    }

    drilldownEscalationId() {
        // TODO: Fix hlog usage - $log.info("drilldownEscalationId");
         this.infoDrilldown.viewInfoDrilldown(this.record.lastEscLoginid, this.vari[0].LAST_ESC_ID, INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    findEscalationId() {
        if (!this.readOnly) {
            this.loginIdFindFormComponent.showFindForm();
        }
    }

    loginIdFindFormOkClicked(rows: LoginIdFindFormEvent) {
        this.record.lastEscLoginid = rows[0].loginId;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    validateEscalationId() {
        return new Promise<boolean>((resolve) => {
            if (this.domain.isRecordEdited() && this.record.lastEscLoginid) {
                let params = {
                    "loginId":      this.record.lastEscLoginid,
                    "businessUnit": this.userData.businessUnit
                };
                this.dmEscalationFormViewService.validateAssignToData( params )
                    .subscribe( data =>{
                        if ( data.message ) {
                            if ( data.message.includes( "INVALID" ) ) {
                                let warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                resolve(false);
                            }
                        } else {
                            resolve(true);
                        }
                    } );
            } else {
                resolve(true);
            }
        });
    }
}
