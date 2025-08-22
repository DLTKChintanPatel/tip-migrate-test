// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { InspectionLevelFormViewService } from './inspectionLevelFormView.service';
import { InspectionLevelDomain } from '../inspectionLevel.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { InspectionLevelUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/domain/inspectionLevelUpdateRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'inspection-level-form-view',
    templateUrl: './inspectionLevelFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class InspectionLevelFormView extends BaseComponentController implements OnInit, OnDestroy {
    inspectionLevelFormViewService: InspectionLevelFormViewService;
    angularDataService: AngularDataService;
    domain: InspectionLevelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newInspectionLevelRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    focusId: string = null;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(inspectionLevelFormViewService: InspectionLevelFormViewService, angularDataService: AngularDataService,
        inspectionLevelDomain: InspectionLevelDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("inspectionLevelFormView", angularDataService, navigationService, inspectionLevelDomain, tipSharedService);

        this.inspectionLevelFormViewService = inspectionLevelFormViewService;
        this.domain = inspectionLevelDomain;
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

    isFieldReadOnly() {
        return this.readOnly ||
            (this.domain.newRecord == false &&
                (this.objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
                    this.domain.currentSelectedRecord.tipDefault == 'T'
                )
            );
    }

    valueChanged() {
        this.codeMaintenanceFormViewComponent.recordIsEdited();
    }

    validationCheck() {
        if (!this.record.inspectionLevel || this.record.inspectionLevel == '') {
            this.focusId = 'inspectionLevel';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_AN_INSPECTION_LEVEL_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK).then((res) => {
                if(res == MESSAGE_DIALOG_BOX.OK) {
                    if (this.focusId) {
                        $('#' + this.focusId).focus();
                        this.focusId = null;
                    }
                }
            });
            return false;
        }
        return true;
    }

    saveData() {
        if (this.validationCheck()) {
            let params : InspectionLevelUpdateRequestDTO = {
                inspectionLevel: {
                    ...this.record,
                },
                businessUnit: this.userData.businessUnit,
                isNew: this.domain.newRecord
            };
    
            this.inspectionLevelFormViewService.saveOrUpdateRecord(params).subscribe(data => {
                if(data.message){
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if (data.inspectionLevel){
                    if (!params.isNew) {
                        let inspectionLevel = lodash.cloneDeep(data.inspectionLevel);
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(inspectionLevel, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(inspectionLevel);
                    } else {
                        this.record = data.inspectionLevel;
                        this.domain.originalGridData.push(this.record);
                        this.domain.currentGridResults.push(this.record);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    }
                    setTimeout(() => {
                        this.domain.clearFlags();
                    }, 0);
                }
            })
        }
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return record.gsampleLevelsPk == item.gsampleLevelsPk;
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
