// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ManufacturerSiteFormViewService } from './manufacturerSiteFormView.service';
import { ManufacturerSiteDomain } from '../manufacturerSite.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import {ManufacturerSiteUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/manufacturerSiteUpdateRequestDTO.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'manufacturer-site-form-view',
    templateUrl: './manufacturerSiteFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class ManufacturerSiteFormView extends BaseComponentController implements OnInit, OnDestroy {
    manufacturerSiteFormViewService: ManufacturerSiteFormViewService;
    angularDataService: AngularDataService;
    domain: ManufacturerSiteDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newManufacturerSiteRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(manufacturerSiteFormViewService: ManufacturerSiteFormViewService, angularDataService: AngularDataService,
        manufacturerSiteDomain: ManufacturerSiteDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("manufacturerSiteFormView", angularDataService, navigationService, manufacturerSiteDomain, tipSharedService)

        this.manufacturerSiteFormViewService = manufacturerSiteFormViewService;
        this.domain = manufacturerSiteDomain;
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
        if (!this.record.manufactureSite && this.record.manufactureSite != "") {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_MANUFACTURER_SITE_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => this.doFocus('manufactureSite'));
            return true;
        }
        if (!this.record.manufactureSiteDesc || this.record.manufactureSiteDesc == '') {
            let warningMessage = this.getVariMessage('PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => this.doFocus('manufactureSiteDesc'));
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params : ManufacturerSiteUpdateRequestDTO = {
            "manufacturerSite": this.record,
            "isNew":            this.domain.newRecord,
            "businessUnit":     this.userData.businessUnit,
        };
        this.manufacturerSiteFormViewService.saveManufacturerSite(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].MANUFACTURER_SITE);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else if (data.manufacturerSite) {
                    let manufacturerSiteRecord = data.manufacturerSite;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(manufacturerSiteRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(manufacturerSiteRecord);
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
        return item.manufactureSite == record.manufactureSite;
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

    isMfgSiteFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || this.domain.newRecord != true;
    }

    isDescFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || (!this.domain.isBuIndependent()
            && !this.domain.isNewRecord() && this.record.businessUnit != this.userData.businessUnit)
    }
}
