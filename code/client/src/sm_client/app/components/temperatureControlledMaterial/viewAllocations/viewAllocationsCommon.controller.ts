// MIGRATION: Replaced NavigationService with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../baseComponent.controller";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { ViewAllocationsDomain } from "./viewAllocations.domain";
import { ViewAllocationsService } from "./viewAllocations.service";

export class ViewAllocationsCommonController extends BaseComponentController {
    navigationService: NavigationService;
    messageDialogBoxService: MessageDialogBoxService;
    constructor(public name: string,
        public domain: ViewAllocationsDomain,  tipSharedService: TipSharedService, router: Router,
        public viewAllocationsService: ViewAllocationsService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.navigationService = tipSharedService.navigationService;
        this.angularDataService = tipSharedService.angularDataService;
    }
    
    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.currentGridResults && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.currentGridResults && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1;
    }

    getPwAdmin() {
        const self = this;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'TCM'
        };

        this.viewAllocationsService.getModuleSetupData(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.domain.pwAdmin = data.tcmPwadmin;
                }
            });
    }

    printMultipleLabel() {
        if (this.domain.currentSelectedRecordList && this.domain.currentSelectedRecordList.length) {
            this.domain.dispatchEvent('PRINT_LABEL');
        }
    }

    allowViewOverride() {
        return this.domain.currentGridResults && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.imMaterialAllocationPk;
    }

    showViewOverrideList() {
        this.domain.dispatchEvent('VIEW_OVERRIDE');
    }
}