import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { NcEscalationFormViewService } from './ncEscalationFormView.service';
import { NcEscalationDomain } from '../ncEscalation.domain';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController, { StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateYyyyMmDd, validateDateYear } from 'src/sm_client/app/utils/dateUtils';

@Component({
    selector: 'nc-escalation-form-view',
    templateUrl: './ncEscalationFormView.html'
})
export class NcEscalationFormView extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: NcEscalationDomain;
    uiRouter: UIRouter;
    record: Nonconform;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;

    constructor(private ncEscalationFormViewService: NcEscalationFormViewService, angularDataService: AngularDataService,
        ncEscalationDomain: NcEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("ncEscalationFormView", angularDataService, uiRouter, ncEscalationDomain, tipSharedService)

        this.domain = ncEscalationDomain;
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
                this.ncEscalationFormViewService.validateAssignToData( params )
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
                    // Validate date format for Next Escalation Date field using shared validation function
                    if (this.record.nextEscDate) {
                        const validation = validateDateYear(this.record.nextEscDate);
                        if (!validation.isValid) {
                            let warningMessage = this.vari[0]['INVALID_DATE_YEAR'] ? 
                                this.vari[0]['INVALID_DATE_YEAR'] : 
                                validation.errorMessage;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            return;
                        }
                    }
                    
                    this.record.whoModified = this.userData.loginId;
                    this.record.dateModified = dateToFrmtDateDetailed(this.getCurrentDate());
                    this.record.nextEscDate =  dateToFrmtDate(this.record.nextEscDate);
                    let params = {
                        "nonconform":       this.record,
                        "businessUnit":     this.userData.businessUnit,
                        "selectedNcStatus": this.domain.queryData.selectedStatus,
                    };

                    this.ncEscalationFormViewService.saveEscalationData(params)
                        .subscribe(data => {
                            $log.info('saveUpdateNcEscalation: ', data);
                            if (data.message) {
                                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                warningMessage = warningMessage.replace("%1%", this.vari[0].NC_ESCALATION);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.record.nextEscDate = dateToFrmtDateYyyyMmDd(this.record.nextEscDate);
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
    
    filterBy(record: Nonconform, item: Nonconform) {
        return item.ncnumber == record.ncnumber;
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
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

    recordChanged(record: Nonconform) {
        this.record = record;
        this.record.nextEscDate = dateToFrmtDateYyyyMmDd(this.record.nextEscDate);
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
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
