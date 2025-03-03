// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { RskEscalationFormViewService } from './rskEscalationFormView.service';
import { RskEscalationDomain } from '../rskEscalation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../../../common/enums-angular';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { SaveRskEscalationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveRskEscalationDataRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';

import { dateToFrmtDate, validateDateYear } from 'src/sm_client/app/utils/dateUtils';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';

@Component({
    selector: 'rsk-escalation-form-view',
    templateUrl: './rskEscalationFormView.html'
})
export class RskEscalationFormView extends BaseComponentController implements OnInit, OnDestroy {
    rskEscalationFormViewService: RskEscalationFormViewService;
    angularDataService: AngularDataService;
    domain: RskEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newRskEscalationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;

    constructor(rskEscalationFormViewService: RskEscalationFormViewService, angularDataService: AngularDataService,
        rskEscalationDomain: RskEscalationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("rskEscalationFormView", angularDataService, uiRouter, rskEscalationDomain, tipSharedService);

        this.rskEscalationFormViewService = rskEscalationFormViewService;
        this.domain = rskEscalationDomain;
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

    validationCheck() {
        // Validate date format for Next Escalation Date field using shared validation function
        if (this.record.nextEscDateObject) {
            const validation = validateDateYear(this.record.nextEscDateObject);
            if (!validation.isValid) {
                let warningMessage = this.vari[0]['INVALID_DATE_YEAR'] ? 
                    this.vari[0]['INVALID_DATE_YEAR'] : 
                    validation.errorMessage;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        
        return true;
    }

    saveData() {
        this.record.nextEscDate = dateToFrmtDate(this.record.nextEscDateObject);
        let deffered = $.Deferred();
        this.validateEscalationId(deffered);
        deffered.then(() => {
            if (this.validationCheck()) {
                let params : SaveRskEscalationDataRequestDTO = {
                    rskRecord:      {
                        ...this.record
                    },
                    rskType:        this.domain.queryData.rskType ? this.domain.queryData.rskType : null,
                    rskNumber:      this.domain.queryData.rskNumber ? this.domain.queryData.rskNumber : null,
                    nextEscDate:    this.record.nextEscDate ? dateToFrmtDate(this.record.nextEscDate) : null,
                    businessUnit:   this.userData.businessUnit,
                    selectedStatus: this.domain.queryData.selectedStatus,
                };
                this.rskEscalationFormViewService.saveRskEscalationData(params)
                    .subscribe(data => {
                        if (data.message) {
                            let warningMessage = data.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.record.nextEscDateObject = this.record.nextEscDate ? new Date(this.record.nextEscDate) : null;
                            this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                            this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                            this.domain.clearFlags();
                        }
                    });
            }
        });
    }

    validateEscalationId(deffered) {
        if (this.domain.isRecordEdited() && this.record.lastEscLoginid) {
            let params : NcBaseDTO = {
                loginId:      this.record.lastEscLoginid,
                businessUnit: this.userData.businessUnit
            };
            this.rskEscalationFormViewService.validateAssignToData( params ).subscribe( data =>{
                if ( data.message ) {
                    if ( data.message.includes( "INVALID" ) ) {
                        let warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        deffered.reject();
                    }
                } else {
                    deffered.resolve();
                }
            } );
        } else {
            deffered.resolve();
        }
    }


    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.rskRecordPk == record.rskRecordPk;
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    drilldownEscalationId () {
        this.infoDrilldown.viewInfoDrilldown( this.record.lastEscLoginid, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    openLoginIdFindForm() {
        this.loginIdFindFormComponent.showFindForm()
    }

    loginIdFindFormClickOk(data) {
        this.record.lastEscLoginid = data[0].loginId;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }
}
