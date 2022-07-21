// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { FactoryToOperationRelationOperationCodeService } from './factoryToOperationRelationOperationCode.service';
import { FactoryToOperationRelationDomain } from '../factoryToOperationRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../../../common/enums-angular';

@Component({
    selector: 'factory-to-operation-relation-operation-code',
    templateUrl: './factoryToOperationRelationOperationCode.html'
})
export class FactoryToOperationRelationOperationCode extends BaseComponentController implements OnInit, OnDestroy {
    factoryToOperationRelationFormViewService: FactoryToOperationRelationOperationCodeService;
    dataService: DataService;
    domain: FactoryToOperationRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newFactoryToOperationRelationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(factoryToOperationRelationFormViewService: FactoryToOperationRelationOperationCodeService, dataService: DataService,
        factoryToOperationRelationDomain: FactoryToOperationRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("factoryToOperationRelationFormView", dataService, uiRouter, factoryToOperationRelationDomain, tipSharedService);

        this.factoryToOperationRelationFormViewService = factoryToOperationRelationFormViewService;
        this.domain = factoryToOperationRelationDomain;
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
        // this.codeMaintenanceFormViewComponent.updateRecordInGrid(record, this.filterBy.bind(this));
        // this.codeMaintenanceFormViewComponent.changeRecordTo(record);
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
