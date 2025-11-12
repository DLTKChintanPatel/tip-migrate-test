import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FmeEscalationFormViewService } from './fmeEscalationFormView.service';
import { FmeEscalationDomain } from '../fmeEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX, INFO_DRILLDOWN_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { FmeRecord } from 'src/sm_client/app/common/dataservice/domain/fmeRecord.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'fme-escalation-form-view',
    templateUrl: './fmeEscalationFormView.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewComponent,
    LoginIdFindFormModule,
    TipDateFieldModule,
    LoginIdFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipInfoDrilldownComponent
  ]
})
export class FmeEscalationFormView extends BaseComponentController implements OnInit, OnDestroy {
    fmeEscalationFormViewService: FmeEscalationFormViewService;
    angularDataService: AngularDataService;
    domain: FmeEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    newFmeEscalationRecord: any;
    record: FmeRecord;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;

    constructor(fmeEscalationFormViewService: FmeEscalationFormViewService, angularDataService: AngularDataService,
        fmeEscalationDomain: FmeEscalationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("fmeEscalationFormView", angularDataService, navigationService, fmeEscalationDomain, tipSharedService, router);

        this.fmeEscalationFormViewService = fmeEscalationFormViewService;
        this.domain = fmeEscalationDomain;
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
        this.validateEscalationId().then(success => {
            if (success) {
                this.validateNextEscDate().then(success => {
                    if (success) {
                        this.record.nextEscDate =  dateToFrmtDate(this.record.nextEscDate);
                        let params = {
                            "fmeRecord":      this.record,
                            "fmeType":        this.domain.queriedData.fmeType ? this.domain.queriedData.fmeType : null,
                            "fmeNumber":      this.domain.queriedData.fmeNumber ? this.domain.queriedData.fmeNumber : null,
                            "nextEscDate":    this.domain.queriedData.nextEscDate ? dateToFrmtDate(this.domain.queryData.nextEscDate) : null,
                            "businessUnit":   this.userData.businessUnit,
                            "selectedStatus": this.domain.queriedData.selectedStatus,
                        };
                        this.fmeEscalationFormViewService.saveFmeEscalationData(params).subscribe(data => {
                            // TODO: Fix hlog usage - $log.info('saveFmeEscalationData: ', data);
                            if (data.message) {
                                let warningMessage = data.message;
                                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                            } else {
                                let newRecord = data.fmeList ? data.fmeList.find(item => item.fmenumber == this.domain.currentSelectedRecord.fmenumber) : null;
                                if (newRecord) {
                                    this.record = newRecord;
                                }
                                this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                                this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                                this.domain.clearFlags();
                            }
                        });
                    }
                });
            }
        });
       
    }

    filterBy(record: FmeRecord, item: FmeRecord) {
        return item.fmenumber == record.fmenumber;
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || this.record.businessUnit != this.userData.businessUnit;
    }

      //Find Form Start

      openLoginIdFindForm() {
      if(this.readOnly) return;
      this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(data) {
        if (data && data.length > 0 && data[0] && data[0].loginId) {
            this.record.lastEscLoginid = data[0].loginId;
            this.codeMaintenanceFormViewComponent.valueChanged();
        }
    }
    //Find Form End

    validateEscalationId() {
        return new Promise((resolve, reject) => {
            if (this.domain.isRecordEdited() && this.record.lastEscLoginid) {
                let params = {
                    "loginId":      this.record.lastEscLoginid,
                    "businessUnit": this.userData.businessUnit
                };
                this.fmeEscalationFormViewService.validateAssignToData( params ).subscribe( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            this.messageDialogBoxService.show(this.getVariMessage('ENTER_VALID_LOGINID'), MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    $('#lastEscLoginid').focus();
                                    resolve(false);
                                }, 100);
                            });
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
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

    validateNextEscDate () {
        return new Promise((resolve, reject) => {
            if (!this.record.nextEscDate) {
                this.messageDialogBoxService.show(this.getVariMessage('INVALID_DATE_ENTERED'), MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => {
                        $('#nextEscDate').focus();
                        resolve(false);
                    }, 100);
                });
                return;
            }
            resolve(true);
        });
    }

    drilldownEscalationId () {
        this.infoDrilldown.viewInfoDrilldown( this.record.lastEscLoginid, this.vari[0].LAST_ESC_ID, INFO_DRILLDOWN_TYPE.ASSIGNTO );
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

}
