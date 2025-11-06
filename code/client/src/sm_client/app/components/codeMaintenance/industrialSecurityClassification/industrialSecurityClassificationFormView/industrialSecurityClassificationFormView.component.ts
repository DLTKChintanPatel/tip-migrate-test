import { Component, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IndustrialSecurityClassificationFormViewService } from './industrialSecurityClassificationFormView.service';
import { IndustrialSecurityClassificationDomain } from '../industrialSecurityClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtIndustrialSecClassResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtIndustrialSecClassResponseDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
    selector: 'industrial-security-classification-form-view',
    templateUrl: './industrialSecurityClassificationFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    CapitalizeDirective
  ]
})
export class IndustrialSecurityClassificationFormView extends BaseComponentController {
    angularDataService: AngularDataService;
    domain: IndustrialSecurityClassificationDomain;
    navigationService: NavigationService;
    record: GtIndustrialSecClassResponseDTO;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(private industrialSecurityClassificationFormViewService: IndustrialSecurityClassificationFormViewService, angularDataService: AngularDataService,
        industrialSecurityClassificationDomain: IndustrialSecurityClassificationDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("industrialSecurityClassificationFormView", angularDataService, navigationService, industrialSecurityClassificationDomain, tipSharedService, router);

        this.domain = industrialSecurityClassificationDomain;
        this.angularDataService = angularDataService;
        this.record = {};
    }

    validationCheck() {
        if (!this.record.industrialSecClass || !this.record.industrialSecClass.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_INDUSTRIAL_SEC_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('industrialSecClass');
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
            "isNew":                  this.domain.newRecord,
            "businessUnit":           this.userData.businessUnit,
            "industrialSecClass":     this.record.industrialSecClass,
            "industrialSecClassDesc": this.record.industrialSecClassDesc,
            "status":                 "A"
        };

        this.industrialSecurityClassificationFormViewService.saveUpdateIndustrialSecurityClassification(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('saveUpdateIndustrialSecurityClassification: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].INDUSTRIAL_SECURITY_CLASSIFICATION);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data);
                    this.domain.clearFlags();
                }
            });
    }
    
    filterBy(record: GtIndustrialSecClassResponseDTO, item: GtIndustrialSecClassResponseDTO) {
        return item.industrialSecClass == record.industrialSecClass;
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

    recordChanged(record: GtIndustrialSecClassResponseDTO) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
