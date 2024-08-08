
import { Component, OnInit, ViewChild, Input, EventEmitter, Output, ChangeDetectorRef, AfterViewInit, ViewChildren, QueryList } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipPopupService } from './tip-popup.service';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { TipPopupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestDTO.model';
import { TipPopupRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestResponseDTO.model';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { TipQaUiComponent } from '../tip-qa-ui/tip-qa-ui.component';
import { convertDateBeforeSavingToDb } from 'src/sm_client/app/utils/tipUtils';
import lodash from 'lodash';

@Component({
    selector: 'tip-popup',
    templateUrl: './tip-popup.html'
})
export class TipPopupComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Input() moduleType: any;
    angularDataService: AngularDataService;
    userData: any;
    name: string;
    currentPopupData: any;
    currentPopupInfo: TipPopupUiElement;
    screenIsViewOnly: boolean = false;
    popupId: number;
    popupView: TipPopupUiElement[];
    record: any;
    lineItem: any;
    letter: string;
    letterOrd: number;
    isPreview: boolean;
    isRequired: boolean;
    dataEdited: boolean;
    @ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;

    constructor(public tipPopupService: TipPopupService, public tipSharedService: TipSharedService, public changeDetector: ChangeDetectorRef) {   
        this.angularDataService = tipSharedService.angularDataService;
        this.name = 'tipPopup';
    }
    
    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.screenIsViewOnly = false;
        this.currentPopupInfo = { 
            "data": [],
            "popupId": 0,
            "popupTitle": "",
            "model": "",
            "moduleType": "",
            "auditTrail": false,
        };
        this.currentPopupData = {};
        this.initialize();
    }

    ngAfterViewInit() {
        this.updateViews();
    }

    clickPopupOkFunction() {
        if (this.isPreview || !this.dataEdited) {
            hideModal('#tipPopupModal');
        } else {
            let params: TipPopupRequestResponseDTO = this.prepareParamsForOkFunction();
            this.tipPopupService.saveTipPopupData(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    hideModal('#tipPopupModal');
                }
            });
        }
    }

    prepareParamsForOkFunction() {
        let popupParams: TipPopupRequestResponseDTO = {
            popupId: this.popupId,
            moduleType: this.moduleType,
        };
        let params = lodash.cloneDeep(this.currentPopupData);
        popupParams[this.currentPopupInfo.model] = [convertDateBeforeSavingToDb(params, this.currentPopupInfo.data)];
        return popupParams;
    }

    showWarningMessage(msg: string) {        
        return this.tipSharedService.messageDialogBoxService.show(this.lang[msg] ? this.lang[msg] : msg, MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData() {
        let params: TipPopupRequestDTO = {
            "popupId": this.popupId,
            "businessUnit": this.record.businessUnit, 
            "letter": this.letter,
            "moduleName": this.moduleType,
            "fromAuditTrail": false, 
            "rStatus": "A"
        };

        this.tipPopupService.getTipPopupData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.currentPopupData = data[this.currentPopupInfo.model] ? data[this.currentPopupInfo.model][0] : {};
                this.updateViews();
            }
        });
    }

    openTipPopup(params: {popupId: number, screenIsViewOnly: boolean, letter?: string,
    record?: any, lineItem?: any, isPreview?: boolean, isRequired?: boolean}) {
        this.popupId = params.popupId;
        this.screenIsViewOnly = params.screenIsViewOnly;
        this.letter = params.letter ? params.letter.charAt(0) : null;
        this.record = params.record;
        this.lineItem = params.lineItem;
        this.letterOrd = params.letter ? params.letter.charCodeAt(0) : 0;
        this.isPreview = params.isPreview;
        this.isRequired = params.isRequired;
        this.currentPopupInfo = this.popupView.find((element) => element.popupId === this.popupId);
        if (!this.isPreview) {
            this.getPopupData();
        }
        
        setTimeout(() => {
            showModal('#tipPopupModal');
        }, 0);
    }

    clickPopupCancelFunction() {
        
    }

    clickAudit() {
        let params: any = {
            "businessUnit":  this.record?.businessUnit, 
            "letter": this.letter,
            "moduleName": this.moduleType,
            "isPreview" : this.isPreview,
        };
        // this.auditTrailModal.loadComponent().then((element) => {
        //     element.showAuditTrail(params);
        // });
    }

    updateViews(): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.currentPopupInfo.data);
        this.updateUiElementDataSource();
    }

    updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = [this.currentPopupInfo.data];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

    initialize() {
        this.popupView = [
            {
                "popupId": 11,
                "popupTitle": "NC_CA_POPUP",
                "model": "ncCaPopupList",
                "moduleType": "NC",
                "auditTrail": false,
                "data": [
                    {
                        "id":             "ncCaLine",
                        "elementType":    "tippopupinput",
                        "displayLabelID": "LINE",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource":     this.currentPopupData,
                        "dataSourceName": "currentPopupData",
                        "bindValue":      "ncLetter",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "helpdoc_key":    "LETTER",
                        "cssClass":             "col-sm-1 tip-pop-up-box-1 form-control",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaEffectivity",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "EFFECTIVITY",
                        "isVisible":               true,
                        "isReadOnly":              false,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "effectivity",
                        "isDrilldown":             true,
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "helpdoc_key":             "EFFECTIVITY",
                        "cssClass":             "col-sm-1 tip-pop-up-box-3 form-control",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaWorkCenter",
                        "elementType":             "tippopupsearchableinput",
                        "displayLabelID":          "W_C_CODE",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                        "isReadOnly":              false,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "wcCode",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        // "ngClickEvent":            this.openWorkCenterFindForm.bind(this),
                        // "ngBlurEvent":             this.locationFactoryWorkCenterChanged.bind(this),
                        "maxlength":               30,
                        "isLockIconVisible":       true,
                        "isRequiredIconVisible":   false,
                        "isLookupIconVisible":     true,
                        "isNullIconVisible":       true,
                        "isValidationIconVisible": true,
                        "helpdoc_key":             "WORK_CENTER",
                        "cssClass":             "col-sm-6 form-control tip-pop-up-box-4",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaRespDept",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "RESP_DEPT",
                        "isVisible":               true,
                        "isReadOnly":              false,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "respDept",
                        "isDrilldown":             true,
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "helpdoc_key":             "RESP_DEPT",
                        "cssClass":             "col-sm-6 form-control tip-pop-up-box-3",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaRespForImpl",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "RESP_FOR_IMPL",
                        "isVisible":               true,
                        "isReadOnly":              false,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "respForImpl",
                        "isDrilldown":             true,
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY",
                        "cssClass":             "col-sm-7 form-control tip-pop-up-box-4",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaMfgPurch",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "MFG_PURCH",
                        "isVisible":               true,
                        "isReadOnly":              false,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "mfgPurch",
                        "isDrilldown":             true,
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "helpdoc_key":             "MFG_PURCH",
                        "cssClass":             "col-sm-2 form-control",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaMfgPurchDate",
                        "elementType":             "tippopupdate",
                        "displayLabelID":          "MFG_PURCH_DATE",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                         "isReadOnly":              false,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "mfgPurchDate",
                        "max":                     "9999-12-31",
                        "min":                     "1900-01-01",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "isLockIconVisible":       true,
                        "isRequiredIconVisible":   false,
                        "isLookupIconVisible":     false,
                        "isNullIconVisible":       false,
                        "isValidationIconVisible": false,
                        "helpdoc_key":             "DATE_DUE",
                        "cssClass":             "col-sm-5 form-control",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaQaSupr",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "QA_SUPERVISOR",
                        "isVisible":               true,
                        "isReadOnly":              false,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "qaSupvr",
                        "isDrilldown":             true,
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY",
                        "cssClass":             "col-sm-2 tip-pop-up-box-3 form-control",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaQaSuprDate",
                        "elementType":             "tippopupdate",
                        "displayLabelID":          "QA_SUPERVISOR_DATE",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                        "isReadOnly":              false,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "qaSupvrDate",
                        "max":                     "9999-12-31",
                        "min":                     "1900-01-01",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "isLockIconVisible":       true,
                        "isRequiredIconVisible":   false,
                        "isLookupIconVisible":     false,
                        "isNullIconVisible":       false,
                        "isValidationIconVisible": false,
                        "helpdoc_key":             "DATE_DUE",
                        "cssClass":             "col-sm-5 form-control",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                "ncCaCaReq",
                        "elementType":       "tippopupcheckbox",
                        "displayLabelID":    "CA_REQUIRED",
                        "isVisible":         true,
                        "isReadOnly":        false,
                       "ngChangeEvent":           this.dataModified.bind(this),
                        "dataSource":                  this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":         "caReq",
                        "helpdoc_key":       "TASK_PLAN_REQUIRED",
                        // "cssClass":             "col-sm-1",
                        "cssClassLabel":             "col-sm-10",
                        "cssClassParent":      "col-sm-3 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaCanumber",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "CANUMBER",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                        "isReadOnly":              false,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "caNumber",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               40,
                        "isLockIconVisible":       false,
                        "isRequiredIconVisible":   true,
                        "isLookupIconVisible":     false,
                        "isNullIconVisible":       false,
                        "isValidationIconVisible": false,
                        "helpdoc_key":             "CUSTOMER_NUM",
                        "cssClass":             "col-sm-7 form-control",
                        "cssClassLabel":             "col-sm-5",
                        "cssClassParent":      "col-sm-5 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaCaStatus",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "CA_STATUS",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                        "isReadOnly":              false,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "caStatus",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               40,
                        "isLockIconVisible":       false,
                        "isRequiredIconVisible":   true,
                        "isLookupIconVisible":     false,
                        "isNullIconVisible":       false,
                        "isValidationIconVisible": false,
                        "helpdoc_key":             "CA_STATUS",
                        "cssClass":             "col-sm-5 tip-pop-up-box-1 form-control",
                        "cssClassLabel":             "col-sm-7",
                        "cssClassParent":      "col-sm-4 tip-pop-up-parent-div form-inline",
                    },
                ]
            },
        ];
    }

    dataModified() {
        this.dataEdited = true;
    }
}

interface TipPopupUiElement {
    popupId: number;
    popupTitle: string;
    model: string;
    moduleType: string;
    auditTrail: boolean;
    data: TipQaUiElement[];
}

