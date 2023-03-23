// LINT_TAG E97E07D7DC3853843E7ED05C2B65112759FE82AEFF87BED7004BCE082590DD9C
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { any, UIRouter } from "@uirouter/core";
import angular from "angular";
import { DxHtmlEditorComponent } from "devextreme-angular";
import BaseComponentController from "../../baseComponent.controller";
import EventsDomain from "../../codeMaintenance/events/events.domain";
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { PartNumberFindFormComponent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { PoNumberFindFormComponent } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiElement } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { LogEventsDomain } from "../logEvents.domain";
import { LogEventsViewEventService } from "./logEventsViewEvent.service";
import lodash from "lodash";
import $log from 'hlog';
import { WorkOrderFindFormComponent } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { SerialAssignFindFormComponent } from "../../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.component";
import { dateToFrmtDateDetailedWithoutAmPm } from "src/sm_client/app/utils/dateUtils";
import { TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import DataService from "../../../common/dataservice/dataService";
import { LazyLoadedChildHelper } from "../../../sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal, hideModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { openPartNumberFindForm, focusBackModalWhenPartNumberFindFormHide } from "../../common/partNumberFindForm/partNumberFindForm.controller";
import { openSerialAssignFindForm, focusBackModalWhenSerialAssignFindFormHide } from "../../common/serialAssignFindForm/serialAssignFindForm.controller";
import { openWorkOrderFindForm, focusBackModalWhenWorkOrderFindFormHide } from "../../common/workOrderFindForm/workOrderFindForm.controller";

interface LooseObject {
    [key: string]: any
}

@Component({
    selector : 'log-events-view-even',
    templateUrl: './logEventsViewEvent.html'
})

export class LogEventsViewEvent extends BaseComponentController implements OnInit, OnDestroy {
    
    logEventsViewEventService : LogEventsViewEventService;
    dataService : DataService;
    vari: any[];
    domain: LogEventsDomain;
    uiRouter: UIRouter;
    isFromUIConfig: boolean;
    uiconfigdomain: any;
    dataLoading: boolean;
    eventRecord: any;
    customElementData: any;
    stateParams: any;
    stateName: any;
    eventsDomain: EventsDomain;
    recordViewOnly: any;
    record:LooseObject =  {};

    logEventTextElement: TipQaUiElement = {
        "id" : "logeventtext",
        "isReadOnly" : true, 
        "dataSource": this,
        "bindValue": "standardLogEventModleValue"
    }

    standardLogEventModleValue: string;
    isScreenReadOnly: boolean;
    lookUpUIElementById: Map<TipQaUiElement, TipQaUiElement>;
    generalView: TipQaUiElement[] = [];


    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    @ViewChild("standardLogEventsAttachment") standardLogEventsAttachment: TipAttachmentBarComponent;
    @ViewChild("standardLogEventsComments") standardLogEventsComments: DxHtmlEditorComponent;


    lockTraceability: boolean;
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    validCustomaData: boolean;
    

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    adminDrawerView: TipQaUiElement[] = [];
    displayErrorMessage: any;
    customDataDivArray: any[];
    receiving: boolean;
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsGeneralView: TipUiSortableOptions;
    commentsAttachSettings: TipAttachmentSettings;
    commentsText: any;
    
    saveCustomDataFromOtherModule: boolean;
    allAttachmentBarSettings: TipAttachmentSettings[];
    

    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(e: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(e);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
		this.dataSegmentFindForm.componentSetter(element)
	}

    SerialAssignFindForm = new LazyLoadedChildHelper<SerialAssignFindFormComponent>();
    @ViewChild(SerialAssignFindFormComponent) set SerialAssignFindFormInit(e: SerialAssignFindFormComponent) {
        this.SerialAssignFindForm.componentSetter(e);
    }


    constructor(
        logEventsViewEventService : LogEventsViewEventService,
        dataService : DataService,
        logEventsDomain: LogEventsDomain,
        uiRouter: UIRouter,
        tipSharedService: TipSharedService,
        eventsDomain : EventsDomain
    ){
        super("logEventsViewEvent", dataService, uiRouter, logEventsDomain, tipSharedService );
        this.logEventsViewEventService = logEventsViewEventService;
        this.domain = logEventsDomain;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
        this.stateParams = this.tipSharedService.uiRouter.globals.params;
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.eventsDomain = eventsDomain;
        
    }

    /*
    constructor(logEventsViewEventService, dataService, $state, logeventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain) {
        super(logEventsViewEventService, dataService, $state, logeventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.logEventsViewEventService = logEventsViewEventService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = logeventsdomain;
        this.allAttachmentBarSettings = [];
        this.findFormLoaded = {};
        this.dataLoading = true;
        controller = this;

        $scope.$on('RECORD_CHANGED', (event, arg) => {
            if (this.$state.current.name.includes('uiconfig')) {
                this.refreshUiConfig();
            }
        });
        $scope.$on('SAVE_CONFIGURATION', () => {
            this.saveConfiguration();
        });
        $scope.$on('OPEN_VIEW_LOG_EVENT', (event, arg) => {
            angular.element('#eventDetails').modal('show');
            this.setup(arg.logEvent, arg.event, false);
        });
        $scope.$on('OPEN_NEW_LOG_EVENT', (event, arg) => {
            angular.element('#eventDetails').modal('show');
            this.setup({}, arg.event, true, arg.partNumber, arg.serialNumber, arg.workOrder);
        });

        if (this.$state.current.name.includes('uiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.uiconfigdomain = eventsdomain;
            this.eventRecord = this.uiconfigdomain.currentSelectedRecord;
            this.updateUiConfigFromUiConfig();
            this.manageAccess(this.record);
            this.initAttachmentBars();
        }

        this.standalone = this.isFromUIConfig;

        if (this.isFromUIConfig) {
            this.timeout(() => {
                this.loadDataOnScreen();
                let displayAdminPane = false;
                this.handleAdminUIPaneOpenClose("LogEventsViewEventParentId", displayAdminPane);
                this.initUISortingOptions();
            }, 0);
        }

        if (this.isFromUIConfig && this.userData.isWebAdmin) {
            let menuAccess = this.getMenuAccess('SNfrmSnEvents');
            this.domain.accessType = menuAccess.accessType;
            if (menuAccess.accessType != 'N') {
                this.domain.viewOnly = menuAccess.accessType != 'E';
            } else {
                // access state error, you shouldn't have gotten here
                this.domain.viewOnly = true;
                this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
                this.$state.go('error', { "data": this.warningMessage });
            }
        }

        this.timeout(() => {
            $('#eventDetails').find('.modal-content').resizable({ "minWidth": 800, "handles": 'e' });
            $('#eventDetails').find('.modal-dialog').draggable({ "handle": '.modal-header' });
            $('#eventDetails').on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $('#eventDetails').on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });

            $('#infoModal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
            $('#infoModal').find('.modal-dialog').draggable({ "handle": '.modal-body' });
            $('#infoModal').on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $('#infoModal').on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });
        }, 0);
    }
    */

    ngOnInit(): void {
        super.onInit();
        if(this.stateName.includes('uiconfig')){
            this.refreshUiConfig();
        }

        this.subscribeToEventQueueService(this.domain,"SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });

    
        this.subscribeToEventQueueService(this.domain,"OPEN_VIEW_LOG_EVEN", (value) => {
            let arg = value.payload;
            showModal('#eventDetails');
            this.setup(arg.logEvent, arg.event, false,undefined, undefined, undefined);
        });


        this.subscribeToEventQueueService(this.domain,"OPEN_NEW_LOG_EVENT", (value) => {
            let arg = value.payload;
            showModal('#eventDetails');
             this.setup({}, arg.event, true, arg.partNumber, arg.serialNumber, arg.workOrder);
        });

        if (this.stateName.includes('uiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.uiconfigdomain = this.eventsDomain;
            this.eventRecord = this.uiconfigdomain.currentSelectedRecord;
            this.updateUiConfigFromUiConfig();
            this.manageAccess(this.record);
            this.initAttachmentBars();
        }

        if (this.isFromUIConfig) {
            setTimeout(() => {
                this.loadDataOnScreen();
                let displayAdminPane = false;
                this.handleAdminUIPaneOpenClose("LogEventsViewEventParentId", displayAdminPane);
                this.initUISortingOptions();
            }, 0);
        }

        
        setTimeout(() => {
            ($('#eventDetails').find('.modal-content') as any).resizable({ "minWidth": 800, "handles": 'e' });
            ($('#eventDetails').find('.modal-dialog') as any).draggable({ "handle": '.modal-header' });
            $('#eventDetails').on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $('#eventDetails').on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });

            ($('#infoModal').find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
            ($('#infoModal').find('.modal-dialog') as any).draggable({ "handle": '.modal-body' });
            $('#infoModal').on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $('#infoModal').on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });
        }, 0);
        



    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    refreshUiConfig () {
        this.isFromUIConfig = true;
        this.domain.clear();
        this.eventRecord = this.uiconfigdomain.currentSelectedRecord;
        this.updateUiConfigFromUiConfig();
        this.loadDataOnScreen();
    }

    setup (logEvent, event, newRecord, partNumber, serialNumber, workOrder) {
        this.domain.newRecord = newRecord;
        this.isFromUIConfig = false;
        this.uiconfigdomain = null;
        this.eventRecord = event;
        if (!newRecord) {
            this.record = logEvent;
            this.record.eventDescription= event.description;
            this.record.eventDate = new Date(this.record.eventDate);
        } else {
            this.createNewRecord(partNumber, serialNumber, workOrder);
        }
        this.lockTraceability = newRecord && (partNumber != undefined || serialNumber != undefined || workOrder != undefined);
        this.manageAccess(this.record);
        this.initAttachmentBars();
        this.loadDataOnScreen();
        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("LogEventsViewEventParentId", displayAdminPane);
        this.initUISortingOptions();
        if (!newRecord) {
            this.commentsAttachSettings.attachmentGrp = this.record.attachmentGrp;
            if (this.record.commentsMtsn) {
                this.getMemoTextByMtsn(this.record.commentsMtsn).then(data => {
                    this.record.commentsText = data.memoHtml;
                });
            } else {
                this.commentsText = null;
            }
        } else {
            this.commentsAttachSettings.attachmentGrp = 0;
            this.commentsText = null;
        }
    }

    manageAccess (record) {
        if (this.isFromUIConfig) {
            this.recordViewOnly = true;
        } else {
            this.recordViewOnly = !this.domain.newRecord;
        }
    }

    addDataSegment(): void {

        /*
        this.findFormLoaded.dataSegment = true;
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {
                "forEventType":              this.uiconfigdomain.currentSelectedRecord.eventType,
                "forEventBusinessUnit":      this.uiconfigdomain.currentSelectedRecord.businessUnit,
                "disableAppliesToOperation": true
            };
            openDataSegmentFindForm(this, false, findFormParams, this.timeout);
            focusBackModalWhenDataSegmentFindFormHide();
        }, 0);
        */
       
        this.dataSegmentFindForm.loadComponent()
            .then(element => {
                let findFormParams = {
                    "forEventType":              this.uiconfigdomain.currentSelectedRecord.eventType,
                    "forEventBusinessUnit":      this.uiconfigdomain.currentSelectedRecord.businessUnit,
                    "disableAppliesToOperation": true
                };
                element.showFindForm(findFormParams, false, false, false, true);
            });
        
    }

    dataSegmentFindFormGridClickOK(selectedRow: DataSegmentFindFormEvent) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd = lodash.cloneDeep(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.scope.$emit('UI_CONFIG_EDITED');
                }
            }
        }
    }

    prepareElementToDisplay(elementToView, isFieldReadOnly = false) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = this.isScreenReadOnly || isFieldReadOnly || this.isFromUIConfig;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;

        if (this.isFromUIConfig) {
            elementToView.isRequiredIconVisible = true;
            if (this.domain.viewOnly) {
                elementToView.isValidationIconDisabled = true;
            }
            elementToView.forceRequired = elementToView.isRequired;
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateUiConfig(this);
            };
        }

        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataChanged";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.bindValue = elementToView.elementId;
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }

        if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }
    }

    dataChanged () {
        // This does nothing
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          this.recordViewOnly,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    updateUiConfig(scope) {
        let self = scope;
        self.isCustomElementUpdated = true;
        self.scope.$emit('UI_CONFIG_EDITED');
    }

    handleUiResize() {
        let width = angular.element('#eventSegmentCapture').innerWidth();
        let height = angular.element('#eventSegmentCapture').innerHeight();
        if (!this.dataLoading && this.eventRecord && (this.eventRecord.uiConfigWidth != width || this.eventRecord.uiConfigHeight != height)) {
            this.eventRecord.uiConfigWidth = width;
            this.eventRecord.uiConfigHeight = height;
        }
    }

    updateUiConfigFromUiConfig () {
        this.domain.clear();
        // this.domain.setUiConfig(this.uiconfigdomain.uiConfig);
        // this.domain.uiConfigObject = this.uiconfigdomain.uiConfig;
        // this.uiConfig = this.domain.uiConfigObject;
        // this.loadDataOnScreen();
    }

    loadDataOnScreen() {
        this.dataLoading = true;
        if (this.eventRecord && this.eventRecord.uiConfigWidth) {
            document.getElementById('eventSegmentCapture').style.width = `${this.eventRecord.uiConfigWidth}px`;
        } else {
            document.getElementById('eventSegmentCapture').style.width = '100%';
        }
        if (this.eventRecord && this.eventRecord.uiConfigHeight) {
            document.getElementById('eventSegmentCapture').style.height = `${this.eventRecord.uiConfigHeight}px`;
        } else {
            document.getElementById('eventSegmentCapture').style.height = 'auto';
        }
        this.loadUILayout();
        this.manageAccess(this.record);
        setTimeout(() => {
            this.dataLoading = false;
        }, 300);
    }

    /*
    record(record: any) {
        throw new Error("Method not implemented.");
    }
    */

    cancelLogEvent () {
        return TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            // angular.element('#eventDetails').modal('hide');
            hideModal('#eventDetails');
        });
    }

    saveLogEvent () {
        return TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if (this.record) {
                let record = angular.copy(this.record);

                record.eventDate = dateToFrmtDateDetailedWithoutAmPm(record.eventDate);
                let params = {
                    "logEvent":           record,
                    "customElementsData": this.createCustomElementDataDto(),
                    "businessUnit":       this.record.businessUnit
                };
                this.validateCustomElements();
                if (this.validCustomaData) {
                    return this.dataService.createLogEvent(params).then(result => result.data).then(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    switch (data.message) {
                                        case "PLEASE_FILL_IN_ALL_REQUIRED_FIELDS": {
                                            if (!this.record.partNumber) {
                                                angular.element('#logEventPartNumber').focus();
                                            } else if (!this.record.serialNumber) {
                                                angular.element('#logEventSerialNumber').focus();
                                            }
                                            break;
                                        }
                                        case "INVALID_TC_PN": {
                                            angular.element('#logEventPartNumber').focus();
                                            break;
                                        }
                                        case "INVALID_WO_VALUE": {
                                            angular.element('#logEventWorkOrder').focus();
                                            break;
                                        }
                                    }
                                    return false;
                                }, 100);
                            });
                        } else {
                            // angular.element('#eventDetails').modal('hide');
                            hideModal('#eventDetails');
                            this.scope.$emit('REQUEST_RELOAD_EVENT_HISTORY');
                            return true;
                        }
                    });
                }
            } else {
                // angular.element('#eventDetails').modal('hide');
                hideModal('#eventDetails');
                //return this.$q.resolve(true);
                Promise.resolve(true);
            }
        });
    }

    validateCustomElements() {
        let self = this;
        this.validCustomaData = true;
        this.generalView.forEach(function (element) {
            if (!self.validCustomaData) {
                return false;
            }
            if (element.isCustomElement) {
                if (element.isRequired && (self.isNullOrEmpty(self.customElementData[element.elementId]))) {
                    self.validCustomaData = false;
                    self.tipSharedService.messageDialogBoxService.show(self.vari[0].PLEASE_FILL_IN_ALL_REQUIRED_FIELDS, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            angular.element("#" + element.elementId).focus();
                            return false;
                        }, 100);
                    });
                }
            }
        });
    }

    // /**Save custom element data in DB*/
    // saveCustomElementsData () {
    //     return this.$q((resolve, reject) => {
    //         let dataToSave = this.createCustomElementDataDto();
    //         if (this.record) {
    //             let params = {
    //                 "customElementsData": dataToSave,
    //                 "loginId":            this.userData.loginId,
    //                 "businessUnit":       this.userData.businessUnit,
    //                 "moduleSn":           this.record.snLogEventPk,
    //                 "screenName":         this.name,
    //                 "customDataEdited":   true,
    //                 "snTransHistSn":      0
    //             };
    //             this.dataService.saveCustomElementDataForSn( params ).then( data => {
    //                 data = data.data;
    //                 let message = data.message;
    //                 if ( message ) {
    //                     this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
    //                     this.displayErrorMessage(this.warningMessage);
    //                 }
    //                 resolve([]);
    //             } );
    //         } else {
    //             resolve([]);
    //         }
    //     });
    // }

    /**Creat custom element data dto for save request*/
    
    createCustomElementDataDto () {
        let customElementDataDTO = [];
        if ( this.customElementData ) {
            //TODO: Time duration element for CA
            for ( let key in this.customElementData ) {
                if ( key.includes('ev2') && !this.customElementData[key.replace('ev2', '')] && this.customElementData[key.replace('ev2', '')] != 0) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if ( key.includes('ev3') && !this.customElementData[key.replace('ev3', '')] && this.customElementData[key.replace('ev3', '')] != 0) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for ( let key in this.customElementData ) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data: LooseObject = {};
                    data.elementId = key;
                    data.carryForwardData = this.lookUpUIElementById[key].carryForwardData;
                    if (!data.carryForwardData || data.carryForwardData == "F") {
                        data.carryForwardData = false;
                    } else if (data.carryForwardData == "T") {
                        data.carryForwardData = true;
                    }
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch ( this.lookUpUIElementById[key].elementType ) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if ((data.memoText != this.lookUpUIElementById[key].memoTextOriginal) || this.saveCustomDataFromOtherModule ) {
                                data.isMemoTextChanged = true;
                            }
                            if ( this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        case 'timeControlled'://TODO
                            // data.startTime = this.customElementData[key + 'ev2']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev2'], true ) : null;
                            // data.endTime = this.customElementData[key + 'ev3']? this.frmtDateDetailedToDate( this.customElementData[key + 'ev3'], true ) : null;
                            // data.elapsedTime = this.customElementData[key]? this.frmtDateDetailedToDate( this.customElementData[key], true ) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push( data );
                }
            }
        }
        return customElementDataDTO;
    }
    frmtDateDetailedToDate(arg0: any, arg1: boolean): any {
        throw new Error("Method not implemented.");
    }

    /** Save UI layout configuration into the database */

    saveConfiguration() {
        if (!this.uiconfigdomain.currentSelectedRecord.eventType) {
            return;
        }
        // this.domain.setUiConfig(this.uiconfigdomain.uiConfig);
        // this.domain.uiConfigObject = this.uiconfigdomain.uiConfig;
        // this.uiConfig = this.domain.uiConfigObject;
        this.updateRecordsToElementsRelation().then(() => {
            let generalView = this.getViewWithoutDataSources(this.generalView);
            let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

            let uiLayout = {
                "generalView":     generalView,
                "adminDrawerView": adminDrawerView,
            };
            let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   `event:${this.uiconfigdomain.currentSelectedRecord.eventType}`,
                "typeCode":     "logEvents",
                "typeRev":      this.uiconfigdomain.currentSelectedRecord.revision,
                "businessUnit": this.uiconfigdomain.currentSelectedRecord.businessUnit,
                "layoutObject": uiLayoutString
            };
            $log.info("UI Layout save obj:", params);
            super.saveUILayout(params).then(result => {
                if (result.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('ERROR_SAVING_UI_LAYOUT') + ' ' + this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.refreshUiConfig();
            });
        });
    }
    getViewWithoutDataSources(generalView: TipQaUiElement[]) {
        throw new Error("Method not implemented.");
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let eventType = (this.eventRecord && this.eventRecord.eventType) ? this.eventRecord.eventType : null;
            let eventRevision = (this.eventRecord && this.eventRecord.revision) ? this.eventRecord.revision : null;
            let eventBusinessUnit = (this.eventRecord && this.eventRecord.businessUnit) ? this.eventRecord.businessUnit : null;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   `event:${eventType}`,
                "typeCode":     "logEvents",
                "typeRev":      eventRevision,
                "businessUnit": eventBusinessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.adminDrawerView ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                }

                this.manageAccess(this.record);
                this.assignViewDataSources(this.generalView, this.adminDrawerView);
                let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                if (this.isFromUIConfig) {
                    this.uiConfigSetup(); //Only for CaType maintenance
                }
                this.enableDisableFields();
                this.updateViews();
            });
        });
    }
    mergeUiLayout(generalView: any, generalView1: TipQaUiElement[], allSavedElements: any, allDefaultElements: any): TipQaUiElement[] {
        throw new Error("Method not implemented.");
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateType(scope) {
        let self = scope;
        if (self.userData.isWebAdmin) {
            self.updateCustomElementsValidations(self);
        }
    }

    updateCustomElementsValidations(self) {
        if (self.lookUpUIElementById) {
            for (let key in self.lookUpUIElementById) {
                if (self.lookUpUIElementById[key].isCustomElement) {
                    if (self.lookUpUIElementById[key].isRequired != self.lookUpUIElementById[key].forceRequired) {
                        self.lookUpUIElementById[key].isRequired = self.lookUpUIElementById[key].forceRequired;
                        self.isCustomElementUpdated = true;
                    }
                    if (self.lookUpUIElementById[key].orignalIsLocked != self.lookUpUIElementById[key].isLocked) {
                        self.lookUpUIElementById[key].orignalIsLocked = self.lookUpUIElementById[key].isLocked;
                        self.isCustomElementUpdated = true;
                    }
                    if (self.lookUpUIElementById[key].orignalCanFlowOver != self.lookUpUIElementById[key].canFlowOver) {
                        self.lookUpUIElementById[key].orignalCanFlowOver = self.lookUpUIElementById[key].canFlowOver;
                        self.isCustomElementUpdated = true;
                    }
                }
            }
        }
    }

    defaultUiFields(): void {
        this.adminDrawerView = [];
        this.generalView = [];
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation ( ) {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if ( this.lookUpUIElementById[element].isCustomElement ) {
                let spec:LooseObject = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.isLocked = this.lookUpUIElementById[element].isLocked ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if ( this.hasCustomElement && this.isCustomElementUpdated ) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.eventRecord.snEventPk,
                "moduleRev":         this.eventRecord.revision,
                "moduleName":        "SN",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.eventRecord.businessUnit
            };
            return this.dataService.updateRecordsToElementsRelation( params ).then( result => {
                let message = result.data.message;
                if ( message ) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage( this.warningMessage );
                } else {
                    //
                    this.isCustomElementUpdated = false;
                }
            } );
        } else {
            //return this.$q.resolve();
            return Promise.resolve([])
        }
    }

    /**Load custom element in screen */
    loadCustomElements ( ) {
        if (this.eventRecord) {
            let params = {
                "moduleFk":     this.eventRecord.snEventPk,
                "moduleRev":    this.eventRecord.revision,
                "moduleSn":     0,
                "businessUnit": this.eventRecord.businessUnit,
                "moduleName":   "SN",
                "screenName":   this.name
            };
            // this.customDataCaptureView = [];
            this.customElementData = {};
            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                return this.dataService.getAllCustomElements(params).then(result => result.data).then(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let elements = data.elements ? data.elements : [];
                        if (!this.isFromUIConfig && !this.domain.newRecord) {
                            let params1 = {
                                "partNumber":   this.record.partNumber,
                                "businessUnit": this.record.businessUnit,
                                "rstatus":      'A'
                            };
                            this.dataService.getRelatedSegmentList(params1).then(result => result.data).then(data1 => {
                                if (data1.message) {
                                    elements = [];
                                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data1.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    let params2 = {
                                        "businessUnit": this.userData.businessUnit,
                                        "eventType":    this.eventRecord.eventType,
                                        "revision":     this.eventRecord.revision,
                                        "rstatus":      'A'
                                    };
                                    this.dataService.getEventSegmentRelList(params2).then(result => result.data).then(data2 =>{
                                        if (data2.message) {
                                            elements = [];
                                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data2.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                                        } else {
                                            let relatedSegments = data1.relatedSegmentList.filter(segment => {
                                                return data2.eventSegmentRelList.findIndex(segment1 => segment.elementId == segment1.elementId && segment.origBusinessUnit == segment1.origBusinessUnit) != -1;
                                            });
                                            elements = elements.filter(element => {
                                                return relatedSegments.findIndex(segment1 => element.elementId == segment1.elementId && element.businessUnit == segment1.origBusinessUnit) != -1;
                                            });
                                        }
                                    });
                                }
                            });
                        }
                        this.customDataDivArray = [];
                        if (elements && elements.length > 0) {
                            this.hasCustomElement = true;
                            this.isCustomElementUpdated = false;
                            for (let i = 0; i < elements.length; i++) {
                                elements[i].isCustomElement = true;
                                this.prepareElementToDisplay(elements[i]);
                                this.adminDrawerView.push(elements[i]);
                            }
                        }
                    }
                });
            }
        }
    }

    updateViews() {
        this.loadCustomElementsData();
        this.timeout(() => {
            this.assignViewDataSources(this.generalView, this.adminDrawerView);
            this.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        }, 500);
    }
    timeout(arg0: () => void, arg1: number) {
        throw new Error("Method not implemented.");
    }

    /**Get custom element data from DB */
    loadCustomElementsData ( caLetter ) {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( var key in this.lookUpUIElementById ) {
                if ( this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement ) {
                    elementIdList.push( this.lookUpUIElementById[key].elementId );
                }
            }
        }

        if ( this.record && this.record.snLogEventPk && elementIdList.length > 0) {
            let params = {
                "elementId":     elementIdList,
                "moduleSn":      this.record.snLogEventPk,
                "screenName":    this.name,
                "snTransHistSn": 0,
                "businessUnit":  this.record.businessUnit
            };
            /** Clear the custom data element values before loading them from DB and setting them. */
            this.clearCustomDataElementValues(elementIdList);
            return this.dataService.getSavedCustomElementDataForSn( params ).then( data => {
                data = data.data;
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage( this.warningMessage );
                } else {
                    if ( data.customElementsData ) {
                        this.assignCustomDataToElement( data.customElementsData, undefined, undefined, undefined, undefined );
                    }
                }
            } );
        } else {
            //if we have an CA record and an elementIdList without an casn, we are creating a record
            //Call clearCustomDataElementValues to populate the custom data elements with their default values.
            if ( this.record && elementIdList.length > 0) {
                this.clearCustomDataElementValues(elementIdList);
            }
        }
    }

    /** Clears the values for custom data elements */
    clearCustomDataElementValues(elementIdList) {
        for (let i = 0; i < elementIdList.length; i++) {
            for (let key in this.lookUpUIElementById) {
                if (elementIdList[i] == this.lookUpUIElementById[key].elementId) {
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            this.customElementData[elementIdList[i]] = '';
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':

                            this.customElementData[elementIdList[i]] = "";
                            if (this.lookUpUIElementById[key].attachmentSettings) {
                                this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = '';
                            }
                            break;
                        case 'number':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'date':
                        case 'datetime':
                            this.customElementData[elementIdList[i]] = "";
                            break;
                        case 'timeControlled':
                            this.customElementData[elementIdList[i]] = "";
                            this.customElementData[elementIdList[i].elementId + 'ev2'] = "";
                            this.customElementData[elementIdList[i].elementId + 'ev3'] = "";
                            break;
                        default:
                            break;
                    }
                }
            }
        }
    }

    /**Assign database data to element to display on screen */
    assignCustomDataToElement ( dataFromDb, validationOnly, caLetter, moduleName, isfromOtherModule ) {
        let customElementData = validationOnly ? {} : this.customElementData;
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    if (validationOnly) {
                                        customElementData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    } else {
                                        if (isfromOtherModule) {
                                            this.getMemoTextByMtsnFromOtheModule( dataFromDb[i].textMtsn, moduleName).then( data => {
                                                this.lookUpUIElementById[key].memoTextOriginal = angular.copy(customElementData[ dataFromDb[i].elementId ]);
                                                customElementData[ dataFromDb[i].elementId ] = data.text;
                                            });
                                        } else {
                                            this.getMemoTextByMtsn( dataFromDb[i].textMtsn).then( data => {
                                                customElementData[ dataFromDb[i].elementId ] = data.text;
                                                this.lookUpUIElementById[key].memoTextOriginal = angular.copy(customElementData[ dataFromDb[i].elementId ]);
                                            });
                                        }
                                    }
                                } else {
                                    customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    if ( !validationOnly ) {
                                        if (isfromOtherModule) {
                                            this.copyAttachmentFromSourceModuleToDestModule(moduleName, dataFromDb[i].businessUnit, dataFromDb[i].attachmentGrp,
                                                "SN", this.userData.businessUnit).then(data => {
                                                this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = data;
                                            });
                                        } else {
                                            this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                        }
                                    }
                                }
                                break;
                            case 'number':
                                customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                customElementData[ dataFromDb[i].elementId ] = this.frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                customElementData[ dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate( dataFromDb[i].startTime, true );
                                customElementData[ dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                    }
                }
            }
        }
        return customElementData;
    }
    frmtDateToDate(dateValue: any): any {
        throw new Error("Method not implemented.");
    }

    // Return memotext for mtsn from other modules
    getMemoTextByMtsnFromOtheModule( mtsn, moduleName ) {
        let caParams = {
            "businessUnit": this.record.businessUnit,
            "moduleType":   moduleName,
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText( caParams ).then( data => {
            if ( data.data ) {
                return data.data;
            }
        } );
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn( mtsn ) {
        let snParams = {
            "businessUnit": this.record.businessUnit,
            "moduleType":   'SN',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText( snParams ).then( data => {
            if ( data.data ) {
                return data.data;
            }
        });
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateUiConfig);
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            //"connectWith": '#LogEventsViewEventParentId .tipitem',
            //'ui-floating': true,
           // "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsGeneralView = {
            //"connectWith": '#LogEventsViewEventParentId .tipitem',
            //'ui-floating': true,
            //"helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.receiving = false;
                }
            }
        };

        //Disable drag and drop when accessType is 'N' or 'V'
        if ( !this.userData.isWebAdmin  || !this.isFromUIConfig || this.isViewOnlyUIConfig()) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
        }
    }
    isViewOnlyUIConfig(): boolean {
        throw new Error("Method not implemented.");
    }

    assignViewDataSources(generalView, adminDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(adminDrawerView);
    }
    assignUILayoutDataSources(generalView: any) {
        throw new Error("Method not implemented.");
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [ this.commentsAttachSettings ];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    enableDisableFields() {
        if (this.lookUpUIElementById) {
            for (let key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    if (this.lookUpUIElementById[key].isLocked == true) {
                        this.lookUpUIElementById[key].isReadOnly = true;
                        if (this.lookUpUIElementById[key].attachmentSettings) {
                            this.lookUpUIElementById[key].attachmentSettings.isViewOnly = true;
                        }
                    }
                    if (this.recordViewOnly) {
                        this.lookUpUIElementById[key].isReadOnly = true;
                    }
                }
            }
        }
    }

    partNumberChanged () {
        this.lookUpPartNumber();
    }

    workOrderChanged () {
        this.lookUpWorkOrder();
    }

    lookUpPartNumber (fromElse = 'logEventPartNumber') {
        if (this.record.partNumber) {
            let params = {
                "partNumber":   this.record.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    if (data.data.itemMaster.traceBySerialNumber == 'T') {
                        this.updateFromItemMaster(data.data.itemMaster);
                        return true;
                    } else {
                        this.record.partNumber = null;
                        this.record.partDesc = null;
                        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PART_NUMBER_IS_NOT_TRACEABLE_BY_SERIAL_NUMBER').replace('%1%', data.data.itemMaster.partNumber), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                $(`#${fromElse}`).focus();
                            }, 100);
                            return false;
                        });
                    }
                } else {
                    let savedPartNumber = this.record.partNumber;
                    this.record.partNumber = null;
                    this.record.partDesc = null;
                    return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PART_NUMBER_DOES_NOT_EXIST').replace('%1%', savedPartNumber), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            $(`#${fromElse}`).focus();
                        }, 100);
                        return false;
                    });
                }
            });
        } else {
            return false;
        }
    }

    lookUpWorkOrder () {
        if (this.record.workOrder) {
            let params = {
                "workOrder":    this.record.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getWorkOrder(params).then(data => {
                if (data.data.workOrder) {
                    this.updateFromWorkOrder(data.data.workOrder);
                } else {
                    let savedWorkOrder = this.record.workOrder;
                    this.record.workOrder = null;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('WORK_ORDER_DOES_NOT_EXIST').replace('%1%', savedWorkOrder), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            $(`#logEventWorkOrder`).focus();
                        }, 100);
                        return false;
                    });
                }
            });
        }
    }

    updateFromItemMaster (itemMaster) {
        this.record.partNumber = itemMaster.partNumber;
        this.record.partDesc = itemMaster.partDesc;
    }

    updateFromWorkOrder (workOrder) {
        this.record.partNumber = workOrder.partNumber;
        this.lookUpPartNumber('logEventWorkOrder').then(success => {
            if (success) {
                this.record.workOrder = workOrder.workOrder;
            }
        });
    }

    updateFromSerialAssign (serialAssign) {
        this.record.partNumber = serialAssign.partNumber;
        this.lookUpPartNumber('logEventSerialNumber').then(success => {
            if (success) {
                this.record.serialNumber = serialAssign.serialnum;
                this.record.workOrder = serialAssign.workOrder;
            }
        });
    }

    openPartNumberFindForm() {
        if (this.recordViewOnly) {
            return;
        }
        this.partNumberFindForm.componentLoaded = true;
        
        setTimeout(() => {
            let params = {
                "forceTraceBySerialNumber": 'T'
            };
            openPartNumberFindForm(this, true, params);
            focusBackModalWhenPartNumberFindFormHide();
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        //angular.element('#partNumberQuery').modal('hide');
        showModal('#partNumberQuery');
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.updateFromItemMaster(selectedRow[0]);
        }
    }

    openWorkOrderFindForm() {
        if (this.recordViewOnly) {
            return;
        }
        this.workOrderFindForm.componentLoaded = true;
        this.timeout(() => {
            openWorkOrderFindForm(this, null, null);
            //angular.element('#WorkOrderFind').modal('show');
            showModel("#WorkOrderFind");
            focusBackModalWhenWorkOrderFindFormHide();
        }, 0);
    }

    selectWorkOrderFind(row) {
        //angular.element('#WorkOrderFind').modal('hide');
        showModal('#WorkOrderFind');
        if (row && row.workOrder) {
            this.updateFromWorkOrder(row);
        }
    }

    openSerialAssignFindForm() {
        if (this.recordViewOnly) {
            return;
        }
        this.findFormLoaded.serialAssign = true;
        this.timeout(() => {
            //angular.element("#serialAssignQuery").modal("show");
            showModal("#serialAssignQuery");
            openSerialAssignFindForm(this);
            focusBackModalWhenSerialAssignFindFormHide();
        }, 0);
    }

    serialAssignFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.serialnum) {
            this.updateFromSerialAssign(selectedRow);
        }
    }

    getCurrentDbDate() {
        return this.dataService.getCurrentDBTime().then(result => result.data).then(data => {
            return new Date(data.currentDate);
        });
    }

    createNewRecord (partNumber, serialNumber, workOrder) {
        this.record = {
            "eventType":        this.eventRecord.eventType,
            "eventRevision":    this.eventRecord.revision,
            "eventDescription": this.eventRecord.description,
            "partNumber":       partNumber ? partNumber : null,
            "serialNumber":     serialNumber ? serialNumber : null,
            "workOrder":        workOrder ? workOrder : null,
            "businessUnit":     this.userData.businessUnit
        };
        if (partNumber) {
            this.lookUpPartNumber();
        }
        this.getCurrentDbDate().then(date => {
            this.record.eventDate = date;
        });
    }

    validateLogEvent () {
        let fields = [
            { "field": 'eventType', "value": this.record.eventType },
            { "field": 'partNumber', "value": this.record.partNumber },
            { "field": 'serialNumber', "value": this.record.serialNumber }
        ];
        return this.$q((resolve, reject) => {
            for (let field of fields) {
                if (!field.value) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            $(`#${field.field}`).focus();
                            resolve(false);
                        }, 100);
                    });
                    return;
                }
                resolve(true);
            }
        });
    }

    initAttachmentBars() {
        this.commentsAttachSettings = {
            "isViewOnly":          this.recordViewOnly,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.commentsAttachSettings);
    }

    commentAttachmentSaveEvent (attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
    }

    getEditorConfigForComments(forUpdating) {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig["height"] = 200;
        editorConfig["readOnly"] = this.recordViewOnly;
        editorConfig["bindingOptions"] = {
            "value":    'vm.record.commentsText',
            "readOnly": 'vm.recordViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
    getDefaultHtmlEditorConfig() {
        throw new Error("Method not implemented.");
    }

    showEventInfo () {
        //angular.element("#infoModal").modal('show');
        showModal("#infoModal");
    }

    cleanup ( eventType, event ) {
        //$log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                //$log.info( "goingtostate=", super.getGoingToState() );
                if (this.isFromUIConfig && this.uiconfigdomain.recordEdited) {
                    event.preventDefault();
                    this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                //$log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
    
}

