// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmSkillClassificationFormViewService } from './tmSkillClassificationFormView.service';
import { TmSkillClassificationDomain } from '../tmSkillClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
// import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import * as lodash from 'lodash';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { GInspSkillClass } from 'src/sm_client/app/common/dataservice/domain/gInspSkillClass.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'tm-skill-classification-form-view',
    templateUrl: './tmSkillClassificationFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class TmSkillClassificationFormView extends BaseComponentController implements OnInit, OnDestroy {
    tmSkillClassificationFormViewService: TmSkillClassificationFormViewService;
    angularDataService: AngularDataService;
    domain: TmSkillClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newTmSkillClassificationRecord: any;
    record: GInspSkillClass;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(tmSkillClassificationFormViewService: TmSkillClassificationFormViewService, angularDataService: AngularDataService,
        tmSkillClassificationDomain: TmSkillClassificationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("tmSkillClassificationFormView", angularDataService, navigationService, tmSkillClassificationDomain, tipSharedService)

        this.tmSkillClassificationFormViewService = tmSkillClassificationFormViewService;
        this.domain = tmSkillClassificationDomain;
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
        if (!this.record.skillClass || !this.record.skillClass.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_SKILL_CLASSIFICATION, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#skillClass').focus();
            });
            return true;
        }
        return false;
    }

    dateToFrmtDateDetailedWithoutAmPm (date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "isNew":                     this.domain.newRecord,
            "skillClassificationRecord": this.record,
            "businessUnit":              this.userData.businessUnit
        };
        this.tmSkillClassificationFormViewService.saveUpdateTmSkillClassification( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateTmSkillClassification: ', data );
                if ( data.message ) {
                    let message = this.getVariMessage(data.message);
                    message = message.replace("%1%", this.vari[0].SKILL_CLASSIFICATION);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    this.record = lodash.cloneDeep(data.skillClassificationRecord);
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                    this.domain.clearFlags();
                }
            } );
    
    }

    filterBy(record: GInspSkillClass, item: GInspSkillClass) {
         return item.skillClass == record.skillClass;
    }

    cleanup(eventType, transitionInfo?) {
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || record.businessUnit != this.userData.businessUnit || record.rstatus == 'I';
    }
}
