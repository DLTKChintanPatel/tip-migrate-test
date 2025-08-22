// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApqEscalationFormViewService } from './apqEscalationFormView.service';
import { ApqEscalationDomain } from '../apqEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { ApqRecord } from 'src/sm_client/app/common/dataservice/domain/apqRecord.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'apq-escalation-form-view',
    templateUrl: './apqEscalationFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    LoginIdFindFormModule,
    TipDateFieldModule,
    FormsModule,
    CodeMaintenanceFormViewComponent,
    DateFieldComponent,
    InfoDrillDownComponent,
    LoginIdFindFormComponent
  ]
})
export class ApqEscalationFormView extends BaseComponentController implements OnInit, OnDestroy {
    apqEscalationFormViewService: ApqEscalationFormViewService;
    angularDataService: AngularDataService;
    domain: ApqEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newApqEscalationRecord: any;
    record: ApqRecord;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrillDown: TipInfoDrilldownComponent;

    constructor(apqEscalationFormViewService: ApqEscalationFormViewService, angularDataService: AngularDataService,
        apqEscalationDomain: ApqEscalationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("apqEscalationFormView", angularDataService, navigationService, apqEscalationDomain, tipSharedService);

        this.apqEscalationFormViewService = apqEscalationFormViewService;
        this.domain = apqEscalationDomain;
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
       this.validateEscalationId().then((isResolved: boolean) => {
          if(isResolved) {
            this.record.nextEscDate =  dateToFrmtDate(this.record.nextEscDate);
            let params = {
                "apqRecord":      this.record,
                "apqType":        this.domain.queriedData.apqType ? this.domain.queriedData.apqType : null,
                "apqNumber":      this.domain.queriedData.apqNumber ? this.domain.queriedData.apqNumber : null,
                "nextEscDate":    this.domain.queriedData.nextEscDate ? dateToFrmtDate(this.domain.queriedData.nextEscDate) : null,
                "businessUnit":   this.userData.businessUnit,
                "selectedStatus": this.domain.queriedData.selectedStatus,
            };
            this.apqEscalationFormViewService.saveApqEscalationData(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('saveApqEscalationData: ', data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                         this.domain.setOriginalGridData(data.apqList);
                         this.domain.setCurrentGridResults(data.apqList);
                         this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                         this.domain.clearFlags()
                    }
                });
          }
        });
    }

    openLoginIdFindForm() {
      if(!this.readOnly){
        this.loginIdFindFormComponent.showFindForm();
      }
    
    }

    loginIdFindResultGridClickOK(data) {
        if (data && data.length > 0 && data[0] && data[0].loginId) {
            this.record.lastEscLoginid = data[0].loginId;
            this.codeMaintenanceFormViewComponent.valueChanged();
        }
    }
   
    setNextEscDate(date) {
        this.record.nextEscDate = date;
        this.codeMaintenanceFormViewComponent.valueChanged();

    }

    validateEscalationId() {
        return new Promise<boolean>((resolve) => {
            if (this.domain.isRecordEdited() && this.record.lastEscLoginid) {
                let params = {
                    "loginId":      this.record.lastEscLoginid,
                    "businessUnit": this.userData.businessUnit
                };
                this.apqEscalationFormViewService.validateAssignToData( params ).subscribe( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            let warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                            resolve(false);
                        }
                    } else {
                        resolve(true);
                    }
                } );
            } else {
                   resolve(true);
            }
        })
    }

    drilldownEscalationId () {
        this.infoDrillDown.viewInfoDrilldown( this.record.lastEscLoginid, this.vari[0].LAST_ESC_ID, INFO_DRILLDOWN_TYPE.ASSIGNTO );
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

    recordChanged(record: ApqRecord) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
