import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetStatusFormViewService } from './assetStatusFormView.service';
import { AssetStatusDomain } from '../assetStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import {AssetStatusRequestDTO} from "src/sm_client/app/common/dataservice/dto/assetStatusRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
@Component({
    selector: 'asset-status-form-view',
    templateUrl: './assetStatusFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    CapitalizeDirective,
    TipTrueFalseValueDirective
  ]
})
export class AssetStatusFormView extends BaseComponentController implements OnInit, OnDestroy {
    assetStatusFormViewService: AssetStatusFormViewService;
    angularDataService: AngularDataService;
    domain: AssetStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newAssetStatusRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(assetStatusFormViewService: AssetStatusFormViewService, angularDataService: AngularDataService,
        assetStatusDomain: AssetStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("assetStatusFormView", angularDataService, navigationService, assetStatusDomain, tipSharedService, router);

        this.assetStatusFormViewService = assetStatusFormViewService;
        this.domain = assetStatusDomain;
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

    validationCheck() {
        if (!this.record.gtStatusCode) {
            let warningMessage = this.vari[0].ASSET_STATUS;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params : AssetStatusRequestDTO = {
            "isNew":                  this.domain.newRecord,
            "businessUnit":           this.userData.businessUnit,
            "gtStatusCode":           this.record.gtStatusCode,
            "statusDesc":             this.record.statusDesc,
            "status":                 "A",
            "preventModUsage":        this.record.preventModUsage,
            "preventTransChkOut":     this.record.preventTransChkOut,
            "recalcCalDueChkOutEmp":  this.record.recalcCalDueChkOutEmp,
            "recalcCalDueChkOutSup":  this.record.recalcCalDueChkOutSup,
            "recalcCalDueTransOut":   this.record.recalcCalDueTransOut,
            "preventToolsFromReport": this.record.preventToolsFromReport,
            "preventCalib":           this.record.preventCalib
        };

        this.assetStatusFormViewService.saveUpdateAssetStatus( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdatecapabilityCode: ', data );
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TOOLCONSUMABLE_STATUS);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    let assetStatusRecord = data;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(assetStatusRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(assetStatusRecord);
                    this.domain.clearFlags();
                }
            } );
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.gtStatusCode == record.gtStatusCode;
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

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    isStatusCodeFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.status == 'I' || this.domain.newRecord != true;
    }

    isFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.status == 'I' || (!this.domain.isBuIndependent()
            && !this.domain.isNewRecord() && this.record.businessUnit != this.userData.businessUnit)
    }
}
