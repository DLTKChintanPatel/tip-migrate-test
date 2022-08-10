import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ChLetterTypeCommonController } from "./chLetterTypeCommon.controller";
import { ChLetterTypeDomain } from "./chLetterType.domain";
import { ChLetterTypeService } from "./chLetterType.service";
import { GenericCodeMaintenanceTabsComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component";
import lodash from "lodash";

@Component({
    selector: 'ch-letter-type',
    templateUrl: './chLetterType.html',
})

export class ChLetterType extends ChLetterTypeCommonController implements OnInit, OnDestroy{
    chLetterTypeService: ChLetterTypeService;
    dataService: DataService;
    domain: ChLetterTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(chLetterTypeService: ChLetterTypeService, dataService: DataService, chLetterTypeDomain: ChLetterTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("chLetterType", dataService, uiRouter, chLetterTypeDomain, tipSharedService);
        
        this.chLetterTypeService = chLetterTypeService;
        this.dataService = dataService;
        this.domain = chLetterTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    allowPrev() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults() && this.domain.getCurrentRecordIndex() > 0;
    }

    allowNext() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults()
            && this.domain.getCurrentRecordIndex() < this.domain.getCurrentGridResults().length - 1;
    }

    firstRecord() {
        this.domain.setCurrentRecordIndex(0);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    prevRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    nextRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() + 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    lastRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentGridResults().length - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    canAdd() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && !this.domain.recordEdited;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && this.domain.recordEdited;
    }

    saveChanges() {
        this.domain.dispatchEvent("SAVE_CHANGES");
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.domain.dispatchEvent("CANCEL_CHANGES");
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.modifiedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.modifiedIntroductionText = this.domain.originalIntroductionText;
        this.domain.modifiedClosingText = this.domain.originalClosingText;
    }

    createNewChLetterType() {
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.modifiedIntroductionText = "";
        this.domain.modifiedClosingText = "";
        this.navToTab('general');
        this.domain.modifiedRecord = this.defaultValues();
    }

    defaultValues() {
        let newLetterType =  {
            "dfltLinesHeader": 0,
            "dfltLinesFooter": 0,
            "businessUnit":    this.userData.businessUnit
        };
        return this.convertStringToBoolean(newLetterType);
    }

    openDeleteConfirmModal() {

    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.modifiedRecord = lodash.cloneDeep(record);
        this.domain.loadIntroductionMemo = true;
        this.domain.loadClosingMemo = true;
        this.domain.dispatchEvent("RECORD_CHANGED");
    }
}