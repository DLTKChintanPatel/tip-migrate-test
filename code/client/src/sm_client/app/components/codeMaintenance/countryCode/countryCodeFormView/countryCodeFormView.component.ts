// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
// var template = require('./countryCodeFormView.html');
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { CountryCodeFormViewService } from './countryCodeFormView.service';
import { CountryCodeDomain } from '../countryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { dateToFrmtDateDetailed } from '../../../../utils/dateUtils';
import { SaveCountryCodeRequestDTO } from '../../../../common/dataservice/dto/saveCountryCodeRequestDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import {uiLayoutUtils} from '../../../../utils/uiLayoutUtils'
import { TipQaUiElement } from '../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GCountryCode } from 'src/sm_client/app/common/dataservice/domain/gCountryCode.model';


@Component({
    selector: 'country-code-form-view',
    templateUrl: './countryCodeFormView.html'
})
export class CountryCodeFormView extends BaseComponentController implements OnInit, OnDestroy {
    countryCodeFormViewService: CountryCodeFormViewService;
    dataService: DataService;
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newCountryCodeRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    testView: TipQaUiElement[];
    closureAttachSettings: TipAttachmentSettings;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(countryCodeFormViewService: CountryCodeFormViewService, dataService: DataService,
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("countryCodeFormView", dataService, uiRouter, countryCodeDomain, tipSharedService);

        this.countryCodeFormViewService = countryCodeFormViewService;
        this.domain = countryCodeDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
	    this.record = {};
        this.loadUILayout
        
        // Testing TipqaUi
        
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.closureAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "APQ",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":      13,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.closureAttachSettings );
        this.record.optionValues = [
            {
                "id":   "A",
                "name": this.getVariMessage("ATTRIBUTE"),
                "group": "- identification -",
                "disabled": true
            },
            {
                "id":   "B",
                "name": this.getVariMessage("BI_LATETERAL"),
                "group": "- disposition -"
            },
            {
                "id":   "U",
                "name": this.getVariMessage("UNILATERAL"),
                "group": "- identification -"
            },
            {
                "id":   "N",
                "name": this.getVariMessage("UNILATERAL_MIN_ONLY"),
                "group": "- disposition -",
                "disabled": true
            },
            {
                "id":   "X",
                "name": this.getVariMessage("UNILATERAL_MAX_ONLY"),
                "group": "- closure -"
            },
            {
                "id":   "M",
                "name": this.getVariMessage("UNILATERAL_MIN_MAX"),
                "group": "- closure -"
            },
            {
                "id":   "T",
                "name": this.getVariMessage("TARGET_ONLY"),
                "group": "- closure -",
                "disabled": true
            },
            {
                "id":   "D",
                "name": this.getVariMessage("DATA_COLLECTION"),
                "group": "- identification -"
            },
            {
                "id":   "P",
                "name": this.getVariMessage("POSITION"),
                "group": "- disposition -",
                "disabled": true
            }
        ];
        this.record.optionValuesWOG = [
            {
                "id":   "A",
                "name": this.getVariMessage("ATTRIBUTE"),
                "disabled": true
            },
            {
                "id":   "B",
                "name": this.getVariMessage("BI_LATETERAL"),
            },
            {
                "id":   "U",
                "name": this.getVariMessage("UNILATERAL"),
            },
            {
                "id":   "N",
                "name": this.getVariMessage("UNILATERAL_MIN_ONLY"),
            },
            {
                "id":   "X",
                "name": this.getVariMessage("UNILATERAL_MAX_ONLY"),
            },
            {
                "id":   "M",
                "name": this.getVariMessage("UNILATERAL_MIN_MAX"),
            },
            {
                "id":   "T",
                "name": this.getVariMessage("TARGET_ONLY"),
            },
            {
                "id":   "D",
                "name": this.getVariMessage("DATA_COLLECTION"),
            },
            {
                "id":   "P",
                "name": this.getVariMessage("POSITION"),
                "disabled": true
            }
        ];
        this.record.countryName = "F";
        this.domain.modifiedLang = this.vari[0];
        this.testView = [
            {
                "id":                      "durationOnlyLabel",
                "elementType":             "button",
                "displayLabelID":          "SHELF_LIFE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "ngClickEvent":            this.codeMaintenanceFormViewComponent.valueChanged.bind(this.codeMaintenanceFormViewComponent),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isValidationIconDisabled": false,
            },
            {
                "id":                      "dateModified",
                "elementType":             "input",
                "displayLabelID":          "PRIMARY_DOCUMENT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSource":              this.record,
                "ngBlurEvent":             this.codeMaintenanceFormViewComponent.valueChanged.bind(this.codeMaintenanceFormViewComponent),
                "ngClickEvent":             this.codeMaintenanceFormViewComponent.valueChanged.bind(this.codeMaintenanceFormViewComponent),
                "startStampClickEvent":     this.domain.clearFlags.bind(this.domain),
                "ngChangeEvent":           this.codeMaintenanceFormViewComponent.valueChanged.bind(this.codeMaintenanceFormViewComponent),
                "bindValue":               "countryName",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isAddButtonEnable": true,
                "isValidationIconDisabled": false,
                "typeCodeSetup":            false,
                "isViewOnlyUser":           false,
                "helpdoc_key":             "PRIMARY_DOCUMENT",
                "spcDataEntryListContainer": "container",
                "spcDataEntryList":         this.domain.originalGridData,
                "spcDataEntryGenericName":     "genName",
                "spcDataEntryListConfig":   GridComponent.getGridDefaultConfig("container"),
                "showSpcDataEntryGrid": true,
                "labelEditEnabled": true,
                "localizationService": this.domain
            },
            {
                "id":                      "countryName",
                "elementType":             "tristatecheckbox",
                "displayLabelID":          "DM_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              true,
                "drawRedBorder":           false,
                "dataSource":               this.record,
                "bindValue":               "countryName",
                "ngEnterEvent":             this.codeMaintenanceFormViewComponent.valueChanged.bind(this.codeMaintenanceFormViewComponent),
                "ngChangeEvent":             this.codeMaintenanceFormViewComponent.valueChanged.bind(this.codeMaintenanceFormViewComponent),
                "duration":               9,
                "max":               '2099-12-31',
                "min":               '1899-12-31',
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isValidationIconDisabled": false,
                "ngClickEvent":          this.domain.clearFlags.bind(this.domain),
                "helpdoc_key":             "DM_NUMBER",
                "assetInputType": "assetNumber",
                "dropdownselection": "optionValues",
                "codePropertyName": "name",
                "descriptionPropertyName": "group",
                    // "labelEditEnabled": true,
                    // "localizationService": this.domain
            },
            {
                "id":                      "whoModified",
                "elementType":             'QBchoicemulti',
                "displayLabelID":          "PRIMARY_DOCUMENT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "dataSource":              this.record,
                "clearEvent":             this.codeMaintenanceFormViewComponent.valueChanged.bind(this.codeMaintenanceFormViewComponent),
                "ngClickEvent":     this.codeMaintenanceFormViewComponent.valueChanged.bind(this.codeMaintenanceFormViewComponent),
                "bindValue":               "whoModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isValidationIconDisabled": false,
                "typeCodeSetup": true,
                "isViewOnlyUser": false,
                    // "labelEditEnabled": true,
                    // "localizationService": this.domain,
                "radioGroupOptions": [
                    {
                        "displayKey": "aa",
                        "displayValue": "AA"
                    },
                    {
                        "displayKey": "bb",
                        "displayValue": "BB"
                    },
                    {
                        "displayKey": "cc",
                        "displayValue": "CC"
                    }
                ],
                "ngChangeEvent": this.domain.clearFlags.bind(this.domain),
                "helpdoc_key":             "PRIMARY_DOCUMENT",
                "dropdownselection": this.record.optionValues,
                "showCheckbox": true,
                "bindCheckboxValue": this.record.countryName
            },
            {
                "id":                      "countryName",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLOSURE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "attachmentSettings":  this.closureAttachSettings,
                "attachmentSaveEvent": this.codeMaintenanceFormViewComponent.valueChanged.bind(this.codeMaintenanceFormViewComponent),
                "dataSource":          this.record,
                "displayButtonID":         "INSERT",
                "ngClickEvent":        this.domain.clearFlags.bind(this.domain),
                "bindValue":               "countryName",
                // "width":                   "col-md-12",
                "zoomMemoEvent":       this.domain.clearFlags.bind(this.domain),
                "disableResize":           false,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isValidationIconDisabled": false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            }
        ];
        // let subElements = [];
        // for (let j = 0; j < 3; j++) {
        //     let elem = lodash.cloneDeep(this.testView[2]);
        //     // let elem: TipQaUiElement;
        //     elem.isRequired = true;
        //     this.testView[2].isRequired = this.testView[2].isRequired || elem.isRequired;
        //     elem.drawRedBorder = elem.isRequired;
        //     let label;
        //     if (this.testView[2].assetInputType == 'assetNumber') {
        //         label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
        //     } else if (this.testView[2].assetInputType == 'assetFamily') {
        //         label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
        //     }
        //     elem.label = label.replace('%1%', 'test');
        //     elem.id = this.testView[2].id + "-" + j;
        //     elem.ngBlurEvent = this.codeMaintenanceFormViewComponent.valueChanged.bind(this.codeMaintenanceFormViewComponent);
        //     elem.ngFocusEvent = this.domain.clearFlags.bind(this.domain);
        //     elem.maxlength = 32;
        //     elem.hasValidInput = true;
        //     elem.labelOrig = elem.label;
        //     elem.groupNo = j;
        //     elem.bindValue = "countryName";
        //     subElements.push(elem);
        // }
        // this.testView[2].subElements = subElements;
        // this.testView[1].spcDataEntryListConfig.columns = [
        //     {
        //         alignment: 'center',
        //         dataField: 'countryCode',
        //         caption: this.vari[0]["COUNTRY_CODE"]
        //     },
        //     {
        //         alignment: 'center',
        //         dataField: 'countryName',
        //         caption: this.vari[0]["COUNTRY_NAME"]
        //     },
        //     {
        //         alignment: 'center',
        //         dataField: 'whoModified',
        //         caption: this.vari[0]["REVISED_BY"]
        //     },
        //     {
        //         alignment: 'center',
        //         dataField: 'dateModifiedValue',
        //         caption: this.vari[0]["DATE_REVISED"],
        //         dataType : 'date'
        //     }
        // ];
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.testView);
            uiLayoutUtils.createAndLoadLookUpMap([ this.testView ]);
            uiLayoutUtils.setScreenViewOnly([ this.testView ]);
            uiLayoutUtils.restoreScreenViewable([ this.testView ]);
            uiLayoutUtils.activateTypeCodeSetup([ this.testView ]);
    }

    validationCheck() {
        if (!this.record.countryCode) {
            let warningMessage = this.vari[0].ENTER_COUNTRY_CODE;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params: SaveCountryCodeRequestDTO = {
            "gCountryCode": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
        };

        this.countryCodeFormViewService.saveOrUpdateCountryCode(params)
            .subscribe(data => {
                if (data.message) {
                    let message = data.message;
                    let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if (data.gCountryCode) {
                    let countryCodeRecord = data.gCountryCode;
                    countryCodeRecord["dateModifiedValue"] = dateToFrmtDateDetailed(countryCodeRecord.dateModified);
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(countryCodeRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(countryCodeRecord);
                    this.domain.clearFlags();
                }
            });
    }

    filterBy(record: GCountryCode, item: GCountryCode) {
        return record.countryCode == item.countryCode;
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
