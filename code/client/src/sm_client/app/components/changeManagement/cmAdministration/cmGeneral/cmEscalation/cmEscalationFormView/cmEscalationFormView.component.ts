import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CmEscalationFormViewService } from './cmEscalationFormView.service';
import { CmEscalationDomain } from '../cmEscalation.domain';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController, { StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { CmRecord } from 'src/sm_client/app/common/dataservice/domain/CmRecord.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';
import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'cm-escalation-form-view',
    templateUrl: './cmEscalationFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule,
        TipLoginIdFindFormModule,
        TipDateFieldModule
    ],
    
})
export class CmEscalationFormView extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: CmEscalationDomain;
    navigationService: NavigationService;
    record: CmRecord;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;

    constructor(private cmEscalationFormViewService: CmEscalationFormViewService, angularDataService: AngularDataService,
        cmEscalationDomain: CmEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("cmEscalationFormView", angularDataService, navigationService, cmEscalationDomain, tipSharedService)

        this.domain = cmEscalationDomain;
        this.angularDataService = angularDataService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validateEscalationId() {
        return new Promise<boolean>((resolve) => {
            if (this.domain.isRecordEdited() && this.record.lastEscLoginid) {
                let params = {
                    "loginId":      this.record.lastEscLoginid,
                    "businessUnit": this.userData.businessUnit
                };
                this.cmEscalationFormViewService.validateAssignToData( params )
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

    saveData() {
        this.validateEscalationId()
            .then((isResolved: boolean) => {
                if (isResolved) {
                    this.record.nextEscDate =  dateToFrmtDate(this.record.nextEscDate);
                    let params = {
                        "cmRecord":      this.record,
                        "cmType":        this.domain.queryData.cmType ? this.domain.queryData.cmType : null,
                        "cmNumber":      this.domain.queryData.cmNumber ? this.domain.queryData.cmNumber : null,
                        "nextEscDate":    this.domain.queryData.nextEscDate ? dateToFrmtDate(this.domain.queryData.nextEscDate) : null,
                        "businessUnit":   this.userData.businessUnit,
                        "selectedStatus": this.domain.queryData.selectedStatus,
                    };

                    this.cmEscalationFormViewService.saveCmEscalationData(params)
                        .subscribe(data => {
                            // TODO: Fix hlog usage - $log.info('saveUpdateCmEscalation: ', data);
                            if (data.message) {
                                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                warningMessage = warningMessage.replace("%1%", this.vari[0].CM_ESCALATION);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                                this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                                this.domain.clearFlags();
                            }
                        });
                }
            });
    }

    getCurrentDate(): string {
        let currentDate = new Date();
        return dateToFrmtDate(currentDate);
    }
    
    filterBy(record: CmRecord, item: CmRecord) {
        return item.cmnumber == record.cmnumber;
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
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

    recordChanged(record: CmRecord) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    disableInput() {
        return this.domain.viewOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    openLoginIdFindForm() {
        this.loginIdFindFormComponent.showFindForm();
     }

     findFormOkClicked(rows) {
      this.record.lastEscLoginid = rows[0].loginId;
      this.codeMaintenanceFormViewComponent.valueChanged();
     }

     drilldownEscalationId () {
        this.infoDrilldown.viewInfoDrilldown( this.record.lastEscLoginid, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }
}
