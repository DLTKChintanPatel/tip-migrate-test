
import { Component, OnInit, Input, AfterViewInit, ViewChild, Output, EventEmitter } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipPopupService } from './tip-popup.service';
import { MESSAGE_DIALOG_BOX, TIP_POPUP_IDS } from '../../common/enums-angular';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { TipPopupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestDTO.model';
import { TipPopupRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestResponseDTO.model';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { convertDateBeforeSavingToDb } from 'src/sm_client/app/utils/tipUtils';
import lodash from 'lodash';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from '../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';

@Component({
    selector: 'tip-popup',
    templateUrl: './tip-popup.html'
})
export class TipPopupComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Input() moduleType: any;
    @Output() onOkClicked = new EventEmitter<popupOkClickType>();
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

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    additionalParams: any;
    moduleSn: any;
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(element);
    }

    constructor(public tipPopupService: TipPopupService, public tipSharedService: TipSharedService) {   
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
        this.buildPopupView();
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

        if (!this.screenIsViewOnly) {
            this.onOkClicked.emit({record: this.record, letter: this.letter});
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

    getPopupData(): Promise<string> {
        if (this.isPreview) {
            return Promise.resolve('');
        } else {
            return new Promise((resovle) => {
                let params: TipPopupRequestDTO = {
                    "moduleSn": this.moduleSn,
                    "popupId": this.popupId,
                    "businessUnit": this.record.businessUnit, 
                    "letter": this.letter,
                    "moduleName": this.moduleType,
                    "fromAuditTrail": false, 
                    "rStatus": "A"
                };
                return this.tipPopupService.getTipPopupData(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.currentPopupData = data[this.currentPopupInfo.model] ? data[this.currentPopupInfo.model][0] : {};
                    }
                    resovle('');
                });
            });
        }
    }

    openTipPopup(params: {popupId: number, screenIsViewOnly: boolean, letter?: string,
    record?: any, lineItem?: any, isPreview?: boolean, isRequired?: boolean, additionalParams?, moduleSn?: number}) {
        this.popupId = params.popupId;
        this.moduleSn = params.moduleSn;
        this.screenIsViewOnly = params.screenIsViewOnly;
        this.letter = params.letter ? params.letter.charAt(0) : null;
        this.record = params.record;
        this.lineItem = params.lineItem;
        this.letterOrd = params.letter ? params.letter.charCodeAt(0) : 0;
        this.isPreview = params.isPreview;
        this.isRequired = params.isRequired;
        this.additionalParams = params.additionalParams;
        this.buildPopupView();
        this.currentPopupInfo = this.popupView.find((element) => element.popupId === this.popupId);
        this.getPopupData().then(() => {
            this.updateViews();
        });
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

    buildPopupView() {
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
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "effectivity",
                        "isDrilldown":             true,
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               12,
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
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "wcCode",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "ngClickEvent":            this.openWorkCenterFindForm.bind(this),
                        "maxlength":               30,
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
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "respDept",
                        "maxlength":               10,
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
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "respForImpl",
                        "maxlength":               30,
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
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "mfgPurch",
                        "maxlength":               8,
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
                         "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "mfgPurchDate",
                        "max":                     "9999-12-31",
                        "min":                     "1900-01-01",
                        "ngChangeEvent":           this.dataModified.bind(this),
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
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "qaSupvr",
                        "maxlength":               8,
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
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "qaSupvrDate",
                        "max":                     "9999-12-31",
                        "min":                     "1900-01-01",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "helpdoc_key":             "DATE_DUE",
                        "cssClass":             "col-sm-5 form-control",
                        "cssClassLabel":             "col-sm-3",
                        "cssClassParent":      "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                    "ncCaCaReq",
                        "elementType":           "tippopupcheckbox",
                        "displayLabelID":        "CA_REQUIRED",
                        "isVisible":              true,
                        "isReadOnly":             this.screenIsViewOnly,
                        "ngChangeEvent":          this.dataModified.bind(this),
                        "dataSource":             this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "caReq",
                        "helpdoc_key":             "TASK_PLAN_REQUIRED",
                        "cssClassLabel":             "col-sm-10",
                        "cssClassParent":           "col-sm-3 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncCaCanumber",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "CANUMBER",
                        "isVisible":               true,
                        "drawRedBorder":           false,
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "caNumber",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               10,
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
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "caStatus",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               3,
                        "helpdoc_key":             "CA_STATUS",
                        "cssClass":             "col-sm-5 tip-pop-up-box-1 form-control",
                        "cssClassLabel":             "col-sm-7",
                        "cssClassParent":      "col-sm-4 tip-pop-up-parent-div form-inline",
                    },
                ]
            },









            {
                "popupId": TIP_POPUP_IDS.NC_PREDISP_POPUP_2,
                "popupTitle": "NC_PREDISP_POPUP_2",
                "model": "ncPreDispPopup2List",
                "moduleType": "NC",
                "auditTrail": false,
                "data": [
                    {
                        "id":                      "ncPredispPopup2RefDoc",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "REFERENCE_DOCUMENT",
                        "isVisible":               true,
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "refDoc",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               12,
                        // "helpdoc_key":             "REFERENCE_DOCUMENT",
                        "cssClass":                "col-sm-1 tip-pop-up-box-3 form-control",
                        "cssClassLabel":           "col-sm-5",
                        "cssClassParent":          "col-sm-7 tip-pop-up-parent-div form-inline",
                    },

                    {
                        "id":                      "ncPredispPopup2BPRev",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "B_P_REV",
                        "isVisible":               true,
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "bPRev",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               3,
                        // "helpdoc_key":             "B_P_REV",
                        "cssClass":                "col-sm-1 tip-pop-up-box-1 form-control",
                        "cssClassLabel":           "col-sm-5",
                        "cssClassParent":          "col-sm-5 tip-pop-up-parent-div form-inline",
                    },

                    {
                        "id":                       "ncPredispPopup2Experimental",
                        "elementType":              "tippopupcheckbox",
                        "displayLabelID":           "EXPERIMENTAL",
                        "isVisible":                true,
                        "isReadOnly":               this.screenIsViewOnly,
                        "ngChangeEvent":            this.dataModified.bind(this),
                        "dataSource":               this.currentPopupData,
                        "dataSourceName":           "currentPopupData",
                        "bindValue":                "experimental",
                        // "helpdoc_key":              "EXPERIMENTAL",
                        "cssClass":                "col-sm-1",
                        "cssClassLabel":            "col-sm-5",
                        "cssClassParent":           "col-sm-7 tip-pop-up-parent-div form-inline",
                    },
                  
                    {
                        "id":                      "ncPredispPopup2BPShtNbr",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "BP_SHT_NMBR",
                        "isVisible":               true,
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "bPShtNbr",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               3,
                        // "helpdoc_key":             "BP_SHT_NMBR",
                        "cssClass":                "col-sm-1 tip-pop-up-box-1 form-control",
                        "cssClassLabel":           "col-sm-5",
                        "cssClassParent":          "col-sm-5 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncPredispPopup2InspectionOp",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "INSPECTION_OPERATION",
                        "isVisible":               true,
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "inspectionOperation",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               5,
                        // "helpdoc_key":             "INSPECTION_OPERATION",
                        "cssClass":                "col-sm-1 tip-pop-up-box-2 form-control",
                        "cssClassLabel":           "col-sm-5",
                        "cssClassParent":          "col-sm-7 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncPredispPopup2BPZone",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "B_P_ZONE",
                        "isVisible":               true,
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "bPZone",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               5,
                        // "helpdoc_key":             "B_P_ZONE",
                        "cssClass":                "col-sm-1 tip-pop-up-box-2 form-control",
                        "cssClassLabel":           "col-sm-5",
                        "cssClassParent":          "col-sm-5 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncPredispPopup2history",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "HISTORY",
                        "isVisible":               true,
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "history",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               5,
                        // "helpdoc_key":             "HISTORY",
                        "cssClass":                "col-sm-1 tip-pop-up-box-2 form-control",
                        "cssClassLabel":           "col-sm-5",
                        "cssClassParent":          "col-sm-7 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                       "ncPredispPopup2CostPlus",
                        "elementType":              "tippopupcheckbox",
                        "displayLabelID":           "COST_PLUS",
                        "isVisible":                true,
                        "isReadOnly":               this.screenIsViewOnly,
                        "ngChangeEvent":            this.dataModified.bind(this),
                        "dataSource":               this.currentPopupData,
                        "dataSourceName":           "currentPopupData",
                        "bindValue":                "costPlus",
                        // "helpdoc_key":              "COST_PLUS",
                        "cssClass":                "col-sm-1",
                        "cssClassLabel":            "col-sm-5",
                        "cssClassParent":           "col-sm-5 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncPredispPopup2RFactor",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "R_FACTOR",
                        "isVisible":               true,
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "rFactor",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               3,
                        // "helpdoc_key":             "R_FACTOR",
                        "cssClass":                "col-sm-5 tip-pop-up-box-1 form-control",
                        "cssClassLabel":           "col-sm-5",
                        "cssClassParent":          "col-sm-7 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncPredispPopup2PartTime",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "PART_TIME",
                        "isVisible":               true,
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "partTime",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               10,
                        // "helpdoc_key":             "PART_TIME",
                        "cssClass":                "col-sm-5 form-control",
                        "cssClassLabel":           "col-sm-5",
                        "cssClassParent":          "col-sm-5 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                      "ncPredispPopup2BPNmbr",
                        "elementType":             "tippopupinput",
                        "displayLabelID":          "B_P_NMBR",
                        "isVisible":               true,
                        "isReadOnly":              this.screenIsViewOnly,
                        "dataSource":              this.currentPopupData,
                        "dataSourceName":          "currentPopupData",
                        "bindValue":               "bPNmbr",
                        "ngChangeEvent":           this.dataModified.bind(this),
                        "maxlength":               20,
                        // "helpdoc_key":             "B_P_NMBR",
                        "cssClass":                "col-sm-1 tip-pop-up-box-3 form-control",
                        "cssClassLabel":           "col-sm-5",
                        "cssClassParent":          "col-sm-7 tip-pop-up-parent-div form-inline",
                    }, 
                    {
                        "id":                       "ncPredispPopup2TrackingNumber",
                        "elementType":              "tippopupcheckbox",
                        "displayLabelID":           "TRACKING_NUMBER",
                        "isVisible":                true,
                        "isReadOnly":               this.screenIsViewOnly,
                        "ngChangeEvent":            this.dataModified.bind(this),
                        "dataSource":               this.currentPopupData,
                        "dataSourceName":           "currentPopupData",
                        "bindValue":                "trackingNumber",
                        // "helpdoc_key":              "TRACKING_NUMBER",
                        "cssClass":                "col-sm-1",
                        "cssClassLabel":            "col-sm-6",
                        "cssClassParent":           "col-sm-5 tip-pop-up-parent-div form-inline",
                    },
                    {
                        "id":                       "ncPredispPopup2InspCmplt",
                        "elementType":              "tippopupcheckbox",
                        "displayLabelID":           "INSP_COMPLETE",
                        "isVisible":                true,
                        "isReadOnly":               this.screenIsViewOnly,
                        "ngChangeEvent":            this.dataModified.bind(this),
                        "dataSource":               this.currentPopupData,
                        "dataSourceName":           "currentPopupData",
                        "bindValue":                "inspectionComplete",
                        // "helpdoc_key":              "INSP_COMPLETE",
                        "cssClass":                "col-sm-1",
                        "cssClassLabel":            "col-sm-6",
                        "cssClassParent":           "col-sm-12 tip-pop-up-parent-div form-inline",
                    },
                ]
            },
        ];
    }

    dataModified() {
        this.dataEdited = true;
    }

    openWorkCenterFindForm(): void {
        this.workCenterFindForm.loadComponent().then(element => {
            let locateCode = (this.moduleType == "NC" &&  lodash.get(this.additionalParams, "ncType.useLocationWorkCenterRel", null) == 'T') ? this.record.ncLocation : null;
            element.showFindForm(false, locateCode);
        });
    }

    workCenterFindFormGridClickOK(selectedRow: WorkCenterFindFormEvent): void {
        this.currentPopupData.wcCode = selectedRow[0].workCenter;
        this.dataModified();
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

export type popupOkClickType  = {
    record: any,
    letter: string
}

