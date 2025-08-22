// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PotentialAreasOfImpactFormViewService } from './potentialAreasOfImpactFormView.service';
import { PotentialAreasOfImpactDomain } from '../potentialAreasOfImpact.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { PotentialAreasOfImpactSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/potentialAreasOfImpactSaveUpdateRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'potential-areas-of-impact-form-view',
    templateUrl: './potentialAreasOfImpactFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class PotentialAreasOfImpactFormView extends BaseComponentController implements OnInit, OnDestroy {
    potentialAreasOfImpactFormViewService: PotentialAreasOfImpactFormViewService;
    angularDataService: AngularDataService;
    domain: PotentialAreasOfImpactDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newPotentialAreasOfImpactRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(potentialAreasOfImpactFormViewService: PotentialAreasOfImpactFormViewService, angularDataService: AngularDataService,
        potentialAreasOfImpactDomain: PotentialAreasOfImpactDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("potentialAreasOfImpactFormView", angularDataService, navigationService, potentialAreasOfImpactDomain, tipSharedService);

        this.potentialAreasOfImpactFormViewService = potentialAreasOfImpactFormViewService;
        this.domain = potentialAreasOfImpactDomain;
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
        if (!this.record.potAreaOfImpactName || this.record.potAreaOfImpactName === "") {
            let warningMessage = this.vari[0].PLEASE_ENTER_POTENTIAL_AREA_OF_IMPACT;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then( () => {
                this.doFocus('potAreaOfImpact');
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params : PotentialAreasOfImpactSaveUpdateRequestDTO = {
            "rskPotAreaOfImpact":   this.record,
            "reactivate":           false,
            "businessUnit":         this.userData.businessUnit,
        };
        this.potentialAreasOfImpactFormViewService.saveRskPotentialAreasOfImpactRecord(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].POTENTIAL_AREAS_OF_IMPACT);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        this.doFocus("potAreaOfImpact")
                    })
                } else if (data.rskPotAreaOfImpact) {
                    let rskPotAreaOfImpactRecord = data.rskPotAreaOfImpact;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(rskPotAreaOfImpactRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(rskPotAreaOfImpactRecord);
                    this.domain.clearFlags();
                }
            });
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.potAreaOfImpactName == record.potAreaOfImpactName;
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

    isPotImpactFieldDisabled() {
        return this.domain.isViewOnly() || (!objectIsEmpty(this.domain?.currentSelectedRecord) && !this.domain.isNewRecord() 
                    && (this.domain?.currentSelectedRecord?.rstatus == 'I' || this.domain?.currentSelectedRecord?.businessUnit != this.userData.businessUnit ));
    }
}
