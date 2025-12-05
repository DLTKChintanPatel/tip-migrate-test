import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal, computed, Signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PotentialAreasOfImpactFormViewService } from './potentialAreasOfImpactFormView.service';
import { PotentialAreasOfImpactDomain } from '../potentialAreasOfImpact.domain';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { PotentialAreasOfImpactSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/potentialAreasOfImpactSaveUpdateRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
    selector: 'potential-areas-of-impact-form-view',
    templateUrl: './potentialAreasOfImpactFormView.html',
    standalone: true,
    imports: [
        FormsModule,
        GenericCodeMaintenanceFormViewComponent,
        TipTrimSpaceModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PotentialAreasOfImpactFormView extends BaseComponentController implements OnInit, OnDestroy {
    newPotentialAreasOfImpactRecord: any;

    recordSignal = signal<any>({});
    readOnlySignal = signal<boolean>(false);

    isPotImpactFieldDisabled: Signal<boolean> = computed(() => {
        const record = this.domain.currentSelectedRecordSignal();
        return this.domain.viewOnlySignal() ||
               (!objectIsEmpty(record) && !this.domain.newRecordSignal() &&
                (record?.rstatus == 'I' || record?.businessUnit != this.userData.businessUnit));
    });

    codeMaintenanceFormViewComponent = viewChild(GenericCodeMaintenanceFormViewComponent);

    constructor(readonly potentialAreasOfImpactFormViewService: PotentialAreasOfImpactFormViewService, 
        readonly angularDataService: AngularDataService, readonly domain: PotentialAreasOfImpactDomain, 
        readonly navigationService: NavigationService, readonly tipSharedService: TipSharedService, router: Router) {
        super("potentialAreasOfImpactFormView", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        const record = this.recordSignal();
        if (!record.potAreaOfImpactName || record.potAreaOfImpactName === "") {
            this.showMessageBox('PLEASE_ENTER_POTENTIAL_AREA_OF_IMPACT', MESSAGE_DIALOG_BOX.OK).then( () => {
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
            "rskPotAreaOfImpact":   this.recordSignal(),
            "reactivate":           false,
            "businessUnit":         this.userData.businessUnit,
        };
        this.potentialAreasOfImpactFormViewService.saveRskPotentialAreasOfImpactRecord(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].POTENTIAL_AREAS_OF_IMPACT);
                    this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        this.doFocus("potAreaOfImpact")
                    })
                } else if (data.rskPotAreaOfImpact) {
                    let rskPotAreaOfImpactRecord = data.rskPotAreaOfImpact;
                    const formViewComp = this.codeMaintenanceFormViewComponent();
                    if (formViewComp) {
                        formViewComp.updateRecordInGrid(rskPotAreaOfImpactRecord, this.filterBy.bind(this));
                        formViewComp.changeRecordTo(rskPotAreaOfImpactRecord);
                    }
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
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showMessageBox('SAVE_DATA_WARNING', MESSAGE_DIALOG_BOX.OK);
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

    onRecordPropertyChange(property: string, value: any) {
        this.recordSignal.update(r => {
            r[property] = value;
            return r;
        });
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.recordIsEdited();
        }
    }

    recordChanged(record: any) {
        this.recordSignal.set(record);
        this.readOnlySignal.set(this.domain.viewOnlySignal() || (objectIsEmpty(record) && !this.domain.newRecordSignal()));
    }
}
