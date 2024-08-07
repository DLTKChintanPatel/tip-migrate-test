
import { AfterViewInit, Component, OnInit, ViewChild, Input, EventEmitter, Output } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipPopupService } from './tip-popup.service';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';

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
    popupData: any;
    screenIsViewOnly: boolean = false;
    popupId: number;
    popupView: TipPopupUiElement[];
    record: any;
    lineItem: any;
    moduleSn: number;
    letter: string;
    letterOrd: number;
    isPreview: boolean;
    isRequired: boolean;
    dataEdited: boolean;

    constructor(public tipPopupService: TipPopupService, public tipSharedService: TipSharedService) {   
        this.angularDataService = tipSharedService.angularDataService;
        this.name = 'tipPopup';
    }
    
    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.screenIsViewOnly = false;
        this.popupData = [{ "data": []}];
        this.initialize();
    }
    
    ngAfterViewInit(): void {
        this.popupData = this.popupView.find((element) => element.popupId === this.popupId);
    }

    clickPopupOkFunction() {
        if (this.isPreview || !this.dataEdited) {
            hideModal('#tipPopupModal');
        } else {
            let params: any = this.prepareParamsForOkFunction();
            this.tipPopupService.saveTipPopupData(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                }  {
                    hideModal('#tipPopupModal');
                }
            });
        }
    }

    prepareParamsForOkFunction() {
        let popupParams = {
            popupId: this.popupId,
            businessUnit: this.record.businessUnit, 
            moduleType: this.moduleType,
            letter: this.letter,
            modulesn: this.moduleSn,
            letterOrd: this.letterOrd,
            rstatus: "A",
        };
        // popupParams[this.popupData.model] = {};

        return popupParams;
    }

    showWarningMessage(msg: string) {        
        return this.tipSharedService.messageDialogBoxService.show(this.lang[msg] ? this.lang[msg] : msg, MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData() {
        let params: any = {
            "popupId": this.popupId,
            "modulesn":         this.moduleSn,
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
                // this.popupData = data.popUPList[0]? data.popUPList[0] : {};
            }
        });
    }

    openTipPopup(params: {popupId: number, screenIsViewOnly: boolean, moduleSn?: number, letter?: string,
    record?: any, lineItem?: any, isPreview?: boolean, isRequired?: boolean}) {
        this.popupId = params.popupId;
        this.screenIsViewOnly = params.screenIsViewOnly;
        this.moduleSn = params.moduleSn;
        this.letter = params.letter ? params.letter.charAt(0) : null;
        this.record = params.record;
        this.lineItem = params.lineItem;
        this.letterOrd = params.letter ? params.letter.charCodeAt(0) : 0;
        this.isPreview = params.isPreview;
        this.isRequired = params.isRequired;
        this.popupData = this.popupView.find((element) => element.popupId === this.popupId);
        // if (!this.isPreview) {
        //     this.getPopupData();
        // }
        
        setTimeout(() => {
            showModal('#tipPopupModal');
        }, 0);
    }

    clickPopupCancelFunction() {
        
    }

    clickAudit() {
        let params: any = {
            "modulesn":         this.moduleSn,
            "businessUnit":  this.record?.businessUnit, 
            "letter": this.letter,
            "moduleName": this.moduleType,
            "isPreview" : this.isPreview,
        };
        // this.auditTrailModal.loadComponent().then((element) => {
        //     element.showAuditTrail(params);
        // });
    }

    initialize() {
        this.popupView = [
            {
                "popupId": 11,
                "popupTitle": "NC_CA_POPUP",
                "model": "ncCaPopup1List",
                "moduleType": "NC",
                "auditTrail": false,
                "data": [
                    {
                        "id":             "ncCaLine",
                        "elementType":    "tippopupinput",
                        "displayLabelID": "LINE",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSource":     {},
                        "dataSourceName": "ncLineItem",
                        "bindValue":      "ncLetter",
                        "helpdoc_key":    "LETTER",
                        "cssClass":             "col-sm-1 tip-pop-up-box-small",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div",
                    },
                    {
                        "id":                      "ncCaEffectivity",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "EFFECTIVITY",
                        "isVisible":               true,
                        "isReadOnly":              true,
                        "dataSource":              {},
                        "dataSourceName":          "ncLineItem",
                        "bindValue":               "loginid",
                        "isDrilldown":             true,
                        // "ngChangeEvent":           this.drilldownRevisedBy.bind(this),
                        "helpdoc_key":             "EFFECTIVITY",
                        "cssClass":             "col-sm-1 tip-pop-up-box-medium",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div",
                    },
                    {
                        "id":                      "ncCaWorkCenter",
                        "elementType":             "tippopupsearchableinput",
                        "displayLabelID":          "W_C_CODE",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                        "isReadOnly":              false,
                        "dataSource":              {},
                        "dataSourceName":          "ncRecord",
                        "bindValue":               "workCenter",
                        // "ngChangeEvent":           this.changeWorkCenter.bind(this),
                        // "ngClickEvent":            this.openWorkCenterFindForm.bind(this),
                        // "ngBlurEvent":             this.locationFactoryWorkCenterChanged.bind(this),
                        "maxlength":               30,
                        "isLockIconVisible":       true,
                        "isRequiredIconVisible":   false,
                        "isLookupIconVisible":     true,
                        "isNullIconVisible":       true,
                        "isValidationIconVisible": true,
                        "helpdoc_key":             "WORK_CENTER",
                        "cssClass":             "col-sm-6",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div",
                    },
                    {
                        "id":                      "ncCaRespDept",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "RESP_DEPT",
                        "isVisible":               true,
                        "isReadOnly":              true,
                        "dataSource":              {},
                        "dataSourceName":          "ncLineItem",
                        "bindValue":               "loginid",
                        "isDrilldown":             true,
                        // "ngChangeEvent":           this.drilldownRevisedBy.bind(this),
                        "helpdoc_key":             "RESP_DEPT",
                        "cssClass":             "col-sm-6",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div",
                    },
                    {
                        "id":                      "ncCaRespForImpl",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "RESP_FOR_IMPL",
                        "isVisible":               true,
                        "isReadOnly":              true,
                        "dataSource":              {},
                        "dataSourceName":          "ncLineItem",
                        "bindValue":               "loginid",
                        "isDrilldown":             true,
                        // "ngChangeEvent":           this.drilldownRevisedBy.bind(this),
                        "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY",
                        "cssClass":             "col-sm-7",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div",
                    },
                    {
                        "id":                      "ncCaMfgPurch",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "MFG_PURCH",
                        "isVisible":               true,
                        "isReadOnly":              true,
                        "dataSource":              {},
                        "dataSourceName":          "ncLineItem",
                        "bindValue":               "loginid",
                        "isDrilldown":             true,
                        // "ngChangeEvent":           this.drilldownRevisedBy.bind(this),
                        "helpdoc_key":             "MFG_PURCH",
                        "cssClass":             "col-sm-2",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div",
                    },
                    {
                        "id":                      "ncCaMfgPurchDate",
                        "elementType":             "tippopupdate",
                        "displayLabelID":          "MFG_PURCH_DATE",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                        // "isReadOnly":              this.isDueDateReadOnly(),
                        "dataSource":              {},
                        "dataSourceName":          "ncRecord",
                        "bindValue":               "dueDate",
                        "max":                     "9999-12-31",
                        "min":                     "1900-01-01",
                        // "ngChangeEvent":           this.dataModified.bind(this),
                        "isLockIconVisible":       true,
                        "isRequiredIconVisible":   false,
                        "isLookupIconVisible":     false,
                        "isNullIconVisible":       false,
                        "isValidationIconVisible": false,
                        "helpdoc_key":             "DATE_DUE",
                        "cssClass":             "col-sm-5",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div",
                    },
                    {
                        "id":                      "ncCaQaSupr",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "QA_SUPERVISOR",
                        "isVisible":               true,
                        "isReadOnly":              true,
                        "dataSource":              {},
                        "dataSourceName":          "ncLineItem",
                        "bindValue":               "loginid",
                        "isDrilldown":             true,
                        // "ngChangeEvent":           this.drilldownRevisedBy.bind(this),
                        "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY",
                        "cssClass":             "col-sm-2 tip-pop-up-box-medium",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div",
                    },
                    {
                        "id":                      "ncCaQaSuprDate",
                        "elementType":             "tippopupdate",
                        "displayLabelID":          "QA_SUPERVISOR_DATE",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                        // "isReadOnly":              this.isDueDateReadOnly(),
                        "dataSource":              {},
                        "dataSourceName":          "ncRecord",
                        "bindValue":               "dueDate",
                        "max":                     "9999-12-31",
                        "min":                     "1900-01-01",
                        // "ngChangeEvent":           this.dataModified.bind(this),
                        "isLockIconVisible":       true,
                        "isRequiredIconVisible":   false,
                        "isLookupIconVisible":     false,
                        "isNullIconVisible":       false,
                        "isValidationIconVisible": false,
                        "helpdoc_key":             "DATE_DUE",
                        "cssClass":             "col-sm-5",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div",
                    },
                    {
                        "id":                "ncCaCaReq",
                        "elementType":       "tippopupcheckbox",
                        "displayLabelID":    "CA_REQUIRED",
                        "isVisible":         true,
                        "isReadOnly":        false,
                        // "ngChangeEvent":     this.enableDisableTaskPlanButton.bind(this),
                        "dataSource":        {},
                        "dataSourceName":    "ncLineItem",
                        "bindValue":         "detailTaskPlanReq",
                        "helpdoc_key":       "TASK_PLAN_REQUIRED",
                        // "cssClass":             "col-sm-1",
                        "cssClassLabel":             "col-sm-10",
                        "cssClassParent":      "col-sm-3 tip-pop-up-parent-div",
                    },
                    {
                        "id":                      "ncCaCanumber",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "CANUMBER",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                        "isReadOnly":              false,
                        "dataSource":              {},
                        "dataSourceName":          "ncRecord",
                        "bindValue":               "customerNcnumber",
                        // "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               40,
                        "isLockIconVisible":       false,
                        "isRequiredIconVisible":   true,
                        "isLookupIconVisible":     false,
                        "isNullIconVisible":       false,
                        "isValidationIconVisible": false,
                        "helpdoc_key":             "CUSTOMER_NUM",
                        "cssClass":             "col-sm-9",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-6 tip-pop-up-parent-div",
                    },
                    {
                        "id":                      "ncCaCaStatus",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "CA_STATUS",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                        "isReadOnly":              false,
                        "dataSource":              {},
                        "dataSourceName":          "ncRecord",
                        "bindValue":               "customerNcnumber",
                        // "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               40,
                        "isLockIconVisible":       false,
                        "isRequiredIconVisible":   true,
                        "isLookupIconVisible":     false,
                        "isNullIconVisible":       false,
                        "isValidationIconVisible": false,
                        "helpdoc_key":             "CA_STATUS",
                        "cssClass":             "col-sm-5 tip-pop-up-box-small",
                        "cssClassLabel":             "col-sm-7",
                        "cssClassParent":      "col-sm-3 tip-pop-up-parent-div",
                    },
                ]
            },
        ];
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

