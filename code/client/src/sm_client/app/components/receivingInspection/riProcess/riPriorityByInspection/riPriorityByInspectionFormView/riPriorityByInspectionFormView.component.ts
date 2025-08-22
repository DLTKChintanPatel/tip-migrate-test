// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiPriorityByInspectionFormViewService } from './riPriorityByInspectionFormView.service';
import { RiPriorityByInspectionDomain } from '../riPriorityByInspection.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { RiRecordPriorityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riRecordPriorityUpdateRequestDTO.model';
import { NavigationService } from '../../../../../services/navigation.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'ri-priority-by-inspection-form-view',
    templateUrl: './riPriorityByInspectionFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class RiPriorityByInspectionFormView extends BaseComponentController implements OnInit, OnDestroy {
    riPriorityByInspectionFormViewService: RiPriorityByInspectionFormViewService;
    angularDataService: AngularDataService;
    domain: RiPriorityByInspectionDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newRiPriorityByInspectionRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    inspPriorities?: string[] = [ '', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ];
    constructor(riPriorityByInspectionFormViewService: RiPriorityByInspectionFormViewService, angularDataService: AngularDataService,
        riPriorityByInspectionDomain: RiPriorityByInspectionDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("riPriorityByInspectionFormView", angularDataService, navigationService, riPriorityByInspectionDomain, tipSharedService);

        this.riPriorityByInspectionFormViewService = riPriorityByInspectionFormViewService;
        this.domain = riPriorityByInspectionDomain;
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

    saveData() {
        let params : RiRecordPriorityUpdateRequestDTO = {
            risn:         this.record.risn,
            businessUnit: this.record.businessUnit,
            inspPriority: this.record.inspPriority
        };
        this.riPriorityByInspectionFormViewService.updateRiRecordPriority(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.riPriorityByInsp, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(data.riPriorityByInsp);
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
        return item.risn == record.risn;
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
}
