import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetFamilyFormViewService } from './assetFamilyFormView.service';
import { AssetFamilyDomain } from '../assetFamily.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { frmtDateToDate } from '../../../../utils/dateUtils';
import { MESSAGE_DIALOG_BOX, DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { GtToolFamilyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolFamilyRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'asset-family-form-view',
    templateUrl: './assetFamilyFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule
    ]
})
export class AssetFamilyFormView extends BaseComponentController implements OnInit, OnDestroy {
    assetFamilyFormViewService: AssetFamilyFormViewService;
    angularDataService: AngularDataService;
    domain: AssetFamilyDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newAssetFamilyRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    
    nmpOptions: { id: string, name: string }[];
    activateFreqAdj?: boolean;
    constructor(assetFamilyFormViewService: AssetFamilyFormViewService, angularDataService: AngularDataService,
        assetFamilyDomain: AssetFamilyDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("assetFamilyFormView", angularDataService, navigationService, assetFamilyDomain, tipSharedService, router);

        this.assetFamilyFormViewService = assetFamilyFormViewService;
        this.domain = assetFamilyDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.record = {};
        this.vari = this.angularDataService.languageObject;

        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.domain.headerAssetFamily = this.domain.currentSelectedRecord.toolFamily;
            this.domain.headerAssetFamilyDesc = this.domain.currentSelectedRecord.toolFamilyDesc;
            console.log({asset: this.domain.headerAssetFamily, desc: this.domain.headerAssetFamilyDesc});
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.toolFamily) {
            let warningMessage = this.vari[0].ENTER_ASSET_FAMILY ? this.vari[0].ENTER_ASSET_FAMILY : "Please Enter Asset Family before continuing";
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (this.record.revision > 0 && (this.record.toolFamilyDesc == null || this.record.toolFamilyDesc == "")) {
            let warningMessage = this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING : "Please Enter Description before continuing";
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    saveData() {
        if (this.validationCheck()) {
            let params : GtToolFamilyRequestDTO = {
                ...this.record,
                activateFreqAdj: this.activateFreqAdj ? 'T' : 'F',
                rstatus: this.domain.newRecord ? "A" : this.record.status,
                isNew:  this.domain.newRecord,
            };
            if (params.revision) {
                 params.revision++;
            }
            else {
                params.revision = 1;
            }
            params.whoModified = this.userData.loginId;
            if (!params.reqCalAdjustment) {
                params.reqCalAdjustment = 'N';
            }
            this.assetFamilyFormViewService.saveOrUpdateAssetFamily(params).subscribe(data => {
                let self = this;
                console.log(data);
                if (data?.message) {
                    let message = data.message;
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data) {
                    let assetFamilyRecord = data;
                    assetFamilyRecord.dateModified = frmtDateToDate(assetFamilyRecord.dateModified);
                    assetFamilyRecord.gtCronRunDate = frmtDateToDate(assetFamilyRecord.gtCronRunDate);
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(assetFamilyRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(assetFamilyRecord);
                    this.domain.clearFlags();
                }
            });
        }
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return record.toolFamily == item.toolFamily;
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
        this.convertFieldsToBool();
    }

    convertFieldsToBool() : void {
        this.activateFreqAdj = this.record.activateFreqAdj == 'T' ? true : false;
    }

    checkBoxHelper(event) : void {
        if(event.event) {
            this.codeMaintenanceFormViewComponent.valueChanged();
        }
    }
}
