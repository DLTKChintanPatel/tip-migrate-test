// LINT_TAG FB20C13578EFAAF15793BBBE63D7802F7BBC252D8D4A2EF86DC000BD3D5BB9D5
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { LetterDistributionFormViewService } from './letterDistributionFormView.svc';
import { LetterDistributionDomain, LetterDistributionGridDataType } from '../letterDistribution.domain';
import { LetterDistributionService } from '../letterDistribution.svc';
import { LetterDistributionCommonController } from '../letterDistributionCommon.controller';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { SupplierFindFormComponent, SupplierFindFormEvent } from '../../../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { SaveOrUpdateSrLetterDistributionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateSrLetterDistributionRequestDTO.model';
import { TipDownloadFileComponent } from '../../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { SupplierLetterDistributionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierLetterDistributionRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';

@Component({
    selector: 'letter-distribution-form-view',
    templateUrl: './letterDistributionFormView.html'
})
export class LetterDistributionFormViewComponent extends LetterDistributionCommonController implements OnInit, OnDestroy {
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    letterDistributionFormViewService: LetterDistributionFormViewService;
    record: LetterDistributionGridDataType;
    siteCodeList: string[];
    businessUnit: string;

    constructor(letterDistributionDomain: LetterDistributionDomain, letterDistributionService: LetterDistributionService, letterDistributionFormViewService: LetterDistributionFormViewService, tipSharedService: TipSharedService) {
        super('letterdistributionformview', letterDistributionDomain, letterDistributionService, tipSharedService);
        this.letterDistributionFormViewService = letterDistributionFormViewService;
    }

