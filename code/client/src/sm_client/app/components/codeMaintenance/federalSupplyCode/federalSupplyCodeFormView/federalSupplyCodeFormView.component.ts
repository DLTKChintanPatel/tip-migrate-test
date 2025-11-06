import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FederalSupplyCodeFormViewService } from './federalSupplyCodeFormView.service';
import { FederalSupplyCodeDomain } from '../federalSupplyCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtFedSupplyCodeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyCodeResponseDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
    selector: 'federal-supply-code-form-view',
    templateUrl: './federalSupplyCodeFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    CapitalizeDirective
  ]
})
export class FederalSupplyCodeFormView extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    domain: FederalSupplyCodeDomain;
    navigationService: NavigationService;
    record: GtFedSupplyCodeResponseDTO;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(private federalSupplyCodeFormViewService: FederalSupplyCodeFormViewService, angularDataService: AngularDataService,
        federalSupplyCodeDomain: FederalSupplyCodeDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("federalSupplyCodeFormView", angularDataService, navigationService, federalSupplyCodeDomain, tipSharedService, router);

        this.domain = federalSupplyCodeDomain;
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
        if (!this.record.fedSupplyCode || !this.record.fedSupplyCode.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_FEDERAL_SUPPLY_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('fedSupplyCode');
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
            "fedSupplyCode":     this.record.fedSupplyCode,
            "fedSupplyCodeDesc": this.record.fedSupplyCodeDesc,
            "businessUnit":      this.userData.businessUnit,
            "status":            "A",
        };

        this.federalSupplyCodeFormViewService.saveOrUpdateFederalSupplyCode(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('saveUpdateFederalSupplyCode: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].FEDERAL_SUPPLY_CODE);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data);
                    this.domain.clearFlags();
                }
            });
    }
    
    filterBy(record: GtFedSupplyCodeResponseDTO, item: GtFedSupplyCodeResponseDTO) {
        return item.fedSupplyCode == record.fedSupplyCode;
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

    recordChanged(record: GtFedSupplyCodeResponseDTO) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
