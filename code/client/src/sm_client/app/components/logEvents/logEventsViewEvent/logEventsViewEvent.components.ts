'use strict';

import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DxHtmlEditorComponent } from "devextreme-angular";
import {EventsDomain} from "src/sm_client/app/components/codeMaintenance/events/events.domain";
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {TipQaUiElement, TipQaUiElementId} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { LogEventsDomain } from "../logEvents.domain";
import { LogEventsViewEventService } from "./logEventsViewEvent.service";
import * as lodash from 'lodash';
import { WorkOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { SerialAssignFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/serialAssignFindForm/serialAssignFindForm.component";
import {
    dateToFrmtDateDetailedWithoutAmPm,
    frmtDateToDate
} from "src/sm_client/app/utils/dateUtils";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LazyLoadedChildHelper } from "../../../sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal, hideModal } from "src/sm_client/app/utils/htmlComponentUtils";
import {LogEventsCommonController} from "../logEventsCommon.controller";
import {SnEvent} from "src/sm_client/app/common/dataservice/domain/snEvent.model";
import {
    EnableCustomDataCaptureRequestDTO
} from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import {firstValueFrom} from "../../../utils/observableUtils";
import {CustomElementGetRequestDTO} from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import {GetRelatedSegmentListRequestDTO} from "src/sm_client/app/common/dataservice/dto/getRelatedSegmentListRequestDTO.model";
import {GetEventSegmentRelListRequestDTO} from "src/sm_client/app/common/dataservice/dto/getEventSegmentRelListRequestDTO.model";
import {
    CustomElementGetSaveDataRequestDTO
} from "src/sm_client/app/common/dataservice/dto/customElementGetSaveDataRequestDTO.model";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import {ItemMasterRequestDTO} from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import {WorkOrderRequestDTO} from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import {SnLogEventDTO} from "src/sm_client/app/common/dataservice/dto/snLogEventDTO.model";
import {uiLayoutUtils} from "../../../utils/uiLayoutUtils";
import {SaveLayoutRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import {CustomElementDTO} from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import {CreateLogEventRequestDTO} from "src/sm_client/app/common/dataservice/dto/createLogEventRequestDTO.model";
import {isNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import {LoadLayoutRequestDTO} from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../utils/dxUtils/dxHtmlUtils";
import {AttachmentModuleName} from "../../baseComponent.controller";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipQaUiComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component';
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { DxHtmlEditorModule } from 'devextreme-angular';

interface LooseObject {
    [key: string]: any
}

@Component({
    selector : 'log-events-view-event',
    templateUrl: './logEventsViewEvent.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        TipQaUiComponent,
        TipUiSortableComponent,
        TipAdminUiDrawerComponent,
        TipAttachmentBarComponent,
        DataSegmentFindFormComponent,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        SerialAssignFindFormComponent
    ]
})
export class LogEventsViewEventComponent extends LogEventsCommonController implements OnInit, OnDestroy, AfterViewInit {
    logEventsViewEventService : LogEventsViewEventService;
    angularDataService : AngularDataService;
    domain: LogEventsDomain;
    navigationService: NavigationService;

    isFromUIConfig: boolean;
    uiconfigdomain: EventsDomain;
    dataLoading: boolean;
    eventRecord: SnEvent;
    customElementData: any;
    stateParams: any;
    stateName: string;
    eventsDomain: EventsDomain;
    recordViewOnly: boolean;
    record: SnLogEventDTO = {};

    @ViewChild("commentsTextUiConfig") commentsTextUiConfig: DxHtmlEditorComponent;
    isScreenReadOnly: boolean;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    generalView: TipQaUiElement[] = [];

    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    @ViewChild("commentsTextEditor") commentsTextEditor: DxHtmlEditorComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsAttachmentUiConfig") commentsAttachmentUiConfig: TipAttachmentBarComponent;
    @ViewChild('infoModal', {static: false}) infoModal: ElementRef;
    @ViewChild('eventDetails', {static: false}) eventDetails: ElementRef;

    lockTraceability: boolean;
    hasCustomElement: boolean;
    isCustomElementUpdated: boolean;
    validCustomaData: boolean;

    adminDrawerView: TipQaUiElement[] = [];
    displayErrorMessage: any;
    customDataDivArray: any[];
    receiving: boolean;
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsGeneralView: TipUiSortableOptions;
    commentsAttachSettings: TipAttachmentSettings;
    commentsText: string;

    saveCustomDataFromOtherModule: boolean;
    allAttachmentBarSettings: TipAttachmentSettings[];
    standalone: boolean;

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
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

    serialAssignFindForm = new LazyLoadedChildHelper<SerialAssignFindFormComponent>();
    @ViewChild(SerialAssignFindFormComponent) set serialAssignFindFormInit(e: SerialAssignFindFormComponent) {
        this.serialAssignFindForm.componentSetter(e);
    }

    constructor(logEventsViewEventService : LogEventsViewEventService, logEventsDomain: LogEventsDomain,
                tipSharedService: TipSharedService, eventsDomain : EventsDomain, protected router: Router){
        super("logEventsViewEvent", logEventsDomain, tipSharedService, router);
        this.logEventsViewEventService = logEventsViewEventService;
        this.domain = logEventsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        // Removed UI-Router reference - replaced with NavigationService
        this.eventsDomain = eventsDomain;

        // MIGRATION: Initialize objects to prevent undefined errors in template
        this.eventRecord = {};
        this.customElementData = {};
        this.record = {};
        this.generalView = [];
        this.adminDrawerView = [];
        this.allAttachmentBarSettings = [];
    }

    ngOnInit(): void {
        super.onInit();
        this.eventRecord = {};
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();

        this.subscribeToEventQueueService(this.eventsDomain,"RECORD_CHANGED", () => {
            if(this.stateName.includes('uiconfig')){
                this.refreshUiConfig();
            }
        });

        this.subscribeToEventQueueService(this.eventsDomain,"SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });

        this.subscribeToEventQueueService(this.eventsDomain,"CANCEL_CHANGES", () => {
            if(this.stateName.includes('uiconfig')){
                this.refreshUiConfig();
            }
        });

        if (this.stateName.includes('uiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.uiconfigdomain = this.eventsDomain;
            this.eventRecord = this.uiconfigdomain.currentSelectedRecord;
            this.updateUiConfigFromUiConfig();
            this.manageAccess();
            this.subscribeToEventQueueService(this.domain, "UI_CONFIG_EDITED", () => {
                this.uiconfigdomain.recordIsEdited();
            });
        }
        this.standalone = this.isFromUIConfig;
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

    ngAfterViewInit(): void {
        if (this.isFromUIConfig) {
            setTimeout(() => {
                this.loadDataOnScreen();
                let displayAdminPane = false;
                this.adminUiDrawer.handleAdminUIPaneOpenClose("LogEventsViewEventParentId", displayAdminPane);
                this.initUISortingOptions();
                this.setUiConfigEditorAndAttachment();
            }, 0);
        } else {
            this.setEditorAndAttachment();
        }
    }

    openViewLogEvent(arg, isNewRecord: boolean) : void {
        showModal(this.eventDetails.nativeElement);
        if(isNewRecord) {
            this.setup({}, arg.event, true, arg.partNumber, arg.serialNumber, arg.workOrder);
        } else {
            this.setup(arg.logEvent, arg.event, false);
        }
    }

    setEditorAndAttachment() : void {
        this.setCommentsTextEditor();
        this.setAttachmentSettings();
    }

    setUiConfigEditorAndAttachment() : void {
        this.setUiConfigCommentsTextEditor();
        this.setAttachmentSettings();
    }

    refreshUiConfig () : void {
        this.isFromUIConfig = true;
        this.domain.clear();
        this.eventRecord = this.uiconfigdomain.currentSelectedRecord;
        this.updateUiConfigFromUiConfig();
        this.loadDataOnScreen();
    }

    setup (logEvent, event, newRecord: boolean, partNumber?:string, serialNumber?:string, workOrder?: string) : void {
        this.domain.newRecord = newRecord;
        this.isFromUIConfig = false;
        this.uiconfigdomain = null;
        this.eventRecord = event;
        if (!newRecord) {
            this.record = logEvent;
            this.record.eventDescription = event.description;
        } else {
            this.createNewRecord(partNumber, serialNumber, workOrder);
        }
        this.lockTraceability = newRecord && (partNumber != undefined || serialNumber != undefined || workOrder != undefined);
        this.manageAccess();
        this.setEditorAndAttachment();
        this.loadDataOnScreen();
        if(this.isFromUIConfig) {
            let displayAdminPane = false;
            this.adminUiDrawer.handleAdminUIPaneOpenClose("LogEventsViewEventParentId", displayAdminPane);
            this.initUISortingOptions();
        }
        if (!newRecord) {
            this.commentsAttachSettings.attachmentGrp = this.record.attachmentGrp;
            if (this.record.commentsMtsn) {
                this.getMemoTextByMtsn(this.record.commentsMtsn).then(data => {
                    this.commentsText = data.memoHtml;
                });
            } else {
                this.commentsText = null;
            }
        } else {
            this.commentsAttachSettings.attachmentGrp = 0;
            this.commentsText = null;
        }
    }

    manageAccess () : void  {
        if (this.isFromUIConfig) {
            this.recordViewOnly = true;
        } else {
            this.recordViewOnly = !this.domain.newRecord;
        }
    }

    addDataSegment(): void {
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

    dataSegmentFindFormGridClickOK(selectedRow: DataSegmentFindFormEvent) : void {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd: TipQaUiElement = {};
                    newElementToAdd = this.prepareElementToDisplay(selectedElements[i], true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.domain.dispatchEvent('UI_CONFIG_EDITED');
                }
            }
        }
    }

    prepareElementToDisplay(element : CustomElementDTO , isFieldReadOnly = false) : TipQaUiElement {
        let elementToView: TipQaUiElement = element as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T";
        elementToView.mruCapable = elementToView.mruCapable === "T";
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
                this.updateUiConfig();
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
        elementToView.dataSource = this.customElementData;
        elementToView.ngChangeEvent = this.dataChanged.bind(this);
        elementToView.bindValue = elementToView.elementId;
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }

        if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }
        return elementToView;
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    dataChanged () : void {
        // This does nothing
    }

    getAttachmentSettings() : TipAttachmentSettings {
        let attachmentSetting : TipAttachmentSettings = {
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

    uiConfigSetup() : void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    updateUiConfig() : void {
        this.isCustomElementUpdated = true;
        this.domain.dispatchEvent('UI_CONFIG_EDITED');
    }

    handleUiResize() : void {
        let width = $('#eventSegmentCapture').innerWidth();
        let height = $('#eventSegmentCapture').innerHeight();
        if (!this.dataLoading && this.eventRecord && (this.eventRecord.uiConfigWidth != width || this.eventRecord.uiConfigHeight != height)) {
            this.eventRecord.uiConfigWidth = width;
            this.eventRecord.uiConfigHeight = height;
        }
    }

    updateUiConfigFromUiConfig () : void {
        this.domain.clear();
    }

    loadDataOnScreen() : void {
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
        this.loadLogEventsUILayout();
        this.manageAccess();
        setTimeout(() => {
            this.dataLoading = false;
        }, 300);
    }

    cancelLogEvent () : void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            hideModal('#eventDetails');
        });
    }

    saveLogEvent () : void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            if (this.record) {
                let record = lodash.cloneDeep(this.record);

                record.eventDate = dateToFrmtDateDetailedWithoutAmPm(record.eventDate);
                let params : CreateLogEventRequestDTO = {
                    "logEvent":           record,
                    "customElementsData": this.createCustomElementDataDto(),
                    "businessUnit":       this.record.businessUnit
                };
                this.validateCustomElements();
                if (this.validCustomaData) {
                    this.logEventsViewEventService.createLogEvent(params).subscribe(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    switch (data.message) {
                                        case "PLEASE_FILL_IN_ALL_REQUIRED_FIELDS": {
                                            if (!this.record.partNumber) {
                                                this.doFocus("logEventPartNumber");
                                            } else if (!this.record.serialNumber) {
                                                this.doFocus("logEventSerialNumber");
                                            }
                                            break;
                                        }
                                        case "INVALID_TC_PN": {
                                            this.doFocus("logEventPartNumber");
                                            break;
                                        }
                                        case "INVALID_WO_VALUE": {
                                            this.doFocus("logEventWorkOrder");
                                            break;
                                        }
                                    }
                                    //return Promise.resolve(false);
                                }, 100);
                            });
                        } else {
                            this.updateDmWhereUsedList();
                            hideModal(this.eventDetails.nativeElement);
                            this.domain.dispatchEvent('REQUEST_RELOAD_EVENT_HISTORY', {
                                "partNumber":   this.record.partNumber,
                                "serialNumber": this.record.serialNumber,
                                "workOrder":    this.record.workOrder,
                                "businessUnit": this.record.businessUnit
                            });
                        }
                    });
                }
            } else {
                hideModal(this.eventDetails.nativeElement);
            }
        });
    }

    validateCustomElements() {
        this.validCustomaData = true;
        this.generalView.forEach( (element) => {
            if (!this.validCustomaData) {
                return false;
            }
            if (element.isCustomElement) {
                if (element.isRequired && (isNullOrEmpty(this.customElementData[element.elementId]))) {
                    this.validCustomaData = false;
                    this.tipSharedService.messageDialogBoxService.show(this.lang().PLEASE_FILL_IN_ALL_REQUIRED_FIELDS, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            this.doFocus(element.elementId);
                            return false;
                        }, 100);
                    });
                }
            }
        });
    }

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
                    const elementKey = parseInt(key);
                    const element = this.lookUpUIElementById.get(elementKey);
                    if (!element) {
                        continue;
                    }
                    let data: LooseObject = {};
                    data.elementId = elementKey;
                    data.carryForwardData = element.carryForwardData;
                    if (!data.carryForwardData || data.carryForwardData == "F") {
                        data.carryForwardData = false;
                    } else if (data.carryForwardData == "T") {
                        data.carryForwardData = true;
                    }
                    data.guiElementsFk = element.guiElementsPk;
                    switch ( element.elementType ) {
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
                            if ((data.memoText != element.memoTextOriginal) || this.saveCustomDataFromOtherModule ) {
                                data.isMemoTextChanged = true;
                            }
                            if ( element.attachmentSettings && element.attachmentSettings.attachmentGrp ) {
                                data.attachmentGrp = element.attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number( this.customElementData[key] );
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? dateToFrmtDateDetailedWithoutAmPm( this.customElementData[key], true ) : null;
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

    /** Save UI layout configuration into the database */

    saveConfiguration() : void {
        if (!this.uiconfigdomain.currentSelectedRecord.eventType) {
            return;
        }
        this.updateRecordsToElementsRelation().then(() => {
            let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView, true);
            let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);

            let uiLayout = {
                "generalView":     generalView,
                "adminDrawerView": adminDrawerView,
            };
            let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

            let params : SaveLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   `event:${this.uiconfigdomain.currentSelectedRecord.eventType}`,
                "typeCode":     "logEvents",
                "typeRev":      this.uiconfigdomain.currentSelectedRecord.revision,
                "businessUnit": this.uiconfigdomain.currentSelectedRecord.businessUnit,
                "layoutObject": uiLayoutString
            };
            // TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
            super.saveUILayout(params).then(result => {
                if (result.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('ERROR_SAVING_UI_LAYOUT') + ' ' + this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.refreshUiConfig();
            });
        });
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadLogEventsUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let eventType = (this.eventRecord && this.eventRecord.eventType) ? this.eventRecord.eventType : null;
            let eventRevision = (this.eventRecord && this.eventRecord.revision) ? this.eventRecord.revision : null;
            let eventBusinessUnit = (this.eventRecord && this.eventRecord.businessUnit) ? this.eventRecord.businessUnit : null;
            let params : LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   `event:${eventType}`,
                "typeCode":     "logEvents",
                "typeRev":      eventRevision,
                "businessUnit": eventBusinessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.generalView, this.adminDrawerView ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                }

                this.manageAccess();
                let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
                combinedArrayOfAllSection.forEach(view => uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view));
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                if (this.isFromUIConfig) {
                    this.uiConfigSetup();
                }
                this.enableDisableFields();
                this.updateViews();
            });
        });
    }

    // /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateType() : void {
        if (this.userData.isWebAdmin) {
            this.updateCustomElementsValidations();
        }
    }

    updateCustomElementsValidations(): void {
        if (!isNullOrEmpty(this.lookUpUIElementById)) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (this.lookUpUIElementById.get(key).isCustomElement) {
                    if (this.lookUpUIElementById.get(key).isRequired != this.lookUpUIElementById.get(key).forceRequired) {
                        this.lookUpUIElementById.get(key).isRequired = this.lookUpUIElementById.get(key).forceRequired;
                    }
                    if (this.lookUpUIElementById.get(key).orignalIsLocked != this.lookUpUIElementById.get(key).isLocked) {
                        this.lookUpUIElementById.get(key).orignalIsLocked = this.lookUpUIElementById.get(key).isLocked;
                        this.isCustomElementUpdated = true;
                    }
                    if (this.lookUpUIElementById.get(key).orignalCanFlowOver != this.lookUpUIElementById.get(key).canFlowOver) {
                        this.lookUpUIElementById.get(key).orignalCanFlowOver = this.lookUpUIElementById.get(key).canFlowOver;
                        this.isCustomElementUpdated = true;
                    }
                }
            }
            this.updateUiConfig();
        }
    }

    defaultUiFields(): void {
        this.adminDrawerView = [];
        this.generalView = [];
    }

    /**Save screen to custom elements relation in database */
    updateRecordsToElementsRelation ( ) {
        let elementSpecData = [];
        for (let key of this.lookUpUIElementById.keys()) {
            if ( this.lookUpUIElementById.get(key).isCustomElement ) {
                let spec:LooseObject = {};
                spec.elementId = this.lookUpUIElementById.get(key).elementId;
                spec.isRequired = this.lookUpUIElementById.get(key).isRequired ? "T" : "F";
                spec.isLocked = this.lookUpUIElementById.get(key).isLocked ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById.get(key).canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if ( this.hasCustomElement && this.isCustomElementUpdated ) {
            let params : EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk":          this.eventRecord.snEventPk,
                "moduleRev":         this.eventRecord.revision,
                "moduleName":        "SN",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.eventRecord.businessUnit
            };
            return firstValueFrom(this.logEventsViewEventService.updateRecordsToElementsRelation( params )).then( result => {
                if ( result.message ) {
                    this.showWarningMessage(result.message);
                } else {
                    this.isCustomElementUpdated = false;
                }
            } );
        } else {
            return Promise.resolve([]);
        }
    }

    /**Load custom element in screen */
    loadCustomElements ( ) {
        if (this.eventRecord) {
            let params : CustomElementGetRequestDTO = {
                "moduleFk":     this.eventRecord.snEventPk,
                "moduleRev":    this.eventRecord.revision,
                "moduleSn":     0,
                "businessUnit": this.eventRecord.businessUnit,
                "moduleName":   "SN",
                "screenName":   this.name
            };
            this.customElementData = {};
            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                return firstValueFrom(this.logEventsViewEventService.getAllCustomElements(params)).then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        let elements : CustomElementDTO[] = data.elements ? data.elements : [];
                        if (!this.isFromUIConfig && !this.domain.newRecord) {
                            let params1 : GetRelatedSegmentListRequestDTO = {
                                "partNumber":   this.record.partNumber,
                                "businessUnit": this.record.businessUnit,
                                "rStatus":      'A'
                            };
                            this.logEventsViewEventService.getRelatedSegmentList(params1).subscribe(data1 => {
                                if (data1.message) {
                                    elements = [];
                                    this.showWarningMessage(data1.message);
                                } else {
                                    let params2 : GetEventSegmentRelListRequestDTO = {
                                        "businessUnit": this.userData.businessUnit,
                                        "eventType":    this.eventRecord.eventType,
                                        "revision":     this.eventRecord.revision,
                                        "rStatus":      'A'
                                    };
                                    this.logEventsViewEventService.getEventSegmentRelList(params2).subscribe(data2 =>{
                                        if (data2.message) {
                                            elements = [];
                                            this.showWarningMessage(data2.message);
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
                                let newElementToAdd: TipQaUiElement = {};
                                newElementToAdd = this.prepareElementToDisplay(data.elements[i]);
                                if (this.adminDrawerView) {
                                    this.adminDrawerView.push(newElementToAdd);
                                }
                            }
                        }
                    }
                });
            }
        }
    }

    updateViews() : void {
        this.loadCustomElementsData();
        setTimeout(() => {
            let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
            combinedArrayOfAllSection.forEach(view => uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view));
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        }, 500);
    }

    /**Get custom element data from DB */
    loadCustomElementsData () : Promise<void> {
        let elementIdList = [];
        if ( this.lookUpUIElementById ) {
            for ( let value of this.lookUpUIElementById.values() ) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId);
                }
            }
        }

        if ( this.record && this.record.snLogEventPk && elementIdList.length > 0) {
            let params : CustomElementGetSaveDataRequestDTO = {
                "elementId":     elementIdList,
                "moduleSn":      this.record.snLogEventPk,
                "screenName":    this.name,
                "snTransHistSn": 0,
                "businessUnit":  this.record.businessUnit
            };
            /** Clear the custom data element values before loading them from DB and setting them. */
            this.clearCustomDataElementValues(elementIdList);
            return firstValueFrom(this.logEventsViewEventService.getSavedCustomElementDataForSn( params )).then( data => {
                let message = data.message;
                if ( message ) {
                    this.showWarningMessage( message );
                } else {
                    if ( data.customElementsData ) {
                        this.assignCustomDataToElement( data.customElementsData );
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
    clearCustomDataElementValues(elementIdList) : void {
        for (let i = 0; i < elementIdList.length; i++) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (elementIdList[i] == this.lookUpUIElementById.get(key).elementId) {
                    switch (this.lookUpUIElementById.get(key).elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            this.customElementData[elementIdList[i]] = '';
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':

                            this.customElementData[elementIdList[i]] = "";
                            if (this.lookUpUIElementById.get(key).attachmentSettings) {
                                this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = 0;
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
    assignCustomDataToElement ( dataFromDb, validationOnly? :boolean, moduleName?: AttachmentModuleName, isfromOtherModule?:boolean ) {
        let customElementData = validationOnly ? {} : this.customElementData;
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key of this.lookUpUIElementById.keys() ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById.get(key).elementId ) {
                        switch ( this.lookUpUIElementById.get(key).elementType ) {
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
                                                this.lookUpUIElementById.get(key).memoTextOriginal = lodash.cloneDeep(customElementData[ dataFromDb[i].elementId ]);
                                                customElementData[ dataFromDb[i].elementId ] = data.text;
                                            });
                                        } else {
                                            this.getMemoTextByMtsn( dataFromDb[i].textMtsn).then( data => {
                                                customElementData[ dataFromDb[i].elementId ] = data.text;
                                                this.lookUpUIElementById.get(key).memoTextOriginal = lodash.cloneDeep(customElementData[ dataFromDb[i].elementId ]);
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
                                                this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = data;
                                            });
                                        } else {
                                            this.lookUpUIElementById.get(key).attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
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
                                customElementData[ dataFromDb[i].elementId ] = frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                customElementData[ dataFromDb[i].elementId + 'ev2'] = frmtDateToDate( dataFromDb[i].startTime, true );
                                customElementData[ dataFromDb[i].elementId + 'ev3'] = frmtDateToDate( dataFromDb[i].endTime, true );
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

    // Return memotext for mtsn from other modules
    getMemoTextByMtsnFromOtheModule( mtsn, moduleName ) : Promise<any> {
        let caParams : MemoRequestDTO = {
            "businessUnit": this.record.businessUnit,
            "moduleType":   moduleName,
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.logEventsViewEventService.getMemoText( caParams )).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }

    /**Return memotext for mtsn*/
    getMemoTextByMtsn( mtsn ) : Promise<any>{
        let snParams : MemoRequestDTO = {
            "businessUnit": this.record.businessUnit,
            "moduleType":   'SN',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.logEventsViewEventService.getMemoText( snParams )).then( data => {
            if ( data ) {
                return data;
            }
        } );
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() : void {
        let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() : void {
        let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateType.bind(this));
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() : void {
        this.sortableOptionsAdminDrawer = {
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                this.updateUiConfig();
            },
            "update": () => {
                if (this.receiving) {
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsGeneralView = {
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                this.updateUiConfig();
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

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [ this.commentsAttachSettings ];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    enableDisableFields() : void {
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                    if (this.lookUpUIElementById.get(key).isLocked == true) {
                        this.lookUpUIElementById.get(key).isReadOnly = true;
                        if (this.lookUpUIElementById.get(key).attachmentSettings) {
                            this.lookUpUIElementById.get(key).attachmentSettings.isViewOnly = true;
                        }
                    }
                    if (this.recordViewOnly) {
                        this.lookUpUIElementById.get(key).isReadOnly = true;
                    }
                }
            }
        }
    }

    partNumberChanged () : void {
        this.lookUpPartNumber();
    }

    workOrderChanged () : void {
        this.lookUpWorkOrder();
    }

    lookUpPartNumber (fromElse = 'logEventPartNumber')  {
        if (this.record.partNumber) {
            let params : ItemMasterRequestDTO = {
                "partNumber":   this.record.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.logEventsViewEventService.getItemMaster(params)).then(data => {
                if (data.itemMaster) {
                    if (data.itemMaster.traceBySerialNumber == 'T') {
                        this.updateFromItemMaster(data.itemMaster);
                        return Promise.resolve(true);
                    } else {
                        this.record.partNumber = null;
                        this.record.partDesc = null;
                        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PART_NUMBER_IS_NOT_TRACEABLE_BY_SERIAL_NUMBER').replace('%1%', data.itemMaster.partNumber), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                this.doFocus("fromElse");
                            }, 100);
                            return Promise.resolve(false);
                        });
                    }
                } else {
                    let savedPartNumber = this.record.partNumber;
                    this.record.partNumber = null;
                    this.record.partDesc = null;
                    return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PART_NUMBER_DOES_NOT_EXIST').replace('%1%', savedPartNumber), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            this.doFocus("fromElse");
                        }, 100);
                        return Promise.resolve(false);
                    });
                }
            });
        } else {
            return Promise.resolve(false);
        }
    }

    lookUpWorkOrder () {
        if (this.record.workOrder) {
            let params : WorkOrderRequestDTO = {
                "workOrder":    this.record.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.logEventsViewEventService.getWorkOrder(params).subscribe(data => {
                if (data.workOrder) {
                    this.updateFromWorkOrder(data.workOrder);
                } else {
                    let savedWorkOrder = this.record.workOrder;
                    this.record.workOrder = null;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('WORK_ORDER_DOES_NOT_EXIST').replace('%1%', savedWorkOrder), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            this.doFocus("logEventWorkOrder");
                        }, 100);
                        return false;
                    });
                }
            });
        }
    }

    updateFromItemMaster (itemMaster) : void {
        this.record.partNumber = itemMaster.partNumber;
        this.record.partDesc = itemMaster.partDesc;
    }

    updateFromWorkOrder (workOrder) : void {
        this.record.partNumber = workOrder.partNumber;
        this.lookUpPartNumber('logEventWorkOrder').then(success => {
            if (success) {
                this.record.workOrder = workOrder.workOrder;
            }
        });
    }

    updateFromSerialAssign (serialAssign) : void {
        this.record.partNumber = serialAssign.partNumber;
        this.lookUpPartNumber('logEventSerialNumber').then(success => {
            if (success) {
                this.record.serialNumber = serialAssign.serialnum;
                this.record.workOrder = serialAssign.workOrder;
            }
        });
    }

    openPartNumberFindForm() : void {
        if (this.recordViewOnly) {
            return;
        }
        setTimeout(() => {
            this.partNumberFindForm.loadComponent().then(component => {
                let params = {
                    "forceTraceBySerialNumber":    'T',
                };
                component.showFindForm(false, params);
            });
            //focusBackModalWhenPartNumberFindFormHide();
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.updateFromItemMaster(selectedRow[0]);
        }
    }

    openWorkOrderFindForm() : void {
        if (this.recordViewOnly) {
            return;
        }
        setTimeout(() => {
            this.workOrderFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
            //focusBackModalWhenWorkOrderFindFormHide(); ///implementation doesn't exist in ts
        }, 0);
    }

    selectWorkOrderFind(row) : void {
        if (row && row.workOrder) {
            this.updateFromWorkOrder(row);
        }
    }

    openSerialAssignFindForm() : void {
        if (this.recordViewOnly) {
            return;
        }
        setTimeout(() => {
            this.serialAssignFindForm.loadComponent().then(component => {
                component.showFindForm(false);
            });
        }, 0);
    }

    serialAssignFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].serialnum) {
            this.updateFromSerialAssign(selectedRow[0]);
        }
    }

    getCurrentDbDate() {
        return firstValueFrom(this.logEventsViewEventService.getCurrentDBTime()).then(data => {
            return new Date(data.currentDate);
        });
    }

    createNewRecord (partNumber, serialNumber, workOrder) : void {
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
            this.record.eventDate = date as unknown as string;
        });
    }

    setAttachmentSettings() : void {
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
        this.allAttachmentBarSettings = [this.commentsAttachSettings];
    }

    commentAttachmentSaveEvent (attachmentGrp) : void {
        this.record.attachmentGrp = attachmentGrp;
    }

    setCommentsTextEditor() : void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsTextEditor, editorConfig);
    }

    setUiConfigCommentsTextEditor() : void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsTextUiConfig, editorConfig);
    }

    showEventInfo () : void {
        showModal(this.infoModal.nativeElement);
    }

    dateToFrmtDateDetailedWithoutAmPm(dateModified) {
        return dateToFrmtDateDetailedWithoutAmPm(dateModified);
    }

    updateDmWhereUsedList(): void {
        const settings = this.commentsAttachmentBar.settings();
        this.commentsAttachSettings = {
            ...settings,
            prevAttachGrp: settings.attachmentGrp,
            attachmentGrp: this.record.attachmentGrp
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentsAttachSettings],
            this.commentsAttachmentBar.attachmentService,
            this.commentsAttachmentBar.lang()
        );
    }

    cleanup(eventType, transitionInfo?): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.isFromUIConfig && this.uiconfigdomain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
}

