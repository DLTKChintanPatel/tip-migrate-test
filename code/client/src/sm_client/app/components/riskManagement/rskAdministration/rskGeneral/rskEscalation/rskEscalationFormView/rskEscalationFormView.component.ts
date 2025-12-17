import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RskEscalationFormViewService } from './rskEscalationFormView.service';
import { RskEscalationDomain } from '../rskEscalation.domain';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { SaveRskEscalationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveRskEscalationDataRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';

import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'rsk-escalation-form-view',
    templateUrl: './rskEscalationFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        LoginIdFindFormComponent,
        TipInfoDrilldownComponent,
        TipTrimSpaceModule
  ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskEscalationFormView extends BaseComponentController implements OnInit, OnDestroy {
    readonly record = signal<any>({});

    readonly codeMaintenanceFormViewComponent = viewChild<GenericCodeMaintenanceFormViewComponent>(GenericCodeMaintenanceFormViewComponent);
    readonly loginIdFindFormComponent = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);
    readonly infoDrilldown = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

    readOnly = computed(() => {
        const currentRecord = this.record();
        return this.domain.viewOnly() || (objectIsEmpty(currentRecord) && !this.domain.newRecord());
    });

    constructor(
        readonly rskEscalationFormViewService: RskEscalationFormViewService,
        angularDataService: AngularDataService,
        readonly domain: RskEscalationDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskEscalationFormView", angularDataService, navigationService, domain, tipSharedService, router);
        this.record.set({});
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    saveData() {
        // Update nextEscDate before saving
        this.record.update(current => ({
            ...current,
            nextEscDate: dateToFrmtDate(current.nextEscDateObject)
        }));

        let deffered = $.Deferred();
        this.validateEscalationId(deffered);
        deffered.then(() => {
            const queryData = this.domain.queryData;
            const currentRecord = this.record();
            let params : SaveRskEscalationDataRequestDTO = {
                rskRecord:      {
                    ...currentRecord
                },
                rskType:        queryData.rskType ? queryData.rskType : null,
                rskNumber:      queryData.rskNumber ? queryData.rskNumber : null,
                nextEscDate:    currentRecord.nextEscDate ? dateToFrmtDate(currentRecord.nextEscDate) : null,
                businessUnit:   this.userData.businessUnit,
                selectedStatus: queryData.selectedStatus,
            };
            this.rskEscalationFormViewService.saveRskEscalationData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        // Update record after successful save
                        this.record.update(current => ({
                            ...current,
                            nextEscDateObject: current.nextEscDate ? new Date(current.nextEscDate) : null
                        }));

                        const formViewComp = this.codeMaintenanceFormViewComponent();
                        if (formViewComp) {
                            formViewComp.updateRecordInGrid(this.record(), this.filterBy.bind(this));
                            formViewComp.changeRecordTo(this.record());
                        }
                        this.domain.clearFlags();
                    }
                });
        });
    }

    validateEscalationId(deffered) {
        if (this.domain.recordEdited() && this.record().lastEscLoginid) {
            let params : NcBaseDTO = {
                loginId:      this.record().lastEscLoginid,
                businessUnit: this.userData.businessUnit
            };
            this.rskEscalationFormViewService.validateAssignToData( params ).subscribe( data =>{
                if ( data.message ) {
                    if ( data.message.includes( "INVALID" ) ) {
                        this.showMessageBox('ENTER_VALID_LOGINID', MESSAGE_DIALOG_BOX.OK);
                        deffered.reject();
                    }
                } else {
                    deffered.resolve();
                }
            } );
        } else {
            deffered.resolve();
        }
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.rskRecordPk == record.rskRecordPk;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited() && transitionInfo.goingToState != transitionInfo.leavingState) {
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

    recordChanged(record: any) {
        this.record.set(record);
    }

    updateField(fieldName: string, value: any) {
        this.record.update(current => ({
            ...current,
            [fieldName]: value
        }));
        this.codeMaintenanceFormViewComponent()?.valueChanged();
    }

    drilldownEscalationId () {
        const infoDrilldownComp = this.infoDrilldown();
        if (infoDrilldownComp) {
            infoDrilldownComp.viewInfoDrilldown( this.record().lastEscLoginid, this.lang().LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }
    }

    openLoginIdFindForm() {
        const loginIdFindFormComp = this.loginIdFindFormComponent();
        if (loginIdFindFormComp) {
            loginIdFindFormComp.showFindForm();
        }
    }

    loginIdFindFormClickOk(data) {
        this.updateField('lastEscLoginid', data[0].loginId);
    }
}
