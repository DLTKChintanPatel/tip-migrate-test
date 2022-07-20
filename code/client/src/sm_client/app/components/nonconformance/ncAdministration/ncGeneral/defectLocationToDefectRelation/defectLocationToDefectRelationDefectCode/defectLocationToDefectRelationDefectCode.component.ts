// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { DefectLocationToDefectRelationDefectCodeService } from './defectLocationToDefectRelationDefectCode.service';
import { DefectLocationToDefectRelationDomain } from '../defectLocationToDefectRelation.domain';
import $log from 'hlog';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DefectLocationToDefectRelationCommonController } from '../defectLocationToDefectRelationCommon.controller';
import { DefectLocationToDefectRelationService } from '../defectLocationToDefectRelation.service';

@Component({
    selector: 'defect-location-to-defect-relation-defect-code',
    templateUrl: './defectLocationToDefectRelationDefectCode.html'
})
export class DefectLocationToDefectRelationDefectCode extends DefectLocationToDefectRelationCommonController implements OnInit, OnDestroy {
    defectLocationToDefectRelationDefectCodeService: DefectLocationToDefectRelationDefectCodeService;
    dataService: DataService;
    domain: DefectLocationToDefectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newDefectLocationToDefectRelationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(defectLocationToDefectRelationDefectCodeService: DefectLocationToDefectRelationDefectCodeService, dataService: DataService,
        defectLocationToDefectRelationDomain: DefectLocationToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService, defectLocationToDefectRelationService: DefectLocationToDefectRelationService) {
        super("defectLocationToDefectRelationDefectCode", defectLocationToDefectRelationService, dataService, messageDialogBoxService, 
            uiRouter, defectLocationToDefectRelationDomain, tipSharedService);

        this.defectLocationToDefectRelationDefectCodeService = defectLocationToDefectRelationDefectCodeService;
        this.domain = defectLocationToDefectRelationDomain;
        this.dataService = dataService;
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
        // Add your validations here
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        // Add your save data logic here

        // use following methods to update/push data in grid and change record after saving
        // record is the record which has been just saved
        this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
        this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
        this.domain.clearFlags();
    }


    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        // return item.countryCode == record.countryCode;
    }


    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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
