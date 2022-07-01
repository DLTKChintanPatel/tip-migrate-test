// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { CaHumanFactoryCategoryFormViewService } from './caHumanFactoryCategoryFormView.service';
import { CaHumanFactoryCategoryDomain } from '../caHumanFactoryCategory.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import lodash, { merge } from 'lodash';
import Enums from '../../../common/enums';

@Component({
    selector: 'ca-human-factory-category-form-view',
    templateUrl: './caHumanFactoryCategoryFormView.html'
})
export class CaHumanFactoryCategoryFormView extends BaseComponentController implements OnInit, OnDestroy {
    caHumanFactoryCategoryFormViewService: CaHumanFactoryCategoryFormViewService;
    dataService: DataService;
    domain: CaHumanFactoryCategoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newCaHumanFactoryCategoryRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    isNew: any;
    dataChanged: boolean;

    constructor(caHumanFactoryCategoryFormViewService: CaHumanFactoryCategoryFormViewService, dataService: DataService,
        caHumanFactoryCategoryDomain: CaHumanFactoryCategoryDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("caHumanFactoryCategoryFormView", dataService, uiRouter, caHumanFactoryCategoryDomain, rootScope)

        this.caHumanFactoryCategoryFormViewService = caHumanFactoryCategoryFormViewService;
        this.domain = caHumanFactoryCategoryDomain;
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
        return new Promise((resolve,reject) => {
            let done = false;
            if (this.domain.newRecord) {
                this.record.businessUnit =  this.userData.businessUnit
            } 
            this.record.RStatus = "A";
            let params = lodash.cloneDeep(this.record);
            params.isDeleted = false;
            params.newRecord = this.domain.newRecord;
            params.reactivating = false;
            this.caHumanFactoryCategoryFormViewService.saveCaHumanFactoryCategoryData(params).subscribe(data => {
                $log.info("saveCaHumanFactoryCategoryData:", data);
                if (data.message) {
                    let message = this.getVariMessage(data.message);
                    // DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = message.replace("%1%", this.vari[0].HUMAN_FACTORY_CATEGORY);
                    this.messageDialogBoxService.show(this.warningMessage,new Enums().MESSAGE_DIALOG_BOX.OK);
                    reject([]);
                } else {
                    done = data.success;
                    if (done) {
                        // Add your save data logic here
                        // use following methods to update/push data in grid and change record after saving
                        // record is the record which has been just saved
                        merge(this.record,data);
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                        this.domain.clearFlags();
                        resolve([]);
                    } else {
                        reject([]);
                    }
                }
            });
        });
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
