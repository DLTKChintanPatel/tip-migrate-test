// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetLimitationFormViewService } from './assetLimitationFormView.service';
import { AssetLimitationDomain } from '../assetLimitation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { isNullOrEmptyZeroAsNotNull, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'asset-limitation-form-view',
    templateUrl: './assetLimitationFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class AssetLimitationFormView extends BaseComponentController implements OnInit, OnDestroy {
    assetLimitationFormViewService: AssetLimitationFormViewService;
    angularDataService: AngularDataService;
    domain: AssetLimitationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newAssetLimitationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(assetLimitationFormViewService: AssetLimitationFormViewService, angularDataService: AngularDataService,
        assetLimitationDomain: AssetLimitationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService,  tipSharedService: TipSharedService) {
        super("assetLimitationFormView", angularDataService, navigationService, assetLimitationDomain, tipSharedService)

        this.assetLimitationFormViewService = assetLimitationFormViewService;
        this.domain = assetLimitationDomain;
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

    saveDataAfterRequiredFieldCheck(){
        if(!isNullOrEmptyZeroAsNotNull(this.record.toolLimitationCode)){
            this.saveData();
        } else {
            let warningMessage = this.vari[0].ENTER_ASSET_LIMITATION_CODE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#toolLimitationCode').trigger( "focus" );
            });
        }
    }

    saveData() {
        let params = {
            "isNew":              this.domain.newRecord,
            "businessUnit":       this.userData.businessUnit,
            "toolLimitationCode": this.record.toolLimitationCode,
            "toolLimitationDesc": this.record.toolLimitationDesc,
            "rstatus":             "A"
        };

        this.assetLimitationFormViewService.saveUpdateAssetLimitation(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].ASSET_LIMITATION);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#toolLimitationCode').trigger( "focus" );
                });
            } else if (data) {
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(data, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(data);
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
         return item.toolLimitationCode == record.toolLimitationCode;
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