    ngOnInit(): void {
        super.onInit();
        this.record = {};
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            // this.domain.saveDataDisable = false;
            this.defaultNewRecord();
            this.changeRecordTo(this.record);
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.updateSiteCode();
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.rStatus != 'A') {
            this.domain.viewOnly = true;
        }
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
            this.updateSiteCode();
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.domain.recordEdited = true;
            // this.domain.saveDataDisable = false;
            this.defaultNewRecord();
            this.changeRecordTo(this.record);
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
        });

        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    isScreenActive() {
        return ((this.record && this.record.businessUnit == this.userData.businessUnit) || this.domain.newRecord);
    }

    changeRecordTo(record: LetterDistributionGridDataType) {
        this.record = lodash.cloneDeep(record);
        this.handleRecordDropdowns(this.record);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    recordIsEdited() {
        throw new Error('Method not implemented.');
    }

    validateRequestData(): boolean {
        let isValid = true;
        if (!this.yearValidation()) {
            isValid = false;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        } else {
            if (!this.monthValidation()) {
                isValid = false;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        }

        return isValid;
    }

    yearValidation(): boolean {
        let isValid = true;
        if (this.record.year == null) {
            isValid = false;
            this.warningMessage = "Please enter a valid year.";
        } else {
            if (this.record.year.toString().length < 4) {
                isValid = false;
                this.warningMessage = "Please enter a 4 digit year.";
            } else {
                var currDate = new Date();
                if (Number.parseInt(this.record.year) > currDate.getFullYear()) {
                    isValid = false;
                    this.warningMessage = "The year cannot be greater than the current year.";
                }
            }
        }
        return isValid;
    }

    monthValidation() {
        let isValid = true;
        if (!this.record.month) {
            isValid = false;
            this.warningMessage = "Please enter a valid month.";
        } else {
            var currDate = new Date();
            if (Number.parseInt(this.record.year) == currDate.getFullYear() && Number.parseInt(this.record.month) > (currDate.getMonth() + 1)) {
                isValid = false;
                this.warningMessage = "The month and year combination cannot be greater than the current month and year.";
            }
        }
        return isValid;
    }

    send() {
        if (this.validateRequestData()) {
            let params = this.prepParamsForReport();
            this.letterDistributionFormViewService.sendReport(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.warningMessage = this.getVariMessage('PERFORMANCE_REPORT_SENT');
                        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    }
                });
        }
    }

    downloadFile() {
        let params = this.prepParamsForReport();
        this.letterDistributionFormViewService.getSupplierAddressForReport(params).subscribe(data =>{
            if (data && data.supplierAddressList && this.validateRequestData()) {
                this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'SupplierPerformance/getLetterDistribution', fields: params});
            } else {
                let preventionMsg = this.getVariMessage("NO_ADDRESS_HAS_BEEN_SELECTED_FOR_SUPPLIER");
                preventionMsg = preventionMsg.replace("%1%", this.record.supplier);
                this.messageDialogBoxService.show(preventionMsg, MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    defaultNewRecord() {
        this.siteCodeList = [ '<ALL>' ];
        this.record = {};
        this.record.distributionDesc = "";
        this.businessUnit = "";

        this.record.month = (new Date()).getMonth() == 0 ?
            ((new Date()).getMonth() + 1).toString()
            : ((new Date()).getMonth()).toString();
        this.record.year = new Date().getFullYear().toString();
        this.record.limitRating = "F";
        this.record.includeMonth = "F";
        this.record.useSupplier = "F";
        this.record.setupTypeObj = this.domain && this.domain.letterSetupTypeList && this.domain.letterSetupTypeList.length > 0
            ? this.domain.letterSetupTypeList[0]
            : {};
        this.record.siteCode = '<ALL>';
        this.record.reportOption = "supplier";
        this.record.automateDistribution = "F";
        this.record.revisedBy = this.userData.loginId;
        this.record.dateRevised = "";

        this.record.supplier = "";
        this.record.supplierType = "";
        this.record.printGroup = "";
        this.record.mrpStatus = "";
        this.record.srCategory = "";

        this.record.qualOneMonth = "";
        this.record.delOneMonth = "";
        this.record.overallOneMonth = "";
        this.record.qualThreeMonth = "";
        this.record.delThreeMonth = "";
        this.record.overallThreeMonth = "";
        this.record.qualSixMonth = "";
        this.record.delSixMonth = "";
        this.record.overallSixMonth = "";
        this.record.qualTwelveMonth = "";
        this.record.delTwelveMonth = "";
        this.record.overallTwelveMonth = "";
    }

    prepParamsForReport() {
        let params: SupplierLetterDistributionRequestDTO;
        params.month = this.record.month;
        params.year = this.record.year;
        params.limitRating = this.record.limitRating;
        params.includeMonth = this.record.includeMonth;
        params.useSupplier = this.record.useSupplier;
        params.setupType = (this.record.setupTypeObj && this.record.setupTypeObj.configName) ? this.record.setupTypeObj.configName : "";
        params.reportOption = this.record.reportOption;
        // params.automateDistribution = this.record.automateDistribution;

        params.supplier = this.record.supplier;
        params.siteCode = this.record.siteCode;
        params.useAllSiteCodes = this.record.siteCode == '<ALL>' ? "T" : "F";
        params.businessUnit = this.userData.businessUnit;
        params.supplierType = (this.record.supplierTypeObj && this.record.supplierTypeObj.vendorType && this.record.supplierTypeObj.vendorType.trim() !== "") ? this.record.supplierTypeObj.vendorType : "";
        params.printGroup = this.record.printGroup;
        params.mrpStatus = this.record.mrpStatus && this.record.mrpStatus.trim() !== "" ? this.record.mrpStatus : "";
        params.srCategory = (this.record.srCategoryObj && this.record.srCategoryObj.srCategory) ? this.record.srCategoryObj.srCategory : "";

        params.qualOneMonth = isNaN(parseInt(this.record.qualOneMonth)) ? this.record.qualOneMonth : '=' + this.record.qualOneMonth;
        params.delOneMonth = isNaN(parseInt(this.record.delOneMonth)) ? this.record.delOneMonth : '=' + this.record.delOneMonth;
        params.overallOneMonth = isNaN(parseInt(this.record.overallOneMonth)) ? this.record.overallOneMonth : '=' + this.record.overallOneMonth;
        params.qualThreeMonth = isNaN(parseInt(this.record.qualThreeMonth)) ? this.record.qualThreeMonth : '=' + this.record.qualThreeMonth;
        params.delThreeMonth = isNaN(parseInt(this.record.delThreeMonth)) ? this.record.delThreeMonth : '=' + this.record.delThreeMonth;
        params.overallThreeMonth = isNaN(parseInt(this.record.overallThreeMonth)) ? this.record.overallThreeMonth : '=' + this.record.overallThreeMonth;
        params.qualSixMonth = isNaN(parseInt(this.record.qualSixMonth)) ? this.record.qualSixMonth : '=' + this.record.qualSixMonth;
        params.delSixMonth = isNaN(parseInt(this.record.delSixMonth)) ? this.record.delSixMonth : '=' + this.record.delSixMonth;
        params.overallSixMonth = isNaN(parseInt(this.record.overallSixMonth)) ? this.record.overallSixMonth : '=' + this.record.overallSixMonth;
        params.qualTwelveMonth = isNaN(parseInt(this.record.qualTwelveMonth)) ? this.record.qualTwelveMonth : '=' + this.record.qualTwelveMonth;
        params.delTwelveMonth = isNaN(parseInt(this.record.delTwelveMonth)) ? this.record.delTwelveMonth : '=' + this.record.delTwelveMonth;
        params.overallTwelveMonth = isNaN(parseInt(this.record.overallTwelveMonth)) ? this.record.overallTwelveMonth : '=' + this.record.overallTwelveMonth;

        return params;
    }

    onPaste(event) {
        let value = event.originalEvent.clipboardData.getData('text/plain');
        let newValue = this.generateNewValueOnEdit(event, event.target ? event.target.value : "", value);
        if (!this.validateQualityNumber(newValue)) {
            event.preventDefault();
        } else {
            this.valueChanged();
        }
    }

    validateQualityNumber(value) {
        let numbers = /^[0-9]+$/;
        let symbols = [ '<', '>', '=' ];
        let firstChar = String(value).charAt(0);
        let remaining = String(value).substring(1);

        return this.isAllowedValue(value)
            && (!firstChar || symbols.indexOf(firstChar) >= 0 || numbers.test(firstChar))
            && (!remaining || numbers.test(remaining));
    }

    limitKeypress(event, value) {
        let characterCode = event.which || event.keyCode;
        let character = String.fromCharCode(characterCode);
        let newValue = this.generateNewValueOnEdit(event, value, character);
        ////limit first key press to < or > or a number
        if (!this.validateQualityNumber(newValue)) {
            event.preventDefault();
        } else {
            this.valueChanged();
        }
    }

    generateNewValueOnEdit(event, previousValue, enteredValue) {
        let newValue = previousValue ? previousValue + enteredValue : enteredValue;
        if (event.target && !isNullOrUndefined(event.target.selectionStart) && !isNullOrUndefined(event.target.selectionEnd)) {
            let curValArr = previousValue.split("");
            curValArr.splice(event.target.selectionStart, (event.target.selectionEnd - event.target.selectionStart), enteredValue);
            newValue = curValArr.join("");
        }
        return newValue;
    }

    isAllowedValue(value) {
        let newValue = isNaN(parseInt(value)) ? value : '=' + value;
        return newValue && newValue.length <= 20;
    }

    openAmSupplierFindForm() {
        this.supplierFindFormComponent.showFindForm();
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        this.record.supplier = supplierRowData[0].supplierNumber;
        this.updateSiteCode();
        this.valueChanged();
    }

    validateSupplierAndGetSiteCodes() {
        $log.info("validateSupplierAndGetSiteCodes");
    }

    updateSiteCode() {
        this.siteCodeList = [ '<ALL>' ];
        if (this.record && this.record.supplier) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.record.supplier
            };
            this.letterDistributionFormViewService.getSupplierSites(params).subscribe(data=>{
                if (data.siteCodeList && data.siteCodeList.length > 0) {
                    this.siteCodeList = this.siteCodeList.concat(data.siteCodeList);
                }
            });
        }
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let letterDistributionRecord = this.prepParamsForReport();

        let params: SaveOrUpdateSrLetterDistributionRequestDTO = {
            "srLetterDistributionRecord": {
                ...letterDistributionRecord,
                "businessUnit":           this.userData.businessUnit,
                "distributionName":       this.record.distributionName,
                "distributionDesc":       this.record.distributionDesc,
                "rStatus":                this.domain.newRecord ? "A" : this.record.rStatus,
                "srLetterDistributionPk": this.domain.newRecord ? 0 : this.record.srLetterDistributionPk
            },
            "isNew": this.domain.newRecord
        };

        this.letterDistributionFormViewService.saveOrUpdateSrLetterDistribution(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == MESSAGE_DIALOG_BOX.OK && this.duplicateRecordMessage(data.message)) {
                        $("#distributionName").trigger("focus");
                    }
                });
            } else if (data.srLetterDistributionRecord) {
                if (!params.isNew) {
                    let srLetterDistributionRecord = lodash.cloneDeep(data.srLetterDistributionRecord);
                    let index = this.domain.originalGridData.findIndex(row => lodash.isEqual(row, this.domain.currentSelectedRecord));

                    if (index != -1) {
                        this.domain.originalGridData[index] = srLetterDistributionRecord;
                    }
                    if (lodash.isEqual(this.domain.currentGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = srLetterDistributionRecord;
                    }

                    this.domain.currentSelectedRecord = srLetterDistributionRecord;
                    this.record = srLetterDistributionRecord;
                    this.record = this.handleRecordDropdowns(this.record);
                } else {
                    this.record = data.srLetterDistributionRecord;
                    this.domain.currentGridResults.push(lodash.cloneDeep(this.record));
                    this.domain.originalGridData.push(lodash.cloneDeep(this.record));
                    this.domain.currentSelectedRecord = lodash.cloneDeep(this.record);
                    this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                    this.record = this.handleRecordDropdowns(this.record);
                }
                this.clearDomainFlags();
            }
        });
    }
    clearDomainFlags() {
        throw new Error('Method not implemented.');
    }

    duplicateRecordMessage(message: string) {
        return message == 'DUPLICATE_DISTRIBUTION_LETTER_EXISTS' || message == 'DEACTIVE_DISTRIBUTION_LETTER_EXIST';
    }

    validationCheck() {
        if (!this.record.distributionName) {
            let warningMessage = this.getVariMessage("ENTER_DISTRIBUTION_NAME");
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        } else if (this.domain && (!this.domain.letterSetupTypeList || this.domain.letterSetupTypeList.length == 0)) {
            let warningMessage = this.getVariMessage("MISSING_LETTER_SETUP_TYPE");
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    handleRecordDropdowns(record: LetterDistributionGridDataType) {
        if (record) {
            if (!(record.setupTypeObj && record.setupTypeObj.configName)) {
                record.setupTypeObj = this.handleSetupTypeDropdown(record.setupType);
            }
            if (!(record.supplierTypeObj && record.supplierTypeObj.vendorType)) {
                record.supplierTypeObj = this.handleSupplierTypeDropdown(record.supplierType);
            }
            if (!(record.srCategoryObj && record.srCategoryObj.srCategory)) {
                record.srCategoryObj = this.handleSrCategoryDropdown(record.srCategory);
            }
        }
        return record;
    }

    handleSetupTypeDropdown(configName: string) {
        let setupTypeObj = this.domain.letterSetupTypeList.find(letterSetupType => {
            return letterSetupType.configName == configName;
        }) || {};

        return setupTypeObj;
    }

    handleSupplierTypeDropdown(supplierType: string) {
        let supplierTypeItem = this.domain.supplierTypeList.find(supplierTypeObj => {
            return supplierTypeObj.vendorType == supplierType;
        }) || {};

        return supplierTypeItem;
    }

    handleSrCategoryDropdown(srCategory: string) {
        let srCategoryItem = this.domain.srCategoryList.find(srCategoryObj => {
            return srCategoryObj.srCategory == srCategory;
        }) || {};

        return srCategoryItem;
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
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

    onAutomateDistributionChange() {
        this.recordIsEdited();
        if (this.record.automateDistribution == 'T') {
            this.record.year = '';
            this.record.month = '';
            this.record.supplier = '';
            this.record.siteCode = '';
        }
    }

    getDateToFrmtDateDetailedWithoutAmPm(date: string) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }
}
