// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiSkipLotGeneralFormViewService } from './riSkipLotGeneralFormView.service';
import { RiSkipLotGeneralDomain } from '../riSkipLotGeneral.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { RiSkipLotTmpl } from 'src/sm_client/app/common/dataservice/domain/riSkipLotTmpl.model';
import { PartGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { RiSkipLotTmplUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSkipLotTmplUpdateRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'ri-skip-lot-general-form-view',
    templateUrl: './riSkipLotGeneralFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class RiSkipLotGeneralFormView extends BaseComponentController implements OnInit, OnDestroy {
    riSkipLotGeneralFormViewService: RiSkipLotGeneralFormViewService;
    angularDataService: AngularDataService;
    domain: RiSkipLotGeneralDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newRiSkipLotGeneralRecord: any;
    record: RiSkipLotTmpl;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(PartGroupFindFormComponent) partGroupFindFormComponent: PartGroupFindFormComponent;

    constructor(riSkipLotGeneralFormViewService: RiSkipLotGeneralFormViewService, angularDataService: AngularDataService,
        riSkipLotGeneralDomain: RiSkipLotGeneralDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("riSkipLotGeneralFormView", angularDataService, navigationService, riSkipLotGeneralDomain, tipSharedService);

        this.riSkipLotGeneralFormViewService = riSkipLotGeneralFormViewService;
        this.domain = riSkipLotGeneralDomain;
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

    saveData(): void {
        let params: RiSkipLotTmplUpdateRequestDTO = {
            riSkipLotTmplRecord: {
                ...this.record
            },
            isNew: this.domain.newRecord,
            businessUnit: this.userData.businessUnit
        };

        this.riSkipLotGeneralFormViewService.updateSaveRiSkipLotTmpl(params).subscribe(data => {
            if(data.message){
                let warningMessage = this.getVariMessage(data.message);
                if(data.message == 'PLEASE_ENTER_A_VALID_PART_GROUP') {
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                        $('#partGroup').focus();
                    });
                } else {
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].PART_GROUP));
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
            } else if (data.riSkipLotTmplRecord){
                this.record = data.riSkipLotTmplRecord;
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                this.domain.clearFlags();
            }
        })
    }

    filterBy(record: RiSkipLotTmpl, item: RiSkipLotTmpl) {
        return item.partGroup == record.partGroup;
    }

    openPartGroupFindForm() {
      if(!this.readOnly) {
        this.partGroupFindFormComponent.showFindForm();
      }
    }

    partGroupFindFormGridClickOK( rows ){
      this.record.partGroup = rows[0].partGroup;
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

    recordChanged(record: RiSkipLotTmpl) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || record.businessUnit != this.userData.businessUnit || record.rstatus == 'I';
    }
}
