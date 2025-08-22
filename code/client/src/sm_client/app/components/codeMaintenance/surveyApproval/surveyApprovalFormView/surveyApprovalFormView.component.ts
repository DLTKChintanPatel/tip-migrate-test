// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SurveyApprovalFormViewService } from './surveyApprovalFormView.service';
import { SurveyApprovalDomain } from '../surveyApproval.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import {CodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeUpdateRequestDTO.model";
import {CodeCreateRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeCreateRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'survey-approval-form-view',
    templateUrl: './surveyApprovalFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class SurveyApprovalFormView extends BaseComponentController implements OnInit, OnDestroy {
    surveyApprovalFormViewService: SurveyApprovalFormViewService;
    angularDataService: AngularDataService;
    domain: SurveyApprovalDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newSurveyApprovalRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(surveyApprovalFormViewService: SurveyApprovalFormViewService, angularDataService: AngularDataService,
        surveyApprovalDomain: SurveyApprovalDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("surveyApprovalFormView", angularDataService, navigationService, surveyApprovalDomain, tipSharedService);

        this.surveyApprovalFormViewService = surveyApprovalFormViewService;
        this.domain = surveyApprovalDomain;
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
        if (!this.record.appClass && this.record.appClass != "") {
            let warningMessage = this.vari[0].ENTER_SURVEY_APPROVAL;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        if (!this.domain.newRecord) {
            this.updateRecord()
        } else {
            this.createRecord();
        }
    }

    createRecord() {
        let params : CodeCreateRequestDTO = {
            "code":                 this.record.appClass,
            "description":          this.record.appDescription,
            "businessUnit":         this.record.businessUnit
        };

        this.surveyApprovalFormViewService.createSurveyApprovalClass( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateSurveyApproval: ', data );
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].SURVEY_APPROVAL_CLASS);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    let gAppClassRecord = data.gAppClass;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(gAppClassRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(gAppClassRecord);
                    this.domain.clearFlags();
                }
            } );
    }

    updateRecord() {
        let params : CodeUpdateRequestDTO = {
            "code":                 this.record.appClass,
            "description":          this.record.appDescription,
            "isDescriptionChanged": true,
            "businessUnit":         this.record.businessUnit
        };

        this.surveyApprovalFormViewService.updateSurveyApprovalClass( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdatesurveyApproval: ', data );
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].SURVEY_APPROVAL_CLASS);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    let gAppClassRecord = data.gAppClass;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(gAppClassRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(gAppClassRecord);
                    this.domain.clearFlags();
                }
            } );
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.appClass == record.appClass;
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
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    isSurveyApprovalFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || this.domain.newRecord != true;
    }

    isDescFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || (!this.domain.isBuIndependent()
            && !this.domain.isNewRecord() && this.record.businessUnit != this.userData.businessUnit)
    }
}
