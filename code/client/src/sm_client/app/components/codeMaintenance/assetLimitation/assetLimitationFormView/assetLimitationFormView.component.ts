// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { AssetLimitationFormViewService } from './assetLimitationFormView.service';
import { AssetLimitationDomain } from '../assetLimitation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';

@Component({
    selector: 'asset-limitation-form-view',
    templateUrl: './assetLimitationFormView.html'
})
export class AssetLimitationFormView extends BaseComponentController implements OnInit, OnDestroy {
    assetLimitationFormViewService: AssetLimitationFormViewService;
    dataService: DataService;
    domain: AssetLimitationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newAssetLimitationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(assetLimitationFormViewService: AssetLimitationFormViewService, dataService: DataService,
        assetLimitationDomain: AssetLimitationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("assetLimitationFormView", dataService, uiRouter, assetLimitationDomain, rootScope)

        this.assetLimitationFormViewService = assetLimitationFormViewService;
        this.domain = assetLimitationDomain;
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
        let params = {
            "isNew":              this.domain.newRecord,
            "businessUnit":       this.userData.businessUnit,
            "toolLimitationCode": this.record.toolLimitationCode,
            "toolLimitationDesc": this.record.toolLimitationDesc,
            "status":             "A"
        };

        this.actionFormViewService.saveOrUpdateActionCode(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].ACTION);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#actionCode').focus();
                });
            } else if (data.actionCode) {
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.actionCode, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(data.actionCode);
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
