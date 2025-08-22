// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CapabilityCodeFormViewService } from './capabilityCodeFormView.service';
import { CapabilityCodeDomain } from '../capabilityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CodeUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/codeUpdateRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'capability-code-form-view',
    templateUrl: './capabilityCodeFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class CapabilityCodeFormView extends BaseComponentController implements OnInit, OnDestroy {
    capabilityCodeFormViewService: CapabilityCodeFormViewService;
    angularDataService: AngularDataService;
    domain: CapabilityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newCapabilityCodeRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(capabilityCodeFormViewService: CapabilityCodeFormViewService, angularDataService: AngularDataService,
        capabilityCodeDomain: CapabilityCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("capabilityCodeFormView", angularDataService, navigationService, capabilityCodeDomain, tipSharedService);

        this.capabilityCodeFormViewService = capabilityCodeFormViewService;
        this.domain = capabilityCodeDomain;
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
        if (!this.record.statusCode && this.record.statusCode != "") {
            let warningMessage = this.vari[0].ENTER_CAPABILITY_CODE;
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
        let params : CodeUpdateRequestDTO = {
            "code":                 this.record.statusCode,
            "description":          this.record.statusDesc,
            "businessUnit":         this.record.businessUnit
        };

        this.capabilityCodeFormViewService.createCapability( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdatecapabilityCode: ', data );
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CAPABILITY_CODE);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    let srpCodeStatusRecord = data.srpCodeStatus;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(srpCodeStatusRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(srpCodeStatusRecord);
                    this.domain.clearFlags();
                }
            } );
    }

    updateRecord() {
        let params : CodeUpdateRequestDTO = {
            "code":                 this.record.statusCode,
            "description":          this.record.statusDesc,
            "isDescriptionChanged": true,
            "businessUnit":         this.record.businessUnit
        };

        this.capabilityCodeFormViewService.updateCapability( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdatecapabilityCode: ', data );
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CAPABILITY_CODE);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    let srpCodeStatusRecord = data.srpCodeStatus;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(srpCodeStatusRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(srpCodeStatusRecord);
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
        return item.statusCode == record.statusCode;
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

    isStatusCodeFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || this.domain.newRecord != true;
    }

    isDescFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || (!this.domain.isBuIndependent()
            && !this.domain.isNewRecord() && this.record.businessUnit != this.userData.businessUnit)
    }
}
