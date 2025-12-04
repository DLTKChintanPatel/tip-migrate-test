import { Component, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DispositionCodeFormViewService } from './dispositionCodeFormView.service';
import { DispositionCodeDomain } from '../dispositionCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GDispCodes } from 'src/sm_client/app/common/dataservice/domain/gDispCodes.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
@Component({
    selector: 'disposition-code-form-view',
    templateUrl: './dispositionCodeFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    TipTrueFalseValueDirective
  ]
})
export class DispositionCodeFormView extends BaseComponentController {
    angularDataService: AngularDataService;
    domain: DispositionCodeDomain;
    navigationService: NavigationService;
    record: GDispCodes;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(private dispositionCodeFormViewService: DispositionCodeFormViewService, angularDataService: AngularDataService,
        dispositionCodeDomain: DispositionCodeDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dispositionCodeFormView", angularDataService, navigationService, dispositionCodeDomain, tipSharedService, router);

        this.domain = dispositionCodeDomain;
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
        if (!this.record.disCode || !this.record.disCode.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_DISPOSITION_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('disCode');
            });
            return true;
        } else if (!this.record.mrpDisCode || !this.record.mrpDisCode.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_MRP_DISPOSITION_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('mrpDisCode');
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
            "isNew":             this.domain.newRecord,
            "dispositionRecord": this.record,
            "businessUnit":      this.userData.businessUnit
        };

        this.dispositionCodeFormViewService.saveUpdateDispositionCode(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('saveUpdateDispositionCode: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].DISPOSITION_CODE);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.dispositionRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data.dispositionRecord);
                    this.domain.clearFlags();
                }
            });
    }
    
    filterBy(record: GDispCodes, item: GDispCodes) {
        return item.disCode == record.disCode;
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

    recordChanged(record: GDispCodes) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
