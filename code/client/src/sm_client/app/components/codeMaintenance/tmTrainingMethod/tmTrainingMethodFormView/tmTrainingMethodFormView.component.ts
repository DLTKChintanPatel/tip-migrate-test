// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmTrainingMethodFormViewService } from './tmTrainingMethodFormView.service';
import { TmTrainingMethodDomain } from '../tmTrainingMethod.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TmTrainingMethod } from 'src/sm_client/app/common/dataservice/domain/tmTrainingMethod.model';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'tm-training-method-form-view',
    templateUrl: './tmTrainingMethodFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class TmTrainingMethodFormView extends BaseComponentController implements OnInit, OnDestroy {
    tmTrainingMethodFormViewService: TmTrainingMethodFormViewService;
    angularDataService: AngularDataService;
    domain: TmTrainingMethodDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newTmTrainingMethodRecord: any;
    record: TmTrainingMethod;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(tmTrainingMethodFormViewService: TmTrainingMethodFormViewService, angularDataService: AngularDataService,
        tmTrainingMethodDomain: TmTrainingMethodDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("tmTrainingMethodFormView", angularDataService, navigationService, tmTrainingMethodDomain, tipSharedService)

        this.tmTrainingMethodFormViewService = tmTrainingMethodFormViewService;
        this.domain = tmTrainingMethodDomain;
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
        if (!this.record.trainingMethod || !this.record.trainingMethod.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_TRAINING_METHOD, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#trainingMethod').focus();
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
      
        let params = {
            "isNew":                this.domain.newRecord,
            "trainingMethodRecord": this.record,
            "businessUnit":         this.userData.businessUnit
        };

        this.tmTrainingMethodFormViewService.saveUpdateTmTrainingMethod( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateTmTrainingMethod: ', data );
                if ( data.message ) {
                    let message = this.getVariMessage(data.message);
                    message = message.replace("%1%", this.vari[0].TRAINING_METHOD);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.record = data.trainingMethodRecord;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                    this.domain.clearFlags();
                }
            } );
      
    }

    dateToFrmtDateDetailedWithoutAmPm (date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }
   
    filterBy(record: TmTrainingMethod, item: TmTrainingMethod) {
        return item.trainingMethod == record.trainingMethod;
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
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || record.businessUnit != this.userData.businessUnit || record.rstatus == 'I';
    }
}
