import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IndustrialSecurityClassificationFormViewService } from './industrialSecurityClassificationFormView.service';
import { IndustrialSecurityClassificationDomain } from '../industrialSecurityClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtIndustrialSecClassResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtIndustrialSecClassResponseDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'industrial-security-classification-form-view',
    templateUrl: './industrialSecurityClassificationFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class IndustrialSecurityClassificationFormView extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: IndustrialSecurityClassificationDomain;
    navigationService: NavigationService;
    record: GtIndustrialSecClassResponseDTO;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(private industrialSecurityClassificationFormViewService: IndustrialSecurityClassificationFormViewService, angularDataService: AngularDataService,
        industrialSecurityClassificationDomain: IndustrialSecurityClassificationDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("industrialSecurityClassificationFormView", angularDataService, navigationService, industrialSecurityClassificationDomain, tipSharedService)

        this.domain = industrialSecurityClassificationDomain;
        this.angularDataService = angularDataService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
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
