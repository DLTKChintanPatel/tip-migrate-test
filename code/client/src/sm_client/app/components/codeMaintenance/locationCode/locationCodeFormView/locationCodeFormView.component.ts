// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { LocationCodeFormViewService } from './locationCodeFormView.service';
import { LocationCodeDomain } from '../locationCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gLocationCodes.model';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';
import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';

@Component({
    selector: 'location-code-form-view',
    templateUrl: './locationCodeFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule,
        TipLoginIdFindFormModule
    ]
})
export class LocationCodeFormView extends BaseComponentController implements OnInit, OnDestroy {
    locationCodeFormViewService: LocationCodeFormViewService;
    angularDataService: AngularDataService;
    domain: LocationCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newLocationCodeRecord: any;
    record: GLocationCodes;
    vari: any[];
    readOnly: boolean;
    contactLoginFind: string;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(locationCodeFormViewService: LocationCodeFormViewService, angularDataService: AngularDataService,
        locationCodeDomain: LocationCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("locationCodeFormView", angularDataService, navigationService, locationCodeDomain, tipSharedService);

        this.locationCodeFormViewService = locationCodeFormViewService;
        this.domain = locationCodeDomain;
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
        if (!this.record.locateCode || !this.record.locateCode.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_LOCATION_CODE, MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#locateCode').focus();
            })
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
            let params = {
                "isNew":          this.domain.newRecord,
                "locCode":        this.record,
                "businessUnit":   this.userData.businessUnit,
                "isReactivating": false
            };

            this.locationCodeFormViewService.saveUpdateLocationCode( params )
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'saveUpdateLocationCode: ', data );
                    if ( data.message ) {
                        //DUPLICATE_RECORD_IN_OTHER_BU
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        warningMessage = warningMessage.replace("%1%", this.vari[0].LOCATION);
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.record = data.locCode;
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                        this.domain.clearFlags();
                    }
                } );

    }

    filterBy(record: GLocationCodes, item: GLocationCodes) {
        return item.glocationCodesPk == record.glocationCodesPk;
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

    dateToFrmtDateDetailedWithoutAmPm(date: Date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    openLoginIdForm(contact: string) {
        this.contactLoginFind = contact;
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(selectedRow: LoginIdFindFormEvent) {
        if (selectedRow && selectedRow[0].loginId) {
            this.codeMaintenanceFormViewComponent.valueChanged();
            if (this.contactLoginFind == "primary") {
                this.record.primaryLocationContact = selectedRow[0].loginId;
            }
            if (this.contactLoginFind == "secondary") {
                this.record.secondaryLocationContact = selectedRow[0].loginId;
            }
            if (this.contactLoginFind == "alternate") {
                this.record.alternateLocationContact = selectedRow[0].loginId;
            }
        }
    }

    recordChanged(record: GLocationCodes) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || record.businessUnit != this.userData.businessUnit || record.RStatus == 'I';
    }
}
