'use strict';
import BaseComponentController from '../../../baseComponent.controller';
import { Component, OnDestroy, ElementRef, OnInit, signal, viewChild, Renderer2, ChangeDetectionStrategy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { WorkInstructionSpecificInstructionsDataService } from "./workInstructionSpecificInstructionsData.service";
import { PartitionedHtmlStringsAndSpanIds, WorkInstructionDomain } from "../../workInstruction.domain";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import * as lodash from 'lodash';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { addElementsToEditor, addSingleCustomElementToEditor, divideHtmlStringIntoSegmentsBySpan, hideModal, removeDataSegmentElementFromEditor, showModal, cleanTinyMCEEditor, getTinyMCEEditorHtmlElement, addElementsToAuditTrail } from '../../../../utils/htmlComponentUtils';
import { GOperation } from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { uiLayoutUtils } from '../../../../utils/uiLayoutUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import DataSource from 'devextreme/data/data_source';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { AssetFamilyFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { TipOperationUpdateFormComponent } from 'src/sm_client/app/components/common/tipOperationUpdateForm/tipOperationUpdateForm.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { map } from "rxjs/operators";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { EditorComponent, EditorModule } from '@tinymce/tinymce-angular';
import { getDefaultTinyMCEEditorConfig } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DomSanitizer } from "@angular/platform-browser";
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'work-instruction-specific-instruction-data',
    templateUrl: './workinstructionspecificinstructionsdata.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        EditorModule,
        TipOperationUpdateFormComponent,
        DataSegmentFindFormComponent,
        AssetFamilyFindFormComponent,
        AssetNumberFindFormComponent,
        TipAttachmentBarModule,
        GridModule,
        TipAttachmentBarComponent
    ]
})
export class WorkInstructionSpecificInstructionsDataComponent extends BaseComponentController {

    workInstructionSpecificInstructionsDataService: WorkInstructionSpecificInstructionsDataService;
    customElementData = signal<any>(null);
    domain: WorkInstructionDomain;
    recordAssetGroupsGridContainer: string;
    customDataCaptureView = signal<any>(null);
    visibleAttachSettings = signal<any>(null);
    specificAttachSettings = signal<any>(null);
    auditTrailVisibleAttachmentSettings = signal<any>(null);
    specificInstructionAuditTrailAttachmentSettings = signal<any>(null);
    isFromMfgPlan = signal<boolean>(false);
    specificInstructionAuditTrailSelectedRecord = signal<any>(null);
    mdManufacturingPlanDomain = signal<any>(null);
    isDataModified = signal<boolean>(false);
    messageDialogBoxService: MessageDialogBoxService;
    originalTimeLapseEvents = signal<any>(null);
    auditTrailCustomDataCaptureView = signal<any>(null);
    retrievalMethods = signal<any>(null);
    assetSegmentRecordToAdd = signal<any>(null);
    segmentRecord = signal<any>(null);
    customDataCalcGridData = signal<any>(null);
    enableCustomDataCaptureOriginal = signal<boolean>(false);
    enableCustomDataCapture = signal<boolean>(false);
    dateModified = signal<Date | string | null>(null);
    whoModified = signal<string>('');
    customRecordRev = signal<number | null>(null);
    assetTypePromtLabel = signal<string>('');
    assetTypePromtHeader = signal<string>('');
    assetTypeLabel = signal<string>('');
    currentRecordIndex = signal<number>(0);
    timeLapseEventListData = signal<any>(null);
    selectedRecordAssetRowIndex = signal<number>(0);
    currentInstOperation = signal<GOperation | null>(null);
    recordAssetGroupsGridConfig = signal<any>(null);
    htmlElementTemp = signal<any>('');
    buildElementsList = signal<any>(null);
    specificInstructionAuditTrailListGridContainer: string;
    specificInstructionAuditTrailListGenericName: string;
    specificInstructionAuditTrailListGridData = signal<any>(null);
    specificInstructionAuditTrailListGridCanEdit = signal<boolean>(false);
    qyeryButton = signal<boolean>(false);
    auditTrailFirstLoad = signal<boolean>(true);
    mapSource = signal<any>(null);
    customDataCalcGridContainer: string;
    operationCodeCollections = signal<any>(null);
    currentSpecificInstructionAuditTrailGridResults = signal<any>(null);
    customDataCalcGridInstance = signal<any>(null);
    customDataCalcGridConfig = signal<any>(null);
    specificInstructionAuditListHelper = signal<GridHelper | null>(null);
    opCodeCustomDataCalcGridHelper = signal<GridHelper | null>(null);
    customDataCalcGridGenericName: string;
    timeLapseEventListGridConainer: string;
    specificInstructionAuditTrailListGridConfig = signal<any>(null);
    partitionedHtmlStringsAndSpanIds = signal<PartitionedHtmlStringsAndSpanIds | null>(null);
    tinyMceDisabled = signal<boolean>(false);
    tinyMceLoaded = signal<boolean>(false);
    tinyMceConfig = signal<any>(null);
    tinymceFirstLoad = signal<boolean>(true);
    isAuditTrailGridContentReady = signal<boolean>(false);
    isAuditTrailScreen = signal<boolean>(false);

    specificInstructionAuditListComponent = viewChild.required<GridComponent>('specificInstructionAuditListComponent');
    customDataCalcGridComponent = viewChild.required<GridComponent>('customDataCalcGridComponent');
    operationUpdateFormComponent = viewChild.required<TipOperationUpdateFormComponent>(TipOperationUpdateFormComponent);
    dataSegmentFindFormComponent = viewChild.required<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    assetFamilyFindFormComponent = viewChild.required<AssetFamilyFindFormComponent>(AssetFamilyFindFormComponent);
    assetNumberFindFormComponent = viewChild.required<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);
    timeLapseEventListGridComponent = viewChild.required<GridComponent>('timeLapseEventListGridComponent');
    recordAssetGroupsGridComponent = viewChild.required<GridComponent>('recordAssetGroupsGridComponent');
    specificAttachmentBar = viewChild.required<TipAttachmentBarComponent>('specificAttachment');
    visibleAttachmentBar = viewChild.required<TipAttachmentBarComponent>('visibleAttachment');
    tinyMceEditor = viewChild.required<EditorComponent>('tinyMceEditor');

    constructor (workInstructionSpecificInstructionsDataService: WorkInstructionSpecificInstructionsDataService, angularDataService : AngularDataService, workInstructionDomain : WorkInstructionDomain, navigationService: NavigationService, tipSharedService: TipSharedService,
        private renderer : Renderer2, private elementRef: ElementRef, private sanitizer: DomSanitizer, protected router: Router) {
        super( 'WorkInstructionSpecificInstructionsData', angularDataService, navigationService, workInstructionDomain, tipSharedService, router);
        this.domain = workInstructionDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        //this.$scope = $scope;
        //this.$compile = $compile;
        this.customDataCaptureView.set([]);
        this.tinyMceConfig.set(getDefaultTinyMCEEditorConfig(this, true));
        this.tinyMceLoaded.set(false);
        this.tinymceFirstLoad.set(true);
        this.isAuditTrailGridContentReady.set(false);
        this.isAuditTrailScreen.set(false);

        this.customElementData.set({});
        this.buildElementsList.set({});
        this.originalTimeLapseEvents.set([]);
        this.customDataCaptureView.set([]);
        this.specificInstructionAuditTrailSelectedRecord.set({});
        this.htmlElementTemp.set("");
        const wi = this.domain.workInstructions();
        this.visibleAttachSettings.set({
            "isViewOnly":          !this.canEditOrDeleteSpecificInstruction(),
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        wi.specificInstructionsHeader ? wi.specificInstructionsHeader.businessUnit : "",
            "attachmentGrp":       wi.specificInstructionsHeader ? wi.specificInstructionsHeader.attachmentGrpViewable : 0,
            "viewingDoc":          false,
            "attachmentGrpList":   null,
            "allowedFileTypes": [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "bmp" ]
        });

        this.specificAttachSettings.set({
            "isViewOnly":              !this.canEditOrDeleteSpecificInstruction(),
            "moduleType":              "SN",
            "canInsertAttachment":     true,
            "maxAttachmentSize":       0,
            "allowProprietary":        false,
            "canShowProprietary":      false,
            "businessUnit":            wi.specificInstructionsHeader ? wi.specificInstructionsHeader.businessUnit : "",
            "attachmentGrp":           wi.specificInstructionsHeader ? wi.specificInstructionsHeader.attachmentGrp : 0,
            "viewingDoc":              false,
            "requirePagesForPdfFiles": true,
            "attachmentGrpList":       null
        });

        this.auditTrailVisibleAttachmentSettings.set({
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "insertFileOnly":      true,
            "allowedFileTypes": [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "bmp" ]
        });

        this.specificInstructionAuditTrailAttachmentSettings.set({
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });

        this.setupAttachBars(this.visibleAttachSettings());
        this.setupAttachBars(this.specificAttachSettings());
        this.setupAttachBars(this.auditTrailVisibleAttachmentSettings());
        this.setupAttachBars(this.specificInstructionAuditTrailAttachmentSettings());
        this.setSpecificInstructionData();
        //this.initializeCustomVariable();
        var self = this;

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_LIST_CHANGED', () => {
            this.loadSpecificInstructionData();
        });

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_CHANGED', () => {
            this.loadSpecificInstructionData();
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_ELEMENT_REL', () => {
            this.updateDmWhereUsedList();
            this.saveUpdateElementsRelation();
            this.setAttachmentGrps();
        });

        // $scope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams) {
        //     if (self.domain.workInstructions.recordEdited == true) {
        //         event.preventDefault();
        //         self.warningMessage = self.lang().SAVE_DATA_WARNING;
        //         showModal('#generalWorkInstructionDataWarningModal');
        //     }
        //     // transitionTo() promise will be rejected with
        //     // a 'transition prevented' error
        // });

        // $scope.$on( 'tip:logout', () => {
        //     $log.info( " tip:logout" );
        //     self.removeOrAddListeners( false );
        //     var doLogout = self.cleanup( "tip:logout" );
        //     if ( angular.isUndefined( doLogout ) ) {
        //         doLogout = true;
        //     }
        //     if ( doLogout ) {
        //         self.logout( true );
        //     } else {
        //         self.springlogout();
        //     }
        // } );
        //$("#workInstructionSpecificInstructions").addClass("active");

        this.recordAssetGroupsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER;
        this.recordAssetGroupsGridConfig.set(this.getRecordAssetGroupsGridConfig(this));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
          super.onInit();
    }

    ngAfterViewInit(): void{
        this.timeLapseEventListGridConainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        this.specificInstructionAuditListHelper.set(new GridHelper(this.angularDataService, this.specificInstructionAuditTrailListGridContainer, this.specificInstructionAuditTrailListGenericName, this.specificInstructionAuditListComponent().getGridInstance()));
        this.opCodeCustomDataCalcGridHelper.set(new GridHelper(this.angularDataService, this.customDataCalcGridContainer, this.customDataCalcGridGenericName, this.customDataCalcGridComponent().getGridInstance()));
        this.initializeCustomVariable();
        this.domain.allAttachmentBars = [this.specificAttachmentBar(), this.visibleAttachmentBar()];
    }

    canEditOrDeleteSpecificInstruction() {
        const wi = this.domain.workInstructions();
        let record = wi.specificInstructionsHeader;
        let header = wi.header;
        let clonedRecord = wi.specificInstructions;
        return !this.domain.screenIsViewOnly() && !this.objectIsEmpty(record) && (record.snSpecInstructionsPk == 0
        || (wi.queryType == 'routing'
        && clonedRecord.routeCode == header.routeCode && clonedRecord.routeNumber == header.routingNumber)
        || (wi.queryType == 'workOrder'
        && (record.workOrder == header.workOrder))
        && (wi.selectedOperationStep && ((wi.selectedOperationStep.operationStatus == 'W' || wi.selectedOperationStep.operationStatus == 'A') && this.domain.canEditCurrentOperationStep)
        && (wi.selectedWo && (wi.selectedWo.manufacturingPlanRequired == "F" || wi.selectedWo.planApprovalStatus != "APPROVED")))
        ) && (wi.queryType != 'routing' || !wi.selectedRouting ||
        wi.selectedRouting.planNumber === 0)
        && this.isEditableBasedOnHoldStep()
        && this.isEditableBasedOnOpStep()
        && !this.isAuditTrailScreen();
    }

    isEditableBasedOnHoldStep () {
        const wi = this.domain.workInstructions();
        return wi.queryType == 'routing' || (wi && !this.isOperationStepOnHold(wi.selectedOperationStep));
    }

    isOperationStepOnHold(operationStep) {
        let holdStepOrder = lodash.get(this.domain.workInstructions(), "selectedWo.holdStepOrder", null);
        let holdStepOrderSub = lodash.get(this.domain.workInstructions(), "selectedWo.holdStepOrderSub", null);
        return holdStepOrder != null &&
            holdStepOrderSub != null &&
            operationStep &&
            (operationStep.stepOrder < holdStepOrder ||
                (operationStep.stepOrder == holdStepOrder && operationStep.stepOrderSub < holdStepOrderSub)
            );
    }

    isEditableBasedOnOpStep() {
        return !this.domain.alwEditRouteInspStepOnly() || this.domain.allowedOpMethods.includes(lodash.get(this.domain.workInstructions(), "selectedOperationStep.launchExternalType", ""));
    }

    loadSpecificInstructionData() {
        setTimeout(() => {
            this.customDataCaptureView.set([]);
            this.domain.customDataCaptureView = [];
            this.setSpecificInstructionData();
        }, 50);
        this.visibleAttachSettings.update(settings => ({ ...settings, isViewOnly: !this.canEditOrDeleteSpecificInstruction() }));
        this.specificAttachSettings.update(settings => ({ ...settings, isViewOnly: !this.canEditOrDeleteSpecificInstruction() }));
    }

    createNewLineAndMoveCursor() {
        // Create a new <br> element
        let br = document.createElement('br');

        // Get the current selection
        let selection = window.getSelection();
        let range = selection.getRangeAt(0);

        // Insert the <br> element at the caret position
        range.insertNode(br);

        // Move the caret after the <br> element
        range.setStartAfter(br);
        range.setEndAfter(br);
        selection.removeAllRanges();
        selection.addRange(range);
    }

    findSubSelectorAndSetFont(selector) { /// simple DFS approach
        if (selector.style.fontFamily) {
            selector.style.fontFamily = this.replaceFont(selector.style.fontFamily);
        }
        let subSelectors = selector.children;
        for (let subSelector of subSelectors) {
            if (subSelector.children.length > 0) {
                this.findSubSelectorAndSetFont(subSelector);
            }
        }
    }

    replaceFont(font) {
        font = font ? font.replace("\"", "").replace("'", "") : null;
        if (font) {
            return "Open Sans";
        }
        return font;
    }

    // getEditorConfig() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 350;
    //     // editorConfig.readOnly = 'vm.screenIsViewOnly';
    //     editorConfig.onContentReady = (e) => {
    //         $log.info('onContentReady');
    //         let instance = e.component;
    //         let quillInstane = instance.getQuillInstance();
    //         quillInstane.on('text-change', function(delta, oldDelta, source) {
    //             if (source == 'user') {
    //                 self.updateSpecificInstructionText();
    //             }
    //         });
    //     };
    //     editorConfig.bindingOptions = {
    //         //"value":    'vm.domain.workInstructions.specificInstructionsHeaderText',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    updateSpecificInstructionText () {
        this.editRecord();
    }

    editRecord() {
        this.acquireSpecInstLockIfNeeded();

        this.domain.workInstructions.update(wi => {
            wi.recordEdited = true;
            wi.textEdited = true;
            return wi;
        });
    }

    async setSpecificInstructionData() {
        await this.checkIfTinyMceLoaded();
        const wi = this.domain.workInstructions();
        this.visibleAttachSettings.update(settings => ({ ...settings, businessUnit: wi.specificInstructionsHeader ? wi.specificInstructionsHeader.businessUnit : "" }));
        this.specificAttachSettings.update(settings => ({ ...settings, businessUnit: wi.specificInstructionsHeader ? wi.specificInstructionsHeader.businessUnit : "" }));

        this.setAttachmentGrps();
        this.htmlElementTemp.set("");
        this.partitionedHtmlStringsAndSpanIds.set(divideHtmlStringIntoSegmentsBySpan(wi.specificInstructionsHeaderText));
        //set custom data
        if ((wi.specificInstructionsHeaderText && wi.specificInstructionsHeaderText != null) || wi.recordEdited) {
            if (wi.specificInstructionsHeader.snSpecInstructionsPk != 0) {
                await this.loadElements();
                let self = this;
                setTimeout(() => {
                    const editorBody = this.tinyMceEditor()?.editor?.getBody();
                    if (!editorBody) {
                        return; // Editor not ready yet
                    }

                    if (!this.checkEditOrDeleteSpecificInstruction(self)) {
                        this.tinyMceEditor().editor.getBody().setAttribute('contenteditable', 'false');
                        this.tinyMceEditor().editor.nodeChanged();
                    } else {
                        this.tinyMceEditor().editor.getBody().setAttribute('contenteditable', 'true');
                        this.tinyMceEditor().editor.nodeChanged();
                    }
                    this.domain.recordEdited.set(false);
                }, 500);
            } else {
                setTimeout(() => {
                    this.tinyMceEditor().editor.getBody().setAttribute('contenteditable', 'true');
                    this.tinyMceEditor().editor.nodeChanged();
                    this.setCustomDataCaptureView();
                }, 500);
            }
        } else {
            cleanTinyMCEEditor(this.tinyMceEditor);
            setTimeout(() => {
                this.tinyMceEditor().editor.getBody().setAttribute('contenteditable', 'false');
                this.tinyMceEditor().editor.nodeChanged();
            }, 500);
        }
    }

    checkEditOrDeleteSpecificInstruction(self) {
        const wi = self.domain.workInstructions();
        let record = wi.specificInstructionsHeader;
        let header = wi.header;
        let clonedRecord = wi.specificInstructions;

        // Return false if locked by other user
        if (self.domain.wiSpecInstLockState.lockedByOther) {
            return false;
        }

        return !self.domain.screenIsViewOnly() && !self.objectIsEmpty(record) && (record.snSpecInstructionsPk == 0
        || (wi.queryType == 'routing'
        && clonedRecord.routeCode == header.routeCode && clonedRecord.routeNumber == header.routingNumber)
        || (wi.queryType == 'workOrder'
        && (record.workOrder == header.workOrder))
        && (wi.selectedOperationStep && (wi.selectedOperationStep.operationStatus == 'W' && self.domain.canEditCurrentOperationStep)
        && (wi.selectedWo && (wi.selectedWo.manufacturingPlanRequired == "F" || wi.selectedWo.planApprovalStatus != "APPROVED")))
        ) && self.isEditableBasedOnHoldStep()
        && self.isEditableBasedOnOpStep();
    }

    saveTimeLapseEventChanges (operationTimeLapseDataList) {
        let params = {
            "timeLapseEventData": operationTimeLapseDataList
        };

        return firstValueFrom(this.angularDataService.saveOperationTimeLapseData(params).pipe(map(response => response.body))).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#generalRoutingOpWarningModal');
            } else {
                return data;
            }
        });
    }

    updateOperationRevisionForTemplates(operationRecord) {
        if (this.isFromMfgPlan() && this.mdManufacturingPlanDomain()?.currentSelectedRecord?.planNumber == operationRecord.planNumber
            && this.mdManufacturingPlanDomain()?.currentSelectedRecord?.planRevision == operationRecord.planRevision) {
            if (this.mdManufacturingPlanDomain()?.currentSelectedRecord?.routeCode) {
                let params = {
                    "routeCodeTemplateList": [ this.mdManufacturingPlanDomain().currentSelectedRecord ],
                    "operationRecord":       operationRecord
                };
                this.angularDataService.updateRouteCodeTemplateList( params ).pipe(map(response => response.body)).subscribe( data =>{
                    if ( data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
            }
        } else if (!operationRecord.planNumber && !operationRecord.planRevision) { // checking both null and 0
            let formParams = {
                "isFromMfgPlan":   this.isFromMfgPlan,
                "operationRecord": operationRecord
            };
            this.operationUpdateFormComponent().openOperationUpdateForm(formParams);
        }
    }

    getOperationTimeLapseDataList (customDataCaptureView) {
        if ( customDataCaptureView.isDataModified ) {
            this.isDataModified.set(true);
        }
        let operationTimeLapseDataList: any = [];
        let attributes = customDataCaptureView.attributes;
        for (let i = 0; i < attributes.length; i++) {
            let operationTimeLapseObj: any = {
                "gOperationPk":              this.domain.workInstructions().selectedOperationStep.goperationPk,
                "gUiElementPk":              customDataCaptureView.guiElementsPk,
                "dataSegmentPk":             attributes[i].guiElementsPk,
                "operationCodeCollectionPk": attributes[i].operationCodeCollectionPk,
                "stepOrder":                 attributes[i].stepOrder,
                "subStepOrder":              attributes[i].subStepOrder,
                "opCodeRevision":            this.customRecordRev,
                "modulePk":                  this.domain.workInstructions().specificInstructionsHeader.snSpecInstructionsPk
            };
            operationTimeLapseDataList.push(operationTimeLapseObj);
        }
        return operationTimeLapseDataList;
    }

    async loadElements () {
        this.originalTimeLapseEvents.set([]);
        this.customRecordRev.set(null);
        const wi = this.domain.workInstructions();
        let params = {
            "moduleFk":   wi.specificInstructionsHeader.snSpecInstructionsPk,
            "moduleRev":  wi.specificInstructionsHeader.specInstRev,
            "moduleName": "SNS",
            "screenName": "specificInstructions"
        };
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            const result = await firstValueFrom(this.angularDataService.getAllCustomElements(params));
            const data = result.body;
            let message = data.message;
            if (message) {
                this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                showModal('#generalWorkInstructionDataWarningModal');
            } else {
                if (data.customRecordDetail) {
                    this.enableCustomDataCaptureOriginal.set(data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false);
                    this.enableCustomDataCapture.set(data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false);
                    this.dateModified.set(data.customRecordDetail.dateModified);
                    this.whoModified.set(data.customRecordDetail.whoModified);
                    this.customRecordRev.set(data.customRecordDetail.revision);
                }
                if (data.elements && data.elements.length > 0) {
                    data.elements.forEach(element => {
                        element.embeddedHtml = true;
                        element.isVisible = true;
                        element.isReadOnly = true;
                        element.updateElement = true;
                        element.isRequired = element.isRequired == 'T' ? true : false;
                        element.id = element.elementId;
                        element.isViewOnlyUser = !this.checkEditOrDeleteSpecificInstruction(this);
                        element.isRequiredCheckboxDisabled = element.isViewOnlyUser;
                        if (element.elementType === 'attachmentbarWithTextarea') {
                            if (element.attachmentSettings && element.attachmentSettings.isViewOnly) {
                                element.attachmentSettings.isViewOnly = !this.checkEditOrDeleteSpecificInstruction(this);
                            } else {
                                element.attachmentSettings = {
                                    "isViewOnly": !this.checkEditOrDeleteSpecificInstruction(this)
                                };
                            }
                        }
                        //Convert String to JSON object
                        if (element.attributes && element.elementType != 'timeLapseEvent') {
                            let lData = JSON.parse(element.attributes);
                            lData.tempNumMaxValue = lodash.cloneDeep(lData.numMaxValue);
                            lData.tempNumMinValue = lodash.cloneDeep(lData.numMinValue);
                            lData.numMaxValue = null;
                            lData.numMinValue = null;
                            for (let key in lData) {
                                element[key] = lData[key];
                            }
                        }
                    });
                    for (var i = 0; i < data.elements.length; i++) {
                        if (data.elements[i].elementType === 'timeLapseEvent') {
                            await this.prepareTimeLapseEvent(data.elements[i], false);
                        }
                        if (data.elements[i].elementType == "recordAsset") {
                            this.processRecordAssetGroupInfo(data.elements[i]);
                            this.prepareSubElementsForRecordAsset(data.elements[i]);
                        }
                        if (data.elements[i].elementType === 'customDataCalculation') {
                            const gridData = this.customDataCalcGridData();
                            if (data.elements[i].customGrid) {
                                gridData[data.elements[i].elementId] = data.elements[i].customGrid;
                            } else {
                                gridData[data.elements[i].elementId] = [];
                            }
                            this.customDataCalcGridData.set(gridData);
                        }
                    }
                    data.elements.forEach(item => this.setAssetRecordTypeElementLabel(item));
                    this.customDataCaptureView.set(data.elements);
                    const view = this.customDataCaptureView();
                    uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view);
                    this.customDataCaptureView.set(view);
                }
                this.buildCustomDataElements(false);
                setTimeout(() => {
                    this.tinymceFirstLoad.set(true);
                    this.tinyMceEditor().editor.save();
                    this.tinyMceEditor().editor.setDirty(false);
                }, 100);
            }
        }
    }

    buildCustomDataElements(isAuditTrail) {
        if (isAuditTrail) {
            addElementsToAuditTrail(this.auditTrailCustomDataCaptureView(), this.angularDataService, this.renderer, this, "specificInstructions");
        } else {
            const partitioned = this.partitionedHtmlStringsAndSpanIds();
            addElementsToEditor(this.customDataCaptureView(), this.angularDataService, this.renderer, this, "specificInstructions", partitioned.instructionStringsPartionedBySpan, partitioned.customElementSpanIds, this.tinyMceEditor().editor);
            this.cancelDataModified(isAuditTrail);
        }
    }

    cancelDataModified(isAuditTrail) {
        const wi = this.domain.workInstructions();
        if (wi.specificInstructionsHeader.snSpecInstructionsPk != 0 && !isAuditTrail) {
            this.domain.workInstructions.update(w => {
                w.recordEdited = false;
                w.textEdited = false;
                return w;
            });
        }
    }

    openAssetFamilyFindForm () {
        //marker
        this.assetFamilyFindFormComponent().showFindForm();
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
       // angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.updateAssetValueInGrid(selectedRows[0].toolFamily);
        }
    }

    openAssetNumberFindForm() {
        //angular.element( '#assetNumberQuery' ).modal( 'show' );
        this.assetNumberFindFormComponent().showFindForm();
    }

    assetNumberFindFormGridClickOK(rows) {
        //angular.element( '#assetNumberQuery' ).modal( 'hide' );
        if (rows && rows.length > 0) {
            this.updateAssetValueInGrid(rows[0].toolNum);
        }
    }

    setAssetSegmentPromptInputLabel() {
        if (this.segmentRecord().assetInputType === 'assetNumber') {
            this.assetTypePromtLabel.set(this.lang().ASSET_NUMBER_TO_CAPTURE);
            this.assetTypePromtHeader.set(this.lang().PLEASE_ENTER_ASSET_NUMBERS_TO_CAPTURE);
        } else if (this.segmentRecord().assetInputType === 'assetFamily') {
            this.assetTypePromtLabel.set(this.lang().ASSET_FAMILY_TO_CAPTURE);
            this.assetTypePromtHeader.set(this.lang().PLEASE_ENTER_ASSET_FAMILIES_TO_CAPTURE);
        } else {
            this.assetTypeLabel.set('');
            this.assetTypePromtHeader.set('');
        }
    }

    cancelTimeLapseEventChanges (timeLapseDataSegmentPK) {
        let originalTimeLapseDataSegment = this.originalTimeLapseEvents().find(x => x.guiElementsPk === timeLapseDataSegmentPK);

        const view = this.customDataCaptureView();
        for ( var i = 0;i < view.length;i++ ) {
            if (view[i].guiElementsPk === timeLapseDataSegmentPK) {
                view[i].attributes = lodash.cloneDeep(originalTimeLapseDataSegment.attributes);
                view[i].isDataModified = false;
            }
        }
        this.customDataCaptureView.set(view);

        var isModified = false;
        this.originalTimeLapseEvents().forEach(event => {
            for ( var i = 0;i < view.length;i++ ) {
                if (view[i].guiElementsPk === event.guiElementsPk && view[i].isDataModified) {
                    isModified = true;
                }
            }
        });

        this.isDataModified.set(isModified || this.isDataModified());
    }

    setAssetRecordTypeElementLabel(elementToView) {
        this.setAssetRecordSpecData(elementToView);
        if (elementToView.elementType == 'recordAsset') {
            let label = "";
            let elementAttributes = JSON.parse(elementToView.attributes);
            if (elementAttributes.assetInputType === "assetNumber") {
                label = this.lang().RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', elementToView.assetNumber || elementAttributes.assetNumber || '');
            } else if (elementAttributes.assetInputType === 'assetFamily') {
                label = this.lang().RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', elementToView.assetFamily || elementAttributes.assetNumber || '');
            } else {
                label = elementToView.label;
            }
            elementToView.label = label;
        }
    }

    async getDataSegments() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };

        const data = await firstValueFrom(this.angularDataService.findCustomElement(params));//.then(data =>{
        let dataSegmentListGridData = [];
        if (data.message) {
            this.warningMessage = data.message;
            showModal('#specificInstructionDetailsWarningModal');
        } else {
            dataSegmentListGridData = data.customElements;
        }
        return dataSegmentListGridData;
    }

    getOperationCodes() {
        const wi = this.domain.workInstructions();
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "operationCode": wi.specificInstructionsHeader.operationCode,
            "planNumber":    wi.specificInstructionsHeader.planNumber,
            "planRevision":  wi.specificInstructionsHeader.planRevision
        };

        return firstValueFrom(this.angularDataService.getSpecInstOperationInfo(params).pipe(map(response => response.body))).then(data => {
            let temp = [];
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#specificInstructionDetailsWarningModal');
            } else {
                temp = data.routingOpList.map(item => {
                    item.operationCodeCollectionPk = item.goperationPk;
                    delete item.goperationPk;
                    return item;
                });
                if (data.specInstOperation) {
                    this.currentInstOperation = data.specInstOperation;
                } else {
                    this.currentInstOperation = null;
                }
            }
            return temp;
        });
    }

    async prepareTimeLapseEvent (timeLapseEvent, isNew) {
        timeLapseEvent.attributes = JSON.parse(timeLapseEvent.attributes);
        let dataSegments: any = [];
        this.timeLapseEventListData.set([]);

        const data = await this.getDataSegments();
        //find segments by matching element Id
        for (var i = 0; i < timeLapseEvent.attributes.length; i++) {
            let element = timeLapseEvent.attributes[i];
            let segment = data.find(x => x.guiElementsPk === element.elementsPk);
            if ( segment ) {
                segment = lodash.cloneDeep(segment);
                if ( element.warnMinutes )
                    segment.warnMinutes = element.warnMinutes;
                if ( element.warnPriorToFailure )
                    segment.warnPriorToFailure = element.warnPriorToFailure;
                if ( element.minDuration )
                    segment.minDuration = element.minDuration;
                if ( element.maxDuration )
                    segment.maxDuration = element.maxDuration;

                segment.stepOrder = null;
                segment.subStepOrder = null;
                segment.operationCodeEvaluated = null;
                segment.operationCodeCollectionPk = i > 0 ? this.domain.workInstructions().selectedOperationStep.goperationPk : null;
                segment.attributes = typeof segment.attributes == 'string' ? JSON.parse(segment.attributes) : segment.attributes;
                dataSegments.push(segment);
            }
        }

        if (dataSegments.length) {
            const data = await this.getOperationCodes();
            this.operationCodeCollections.set(data);
            if (this.currentInstOperation()) {
                this.domain.workInstructions().selectedOperationStep.goperationPk = this.currentInstOperation().goperationPk;
            }

            if (dataSegments.length > 1) {
                //TWJ-5248: Last time lapse row should have the current operation code
                dataSegments[dataSegments.length - 1].operationCodeCollectionPk = this.domain.workInstructions().selectedOperationStep.goperationPk;
            }

            timeLapseEvent.attributes = dataSegments;
            timeLapseEvent.id = timeLapseEvent.elementId;
            if ( isNew ) {
                this.prepareTimeLapseGridConfig(timeLapseEvent);
                this.prepareElementToDisplay( timeLapseEvent );
                this.createHtml(timeLapseEvent);
                this.isDataModified.set(true);
                //this.customDataCaptureView.push( timeLapseEvent );
            } else {
                const data = await this.getOperationTimeLapseData(this.domain.workInstructions().selectedOperationStep.goperationPk, timeLapseEvent.guiElementsPk,
                this.domain.workInstructions().specificInstructionsHeader.snSpecInstructionsPk);//.then(data=>{
                let attributes = timeLapseEvent.attributes;

                data.sort((a, b) => a.operationTimeLapseDataPk > b.operationTimeLapseDataPk ? -1 : 1);

                for (let i = 0; i < attributes.length; i++) {
                    let segment = data.find(x => x.dataSegmentPk === attributes[i].guiElementsPk && (this.isNullOrEmpty(x.modulePk) || x.modulePk == this.domain.workInstructions().specificInstructionsHeader.snSpecInstructionsPk));
                    if (segment) {
                        attributes[i].stepOrder = segment.stepOrder;
                        attributes[i].subStepOrder = segment.subStepOrder;
                        attributes[i].operationCodeCollectionPk = segment.operationCodeCollectionPk;

                        if ( i > 0 ) {
                            attributes[i].operationCodeEvaluated = attributes[0].operationCodeCollectionPk;
                        }
                    }
                }

                for ( let i = 0; i < this.customDataCaptureView.length ;i++) {
                    if (this.customDataCaptureView[i].guiElementsPk == timeLapseEvent.guiElementsPk) {
                        this.customDataCaptureView[i] = timeLapseEvent;
                        break;
                    }
                }
                this.prepareTimeLapseGridConfig(timeLapseEvent);
            }
        }
    }

    getOperationTimeLapseData(gOperationPk, gUiElementPk, specInstPk) {
        const wi = this.domain.workInstructions();
        let params = {
            "gOperationPk": gOperationPk,
            "gUiElementPk": gUiElementPk,
            "modulePk":     specInstPk,
            "planNumber":   wi.specificInstructionsHeader.planNumber,
            "planRevision": wi.specificInstructionsHeader.planRevision,
            "businessUnit": this.userData.businessUnit
        };

        return firstValueFrom(this.angularDataService.getOperationTimeLapseData(params).pipe(map(response => response.body))).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#generalRoutingOpWarningModal');
            } else {
                return data.timeLapseEventData;
            }
        });
    }

    prepareTimeLapseGridConfig(timeLapseEvent) {
        const events = this.originalTimeLapseEvents() || [];
        events.push(lodash.cloneDeep(timeLapseEvent));
        this.originalTimeLapseEvents.set(events);
        timeLapseEvent.timeLapseEventListGridConainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        timeLapseEvent.timeLapseEventListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GENERIC_NAME;
        timeLapseEvent.timeLapseEventListGridConfig = this.getTimeLapseEventListGridConfig(timeLapseEvent);
    }

    getTimeLapseEventListGridConfig(selectedRow) {
        let gridConfig = GridComponent.getGridDefaultConfig(selectedRow.timeLapseEventListGridConainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.getTimeLapseEventListColumns(this.lang());
        gridConfig['scrolling'] = {
            "mode": 'virtual',
            "useNative": true,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        gridConfig.editing = {
            "mode":          'cell',
            'allowUpdating': true,
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.allowColumnReordering = false;

        let self = this;
        let superCustomizeColumns = gridConfig.customizeColumns;

        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns( columns );
            $.each(columns, function (index, col) {
                if (col.dataField === 'operationCodeCollectionPk') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.operationCodeCollections()
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'operationCodeCollectionPk',
                        "displayExpr": 'operationCode'
                    };
                } else if (col.dataField === 'operationCodeEvaluated') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.operationCodeCollections()
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'operationCodeCollectionPk',
                        "displayExpr": 'operationCode'
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e: any) => {
            //, TODO: Fix hlog usage - $log.info('onEditorPreparing', e);

            if (e.parentType === "dataRow" && e.dataField === "operationCodeCollectionPk") {
                if (e.row.data.elementType == 'timeLapseEvent') {
                    e.editorOptions.readOnly = true;
                } else if (e.row.data.elementType === "datetime") {
                    var valueChangedSuper = e.editorOptions.onValueChanged;
                    e.editorOptions.onValueChanged = (args) => {
                        selectedRow.attributes.forEach(element => {
                            if (element.elementType === 'timeLapseEvent') {
                                element.operationCodeEvaluated = args.value;
                            }
                        });
                        valueChangedSuper(args);
                    };
                }
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.row && e.column.dataField == 'label' && e.data.elementType == 'timeLapseEvent') {
                e.cellElement.classList.add('readonly');
                let fieldHtml = "<div>" + (e.displayValue || "") + "</div>";
                e.cellElement.innerHTML = fieldHtml;
            }
        };

        gridConfig.onRowUpdating = e => {
            selectedRow.isDataModified = true;
            this.isDataModified.set(true);
        };

        gridConfig.onEditingStart = e => {
            if (!self.canEditOrDeleteSpecificInstruction()) {
                e.cancel = true;
            }
        };

        gridConfig['height'] = 180;
        return gridConfig;
    }

    setAssetRecordSpecData(elementToView) {
        if (elementToView.elementType === 'recordAsset') {
            let spec = '';
            let elementAttributes = JSON.parse(elementToView.attributes);
            if (elementAttributes.assetInputType === "assetNumber") {
                elementToView.assetNumber = elementAttributes.assetNumber || elementToView.elementSpecInputValue || '';
                spec = '-an-' + elementToView.assetNumber;
            } else if (elementAttributes.assetInputType === 'assetFamily') {
                elementToView.assetFamily = elementAttributes.assetFamily || elementToView.elementSpecInputValue || '';
                spec = '-af-' + elementToView.assetFamily;
            }
            if (!isNaN(elementToView.id)) {
                elementToView.id = elementToView.id + spec;
            }
        }
    }

    assetPromptClickOk() {
        if (this.domain.recordAssetGroupsGridData.some(item => this.isNullOrEmpty(item.assetValue))) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ADD_MISSING_ASSET_INFO"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        hideModal('#workInstructionAssetTypeDataSegmentModal');
        let newElementToAdd = lodash.cloneDeep(this.assetSegmentRecordToAdd());
        newElementToAdd.attributes = JSON.stringify(this.segmentRecord());
        this.prepareElementToDisplay(newElementToAdd);
        setTimeout(()=> {
            this.createHtml(newElementToAdd);
        }, 100);
    }

    addDataSegment() {
        let findFormParams = {
            "appliesTo": "OPERATION"
        };
        this.dataSegmentFindFormComponent().showFindForm(findFormParams, false, true, true, false);
    }

    dataSegmentFindFormGridClickOK(row) {
        if (this.isDuplicateDataSegment(row[0])) {
            this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_WORK_INSTRUCTION"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let self = this;
        let newElementToAdd = lodash.cloneDeep( row[0] );
        if (newElementToAdd.elementType === 'recordAsset') {
            this.processRecordAssetGroupInfo(newElementToAdd);
            if (this.segmentRecord()?.assetInputType != "undefined") {
                let showAssetTypeDataSegmentModal = this.domain.recordAssetGroupsGridData.some(item => this.isNullOrEmpty(item.assetValue));
                if (showAssetTypeDataSegmentModal) {
                    this.setAssetSegmentPromptInputLabel();
                    showModal('#workInstructionAssetTypeDataSegmentModal');
                    return;
                }
            }
        }
        if (newElementToAdd.elementType === 'timeLapseEvent') {
            this.prepareTimeLapseEvent(newElementToAdd, true);
        } else {
            this.prepareElementToDisplay(newElementToAdd);
            self.createHtml(newElementToAdd);
        }
    }

    prepareElementToDisplay( elementToView ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = true;
        elementToView.isVisible = true; //Hide piece level elements from screen. we need to display it in grid instead
        elementToView.canDelete = false;
        elementToView.isDataModified = false;
        elementToView.embeddedHtml = true;
        elementToView.isReadOnly = true;
        elementToView.updateElement = true;
        elementToView.dataSource = {} //dummy dataSource to avoid console error
        elementToView.isViewOnlyUser = !this.checkEditOrDeleteSpecificInstruction(this);
        elementToView.isRequiredCheckboxDisabled = elementToView.isViewOnlyUser;
        // if (elementToView.elementType === 'timeControlled') {
        //     elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        // } else if (elementToView.elementType === 'timeLapseEvent') {
        //     elementToView.width = "col-xs-12 col-sm-12 col-md-12";
        // }
        //Convert String to JSON object
        if (elementToView.attributes && elementToView.elementType !== 'timeLapseEvent') {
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
        if (elementToView.elementType === 'recordAsset') {
            this.prepareSubElementsForRecordAsset(elementToView);
        }
    }

    createHtml(elementToView) {
        let allowAdd = true;
        var fillElements = document.getElementsByClassName("customElement");
        const captureView = this.customDataCaptureView() || [];
        for (var n = 0; n < fillElements.length; n++) {
            if (this.getElementIdFromID(fillElements[n].id) != 0 && fillElements[n].id == elementToView.id) {
                let correspondingElemInCustomArray = captureView.find(elem => elem.elementId == elementToView.id);
                if (correspondingElemInCustomArray) {
                    allowAdd = false;
                } else {
                    removeDataSegmentElementFromEditor(elementToView.id, this.renderer, this.tinyMceEditor().editor);
                }
            }
        }
        if (allowAdd) {
            let existsInCapture = false;
            captureView.forEach(element => {
                if (element.id == elementToView.id) {
                    existsInCapture = true;
                }
            });
            if (!existsInCapture) {
                captureView.push(elementToView);
                this.customDataCaptureView.set(captureView);
            }

            let customElements = null;
            if (elementToView.elementType === 'recordAsset' && isNaN(elementToView.id as number)) {
                customElements = captureView.filter(element => element.id == elementToView.id);
            } else {
                customElements = captureView.filter(element => element.elementId == elementToView.elementId);
            }
            addSingleCustomElementToEditor(customElements, elementToView.id, true, this.angularDataService, this.renderer, this, "workInstructions", this.tinyMceEditor().editor);

            this.acquireSpecInstLockIfNeeded();

            this.domain.recordEdited.set(true);
            this.domain.workInstructions.update(wi => {
                wi.textEdited = true;
                return wi;
            });
        } else {
            this.warningMessage = this.lang().DUPLICATE_CUSTOM_ELEMENT_ADDED;
            showModal( '#generalWorkInstructionDataWarningModal' );
        }
    }

    saveUpdateElementsRelation() {
        let operationTimeLapseDataList = [];
        let elementSpecs = this.updateRecordsToElementsRelation();
        const wi = this.domain.workInstructions();
        let params = {
            "enableDataCapture": true,
            "moduleFk":          wi.specificInstructionsHeader.snSpecInstructionsPk,
            "moduleRev":         wi.specificInstructionsHeader.specInstRev,
            "moduleName":        "SNS",
            "loginId":           this.userData.loginId,
            "elementSpecData":   elementSpecs,
            "screenName":        "specificInstructions",
            "businessUnit":      this.userData.businessUnit
        };
        this.angularDataService.updateRecordsToElementsRelation( params ).pipe(map(response => response.body)).subscribe( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                showModal( '#generalWorkInstructionDataWarningModal' );
            } else {
                for ( let i = 0; i < this.customDataCaptureView.length; i++ ) {
                    if ( this.customDataCaptureView[i].elementType === 'timeLapseEvent' ) {
                        let operationTimeLapseData = [];
                        operationTimeLapseData = this.getOperationTimeLapseDataList(this.customDataCaptureView[i]);
                        if ( operationTimeLapseData && operationTimeLapseData.length > 0 ) {
                            operationTimeLapseDataList = operationTimeLapseDataList.concat(operationTimeLapseData);
                        }
                    }
                }
                if ( operationTimeLapseDataList && operationTimeLapseDataList.length > 0 ) {
                    this.saveTimeLapseEventChanges(operationTimeLapseDataList).then( timLapseData => {
                        this.domain.saveDataDisable = true;
                        if (data.operationUpdated) {
                            this.updateOperationRevisionForTemplates(this.domain.workInstructions().selectedOperationStep);
                            // let formParams = {
                            //     "operationRecord": this.operationRecord
                            // };
                            // openOperationUpdateForm(this, formParams);
                        }
                        //this.loadElements();
                    });
                } else {
                    if (data.operationUpdated) {
                        this.updateOperationRevisionForTemplates(this.domain.workInstructions().selectedOperationStep);
                    }
                }
            }
        } );
    }

    updateRecordsToElementsRelation() {
        var elements = this.tinyMceEditor().editor.getBody().getElementsByClassName("customElement");
        let elementIds: any = [];
        let elementList: any = [];
        for (var i = 0; i < elements.length; i++) {
            let elementId = Number(this.getElementIdFromID(elements[i].id));
            if (elementIds.indexOf(elementId) === -1 && elementId != 0) {
                elementIds.push(elementId);
                var elts = (this.customDataCaptureView() || []).filter(x => x.elementId  == elementId);
                elts.forEach(element => {
                    let elementSpecData: any = {};
                    elementSpecData.elementId = elementId;
                    let containerElement;
                    if (element.elementType == "customDataCalculation") {
                        containerElement = this.tinyMceEditor().editor.dom.get("cdc-"+elementId.toString());
                    } else {
                        containerElement = this.tinyMceEditor().editor.dom.get(elementId.toString());
                    }
                    if (containerElement) {
                        const firstCheckbox = containerElement.querySelector('input[type="checkbox"]')  as HTMLInputElement;
                        if (firstCheckbox) {
                            elementSpecData.isRequired = firstCheckbox.checked ? "T" : "F";
                        } else {
                            elementSpecData.isRequired = element.isRequired ? "T" : "F";
                        }
                    } else {
                        elementSpecData.isRequired = element.isRequired ? "T" : "F";
                    }
                    if (element.elementType == "recordAsset" && this.segmentRecord()?.assetInputType != "undefined" && element.assetInputType != "undefined")  {
                        elementSpecData.recordAssetGroupsGrid = element.recordAssetGroupsGrid;
                        elementSpecData.recordAssetGroupsGrid.forEach(item => {
                            item.screenName = "specificInstructions";
                            item.GUiElementsId = element.elementId;
                        });
                    }
                    elementList.push(elementSpecData);
                });
            }
        }
        return elementList;
    }

    getElementIdFromID(id) {
        return id && isNaN(id) ? id.split('-', 1)[0] : id;
    }

    savespecificAttachments(group) {
        const settings = this.specificAttachSettings();
        if (settings?.attachmentGrpList && settings.attachmentGrpList.length > 0) {
            this.specificAttachSettings.update(s => ({ ...s, attachmentGrp: 0 }));
            if (settings.attachmentGrpList.findIndex(grp => grp == group) == -1) {
                this.specificAttachSettings.update(s => ({ ...s, attachmentGrpList: [...(s.attachmentGrpList || []), group] }));
            }
        }

        this.acquireSpecInstLockIfNeeded();

        this.domain.workInstructions.update(wi => {
            wi.specificInstructionsHeader.attachmentGrp = group;
            wi.recordEdited = true;
            return wi;
        });
    }

    saveVisibleAttachments(group) {
        const settings = this.visibleAttachSettings();
        if (settings.attachmentGrpList && settings.attachmentGrpList.length > 0) {
            settings.attachmentGrp = 0;
            if (settings.attachmentGrpList.findIndex(grp => grp == group) == -1) {
                settings.attachmentGrpList.push(group);
            }
            this.visibleAttachSettings.set(settings);
        }

        this.acquireSpecInstLockIfNeeded();

        this.domain.workInstructions.update(wi => {
            wi.specificInstructionsHeader.attachmentGrpViewable = group;
            wi.recordEdited = true;
            return wi;
        });
    }

    private acquireSpecInstLockIfNeeded(): void {
        const specInstSn = this.domain.workInstructions().specificInstructions?.specInstSn;
        if (specInstSn && specInstSn > 0 &&
            this.domain.wiSpecInstLockState.lockedSn !== specInstSn &&
            !this.domain.wiSpecInstLockState.lockedByOther) {

            const requestBody = {
                businessUnit: this.userData.businessUnit,
                loginId: this.userData.loginId,
                lockSN: specInstSn,
                moduleCode: this.domain.wiSpecInstLockModuleCode
            };

            this.angularDataService.lockRecord(requestBody).subscribe(
                (response: any) => {
                    if (response && response.body) {
                        this.domain.wiSpecInstLockState.lockedSn = specInstSn;
                    }
                }
            );
        }
    }

    openAuditTrailModal () {
        const wi = this.domain.workInstructions();
        if (wi.specificInstructions.specInstSn && wi.specificInstructions.specInstSn > 0 ) {
            let self = this;
            this.specificInstructionAuditTrailListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_CONTAINER;
            this.specificInstructionAuditTrailListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_GENERIC_NAME;
            this.specificInstructionAuditTrailListGridData.set([]);
            this.specificInstructionAuditTrailListGridCanEdit.set(false);
            this.specificInstructionAuditTrailSelectedRecord.set({});
            this.currentSpecificInstructionAuditTrailGridResults.set([]);
            this.qyeryButton.set(false);
            this.auditTrailFirstLoad.set(true);
            this.isAuditTrailGridContentReady.set(false);
            this.isAuditTrailScreen.set(true);
            this.mapSource.set(new DataSource( {
                "store":    this.specificInstructionAuditTrailListGridData(),
                "paginate": false
            }));

            showModal( "#specificInstructionAuditTrailWarningModal" );
            let params = {
                "businessUnit":       wi.specificInstructions.businessUnit,
                "specInstSn":         wi.specificInstructions.specInstSn,
                "includeAllRevision": true
            };
            this.angularDataService.getSpecificInstructionQueryResult( params ).pipe(map(response => response.body)).subscribe( data =>{
                if ( data.message ) {
                    self.warningMessage = data.message;
                    showModal( "#specificInstructionAuditTrailWarningModal" );
                } else {
                    self.specificInstructionAuditTrailListGridConfig.set(self.listAuditTrailGetGridConfig( self ));
                    if ( data.specificInstructionList ) {
                        self.specificInstructionAuditTrailListGridData.set(data.specificInstructionList);
                    } else {
                        self.specificInstructionAuditTrailListGridData.set([]);
                    }
                }
            } );
        }
    }

    listAuditTrailGetGridConfig ( self ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.specificInstructionAuditTrailListGridContainer); //Load default config from Grid Component
        gridConfig.columns = self.getAuditTrailListGridColumns( self.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = this.specificInstructionAuditListHelper()?.initGridStateStoring();
        gridConfig.toolbar = this.specificInstructionAuditListHelper()?.getToolBarConfig(gridConfig.columns);

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            let dataGrid = this.specificInstructionAuditListComponent().getGridInstance();

            if (self.specificInstructionAuditTrailListGridData().length > 0  && !this.isAuditTrailGridContentReady()) {
                this.isAuditTrailGridContentReady.set(true);
                let filter =  dataGrid.getCombinedFilter();
                let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.specificInstructionAuditTrailSelectedRecord();
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null ||  lodash.isEqual(lastSelectedRow, {}) )) {
                    e.component.selectRowsByIndexes([0]);
                    self.specificInstructionAuditTrailRowData = e.component.getSelectedRowsData()[0];
                    if (self.specificInstructionAuditTrailRowData) {
                        this.specificInstructionAuditTrailSelectedRecord.set(self.specificInstructionAuditTrailRowData);
                    }
                } else if ( lastSelectedRow ) {
                    this.changeAuditTrailSelectedRow();
                }
                self.loadSpecificInstrucionForAuditTrail();

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);
                self.currentSpecificInstructionAuditTrailGridResults = self.mapSource.store()._array;
                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            self.currentSpecificInstructionAuditTrailGridResults = items;
                            if (!self.auditTrailFirstLoad) {
                                self.currentRecordIndex = 0;
                                self.specificInstructionAuditTrailSelectedRecord = self.currentSpecificInstructionAuditTrailGridResults[self.currentRecordIndex];
                                self.changeAuditTrailSelectedRow();
                            } else {
                                self.auditTrailFirstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig['onRowClick'] = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.isAuditTrailGridContentReady.set(false);
                this.specificInstructionAuditTrailSelectedRecord.set(e.data);
                this.currentRecordIndex.set(this.currentSpecificInstructionAuditTrailGridResults().indexOf(e.data));
                this.auditTrailVisibleAttachmentSettings.update(settings => ({ ...settings, attachmentGrp: this.specificInstructionAuditTrailSelectedRecord().attachmentGrpViewable }));
                this.specificInstructionAuditTrailAttachmentSettings.update(settings => ({ ...settings, attachmentGrp: this.specificInstructionAuditTrailSelectedRecord().attachmentGrp }));
                this.loadSpecificInstrucionForAuditTrail();
            }
        };

        return gridConfig;
    }

    async loadCustomElementForAuditTrial() {
        const selectedRecord = this.specificInstructionAuditTrailSelectedRecord();
        if (selectedRecord) {
            let params = {
                "moduleFk":   selectedRecord.snSpecInstructionsPk,
                "moduleRev":  selectedRecord.specInstRev,
                "moduleName": "SNS",
                "screenName": "specificInstructions"
            };
            if (params.moduleFk > 0 && params.moduleRev > 0) {
                const result = await firstValueFrom(this.angularDataService.getAllCustomElements(params));
                const data = result.body;
                if (data.message) {
                    this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    showModal('#generalWorkInstructionDataWarningModal');
                } else if (data.elements && data.elements.length > 0) {
                    data.elements.forEach(element => {
                        if (!isNaN(element.elementId)) {
                            element.elementId = -1 * element.elementId;
                        } else {
                            element.elementId =  Number("-" + element.elementId);
                        }
                        element.embeddedHtml = true;
                        element.isVisible = true;
                        element.isReadOnly = true;
                        element.updateElement = true;
                        element.isRequired = element.isRequired == 'T' ? true : false;
                        element.id = element.elementId;
                        element.isViewOnlyUser = true;
                        element.isRequiredCheckboxDisabled = element.isViewOnlyUser;
                        if (element.elementType === 'attachmentbarWithTextarea') {
                            if (element.attachmentSettings && element.attachmentSettings.isViewOnly) {
                                element.attachmentSettings.isViewOnly == true;
                            } else {
                                element.attachmentSettings = {
                                    "isViewOnly": true
                                };
                            }
                        }
                        //Convert String to JSON object
                        if (element.attributes && element.elementType != 'timeLapseEvent') {
                            let lData = JSON.parse(element.attributes);
                            lData.tempNumMaxValue = lodash.cloneDeep(lData.numMaxValue);
                            lData.tempNumMinValue = lodash.cloneDeep(lData.numMinValue);
                            lData.numMaxValue = null;
                            lData.numMinValue = null;
                            for (let key in lData) {
                                element[key] = lData[key];
                            }
                        }
                    });
                    for (var i = 0; i < data.elements.length; i++) {
                        if (data.elements[i].elementType === 'timeLapseEvent') {
                            await this.prepareTimeLapseEvent(data.elements[i], false);
                        }
                        if (data.elements[i].elementType == "recordAsset") {
                            this.processRecordAssetGroupInfo(data.elements[i]);
                            this.prepareSubElementsForRecordAsset(data.elements[i]);
                        }
                        if (data.elements[i].elementType === 'customDataCalculation') {
                            const gridData = this.customDataCalcGridData();
                            if (data.elements[i].customGrid) {
                                gridData[data.elements[i].elementId] = data.elements[i].customGrid;
                            } else {
                                gridData[data.elements[i].elementId] = [];
                            }
                            this.customDataCalcGridData.set(gridData);
                        }
                    }
                    data.elements.forEach(item => this.setAssetRecordTypeElementLabel(item));
                    this.auditTrailCustomDataCaptureView.set(data.elements);
                    uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.auditTrailCustomDataCaptureView());
                    this.buildCustomDataElements(true);
                }
            }
        }
    }

    loadSpecificInstrucionForAuditTrail () {
        const selectedRecord = this.specificInstructionAuditTrailSelectedRecord();
        if (selectedRecord) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         selectedRecord.specInstMtsn,
                "businessUnit": selectedRecord.businessUnit ?
                    selectedRecord.businessUnit :
                    this.userData.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                this.angularDataService.getMemoText( specificInstrucionRequestDto ).pipe(map(response => response.body))
                    .subscribe( data => {
                        let numberPattern = /id="\d+"/g;
                        let ids = data.text.match(numberPattern) || [];
                        for (let i = 0; i < ids.length ;i++) {
                            let negativeId = ids[i].replace('="', '="-');
                            data.text = data.text.replace(ids[i], negativeId);
                        }
                        self.specificInstructionAuditTrailSelectedRecord.update(rec => ({
                            ...rec,
                            specificInstruction: this.sanitizer.bypassSecurityTrustHtml(data.text)
                        }));
                        self.loadCustomElementForAuditTrial();
                    } );
            } else {
                self.specificInstructionAuditTrailSelectedRecord.update(rec => ({
                    ...rec,
                    specificInstruction: ''
                }));
            }
        }
    }

    changeAuditTrailSelectedRow() {
        let dataGrid = this.specificInstructionAuditListComponent().getGridInstance();
        dataGrid.selectRows([this.specificInstructionAuditTrailSelectedRecord()], false);
    }

    getAuditTrailListGridColumns(lang) {
        let self = this;
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
    ];
        return columns;
    }

    initializeCustomVariable() {
        this.retrievalMethods.set([
            {
                "method": "Entry"
            },
            {
                "method": "Formula"
            },
            {
                "method": "Polling"
            },
            {
                "method": "Static"
            }
        ]);
        this.customDataCalcGridData.set({});
        this.customDataCalcGridContainer = "opCodeCustomDataCalcGridContainer";
        this.customDataCalcGridGenericName = "opCodeCustomDataCalcGridGenericName";
        this.customDataCalcGridConfig.set(this.getCustomDataCalcGridConfig(this));
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer);
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.lang());
        gridConfig['scrolling'] = {
            "mode": 'virtual',
            "useNative": true,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'false'
        };

        gridConfig['filterRow'] = {
            "visible": false
        };

        gridConfig['groupPanel'] = {
            "visible": false
        };

        gridConfig.sorting = {
            "mode": "none"
        };

        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };

        gridConfig.allowColumnReordering = false;

        // gridConfig['selection'] = { "mode": 'single' };

        // gridConfig['editing'] =  { "mode": 'cell' };

        gridConfig.onContentReady = ( e ) => {
            this.customDataCalcGridInstance.set(e.component);
        };

        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                //e.component.selectRowsByIndexes([ e.row.rowIndex ]);
                if (e.row.data.finalChekbox == "F") {
                    if (e.dataField == "retrievalMethod") {
                        e.editorOptions.readOnly = false;
                    } else if (e.dataField == "deviceId") {
                        if (e.row.data.retrievalMethod == "Entry" || e.row.data.retrievalMethod == "Formula") {
                            e.editorOptions.readOnly = true;
                        } else {
                            e.editorOptions.readOnly = false;
                        }
                    } else if (e.dataField == "formula") {
                        if (e.row.data.retrievalMethod != "Formula") {
                            e.editorOptions.readOnly = true;
                        }
                    }
                } else {
                    e.row.data.retrievalMethod = "Formula";
                    if (e.dataField == "retrievalMethod" || e.dataField == "deviceId") {
                        e.editorOptions.readOnly = true;
                    } else if (e.dataField == "formula") {
                        e.editorOptions.readOnly = false;
                    }
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {

        };

        gridConfig['onRowUpdated'] = (e) => {

        };

        gridConfig.stateStoring = this.opCodeCustomDataCalcGridHelper()?.initGridStateStoring();
        gridConfig.toolbar = this.opCodeCustomDataCalcGridHelper()?.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    getCustomDataCalcGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing": true,
                "caption":      lang.DISPLAY_ORDER
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang.FINAL,
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'valueDesc',
                "caption":   lang.VALUE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang.RETRIEVAL_METHOD,
                "lookup":    {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang.DEVICE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMin',
                "caption":   lang.TOLERANCE_MIN
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMax',
                "caption":   lang.TOLERANCE_MAX
            },
            {
                "alignment": 'center',
                "dataField": 'formula',
                "caption":   lang.FORMULA
            }
        ];
        return columns;
    }

    getRecordAssetGroupsGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'groupName',
                "allowEditing": false,
                "caption":      lang["GROUP_NAME"]
            },
            {
                "alignment":    'center',
                "dataField":    'groupNo',
                "allowEditing": false,
                "caption":      lang["GROUP"]
            },
            {

                "alignment":    'center',
                "dataField":    'assetValue',
                "allowEditing": !this.domain.screenIsViewOnly,
                "caption":      lang["ASSET_NUMBER_TO_CAPTURE"],
                "cellTemplate": function(){
                        if (!this.screenIsViewOnly) {
                            if (this.segmentRecord && this.segmentRecord()?.assetInputType === 'assetNumber') {
                                return 'assetNumberViewTemplate';
                            } else if (this.segmentRecord && this.segmentRecord()?.assetInputType === 'assetFamily') {
                                return 'assetFamilyViewTemplate';
                            }
                        }
                    },
                    "editCellTemplate": function() {
                        if (!this.screenIsViewOnly) {
                            if (this.segmentRecord && this.segmentRecord()?.assetInputType === 'assetNumber') {
                              return 'assetNumberEditTemplate';
                            } else if (this.segmentRecord && this.segmentRecord()?.assetInputType === 'assetFamily') {
                                return 'assetFamilyEditTemplate';
                            }
                        }
                    },
            },
            {
                "alignment":          'center',
                "dataField":          'isRequired',
                "dataType":           "boolean",
                "allowEditing":       false,
                "caption":            lang["REQUIRED"],
                "calculateCellValue": function (data) {
                    let cellvalue = data.isRequired == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            }
        ];
        return columns;
    }

    getRecordAssetGroupsGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.recordAssetGroupsGridContainer);
        gridConfig.columns = this.getRecordAssetGroupsGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': '!vm.checkEditOrDeleteSpecificInstruction(vm)'
        };
        gridConfig['editing'] =  { "mode": 'cell' };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
        };

        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
        //     superCustomizeColumns(columns);
        //     if (refreshColumnOnly) {
        //         return;
        //     }
        //     $.each(columns, function (index, col) {
        //         if (col.dataField === 'assetValue') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.assetValue) {
        //                     container.append(`${options.data.assetValue} `);
        //                 } else {
        //                     container.append(` `);
        //                 }
        //                 if (!self.checkEditOrDeleteSpecificInstruction(self)) {
        //                     if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetNumber') {
        //                         container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openAssetNumberFindForm()"></i>`)(self.$scope));
        //                     } else if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetFamily') {
        //                         container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openAssetFamilyFindForm()"></i>`)(self.$scope));
        //                     }
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":          options.data.assetValue,
        //                         "onValueChanged": (e) => {
        //                             options.setValue(e.value ? e.value : '');
        //                         }
        //                     });
        //                 if (!self.checkEditOrDeleteSpecificInstruction(self)) {
        //                     if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetNumber') {
        //                         let template = "";
        //                         template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
        //                         style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px;, height: 25.74px; padding-right: 6px" ng-click="vm.openAssetNumberFindForm()">`;
        //                         template += `</i>`;
        //                         cellElement.append(self.$compile(template)(self.$scope));
        //                     } else if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetFamily') {
        //                         let template = "";
        //                         template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
        //                         style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px;, height: 25.74px; padding-right: 6px" ng-click="vm.openAssetFamilyFindForm()">`;
        //                         template += `</i>`;
        //                         cellElement.append(self.$compile(template)(self.$scope));
        //                     }
        //                 }
        //             };
        //         }
        //     });
        // };

        gridConfig.onCellClick = (e) => {
            if (e.rowIndex != null) {
                this.selectedRecordAssetRowIndex.set(e.rowIndex);
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.rowIndex != null) {
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig.onRowUpdating = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdating', e);
            if (e.newData.assetValue) {
                this.validateAssetValue(e.newData.assetValue);
            }
        };

        gridConfig['height'] = 250;

        return gridConfig;
    }

    validateAssetValue(assetValue) {
        let params: any = {
            "businessUnit": this.userData.businessUnit,
            "elementType":  "recordAsset"
        };
        if (this.segmentRecord()?.assetInputType === 'assetNumber') {
            params.assetNumber = assetValue;
        } else if (this.segmentRecord()?.assetInputType === 'assetFamily') {
            params.assetFamily = assetValue;
        }
        this.angularDataService.validateAssetNumberOrFamily(params).pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.domain.recordAssetGroupsGridData[this.selectedRecordAssetRowIndex()].assetValue = "";
            }
        });
    }

    processRecordAssetGroupInfo(newElementToAdd) {
        this.assetSegmentRecordToAdd = newElementToAdd;
        this.segmentRecord = JSON.parse(newElementToAdd.attributes);
        this.recordAssetGroupsGridConfig.set(this.getRecordAssetGroupsGridConfig(this));
        const segRec = this.segmentRecord();
        this.domain.recordAssetGroupsGridData = segRec?.recordAssetGroupsGrid ? segRec.recordAssetGroupsGrid : [];
    }

    prepareSubElementsForRecordAsset(elementToView) {
        let subElements: any = [];
        if (this.segmentRecord()?.assetInputType == 'undefined') {
            let elem: any = lodash.cloneDeep(elementToView);
            elem.required = this.segmentRecord()?.required == 'T';
            subElements.push(elem);
        } else if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
            let groupNames: any = [];
            let groupsToShow: any = [];
            this.domain.recordAssetGroupsGridData.forEach(record => {
                if (!groupNames.includes(record.groupName)) {
                    groupNames.push(record.groupName);
                    groupsToShow.push(record);
                }
            });
            for (let i = 0; i < groupsToShow.length; i++) {
                let elem = lodash.cloneDeep(elementToView);
                elem.required = groupsToShow[i].isRequired == 'T';
                elem.drawRedBorder = elem.required;
                let label;
                if (this.segmentRecord()?.assetInputType == 'assetNumber') {
                    label = this.lang().RECORD_ASSET_NUMBER_WHEN_USED;
                } else if (this.segmentRecord()?.assetInputType == 'assetFamily') {
                    label = this.lang().RECORD_ASSET_FAMILY_WHEN_USED;
                }
                elem.label = label.replace('%1%', groupsToShow[i].groupName ? groupsToShow[i].groupName : '');
                elem.id = elementToView.id + '-' + i;
                subElements.push(elem);
            }
        }
        elementToView.subElements = subElements;
    }

    isDuplicateDataSegment(selectedElement) {
        const captureView = this.customDataCaptureView() || [];
        let duplicateElement = captureView.find(elem => elem.elementId == selectedElement.elementId);
        if (duplicateElement) {
            //If the added segment being cleared by backspace instead of clicking the x button at the top
            //then the segment will be removed from spec inst text but will still be in the data capture array
            //therefore checking only in the array will not be enough, need to double check in spec inst text also
            if (!this.checkForDuplicateCustomElement(duplicateElement.elementId.toString())) {
                const idx = captureView.indexOf(duplicateElement);
                if (idx > -1) {
                    captureView.splice(idx, 1);
                    this.customDataCaptureView.set(captureView);
                }
                duplicateElement = null;
            }
        }
        return duplicateElement;
    }

    updateAssetValueInGrid(value) {
        let datagrid = this.recordAssetGroupsGridComponent().getGridInstance();
        let currentSelectedRecordInGrid = datagrid.getSelectedRowsData()[0];
        let actualIndex = this.domain.recordAssetGroupsGridData.findIndex(item => item.rowId == currentSelectedRecordInGrid.rowId);
        if (actualIndex != -1) {
            this.domain.recordAssetGroupsGridData[actualIndex].assetValue = value;
            datagrid.selectRowsByIndexes([this.selectedRecordAssetRowIndex()]);
        }
    }

    setCustomDataCaptureView() {
        if (this.domain.customDataCaptureView) {
            let tempData = lodash.cloneDeep(this.domain.customDataCaptureView);
            tempData.forEach(element => {
                element.embeddedHtml = true;
                element.isVisible = true;
                element.isReadOnly = true;
                element.updateElement = true;
                element.isRequired = element.isRequired == 'T' ? true : false;
                element.id = element.elementId;
                element.isViewOnlyUser = !this.checkEditOrDeleteSpecificInstruction(this);
                element.isRequiredCheckboxDisabled = element.isViewOnlyUser;
                //Convert String to JSON object
                if (element.attributes && element.elementType != 'timeLapseEvent') {
                    let lData = JSON.parse(element.attributes);
                    lData.tempNumMaxValue = lodash.cloneDeep(lData.numMaxValue);
                    lData.tempNumMinValue = lodash.cloneDeep(lData.numMinValue);
                    lData.numMaxValue = null;
                    lData.numMinValue = null;
                    for (let key in lData) {
                        element[key] = lData[key];
                    }
                }
            });
            for (var i = 0; i < tempData.length; i++) {
                if (tempData[i].elementType === 'timeLapseEvent') {
                    this.prepareTimeLapseEvent(tempData[i], false);
                }
                if (tempData[i].elementType == "recordAsset") {
                    this.processRecordAssetGroupInfo(tempData[i]);
                    this.prepareSubElementsForRecordAsset(tempData[i]);
                }
                if (tempData[i].elementType === 'customDataCalculation') {
                    const gridData = this.customDataCalcGridData();
                    if (tempData[i].customGrid) {
                        gridData[tempData[i].elementId] = tempData[i].customGrid;
                    } else {
                        gridData[tempData[i].elementId] = [];
                    }
                    this.customDataCalcGridData.set(gridData);
                }
            }
            tempData.forEach(item => this.setAssetRecordTypeElementLabel(item));
            this.customDataCaptureView.set(tempData);
        } else {
            this.customDataCaptureView.set([]);
        }
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureView());
        this.buildCustomDataElements(false);
        setTimeout(()=> {
        }, 10);
    }

    getTimeLapseEventListColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'label',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.SEGMENT_NAME,
            },
            {
                "alignment":          'center',
                "dataField":          'elementType',
                "allowEditing":       false,
                "cssClass":           'readonly',
                "caption":            lang.SEGMENT_TYPE,
                "calculateCellValue": function (data) {
                    let cellvalue = null;
                    if (data.elementType == 'datetime')
                        cellvalue = lang.DATE_AND_TIME;
                    else if (data.elementType == 'timeLapseEvent')
                        cellvalue = lang.TIME_LAPSE_EVENT;

                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'warnPriorToFailure',
                "caption":            lang.WARN_PRIOR_TO_FAILURE,
                "cssClass":           'readonly',
                "allowEditing":       false,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.warnPriorToFailure == 'T' || data.warnPriorToFailure == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'warnMinutes',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang.WARN_MINUTES,
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.warnMinutes ? data.warnMinutes : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'minDuration',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang.MINIMUM_DURATION,
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.minDuration ? data.minDuration : null;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'maxDuration',
                "dataType":           'number',
                "cssClass":           'readonly',
                "caption":            lang.MAXIMUM_DURATION,
                "allowEditing":       false,
                "calculateCellValue": function (data) {
                    let cellvalue = data.maxDuration ? data.maxDuration : null;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'operationCodeCollectionPk',
                "dataType":     'number',
                "allowEditing": this.checkEditOrDeleteSpecificInstruction(this),
                "caption":      lang.OPERATION_CODE_COLLECTION,
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "dataType":     'number',
                "allowEditing": this.checkEditOrDeleteSpecificInstruction(this),
                "caption":      lang.STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'subStepOrder',
                "dataType":     'number',
                "allowEditing": this.checkEditOrDeleteSpecificInstruction(this),
                "caption":      lang.SUB_STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'operationCodeEvaluated',
                "dataType":     'string',
                "cssClass":     'readonly',
                "caption":      lang.OPERATION_CODE_EVALUATED,
                "allowEditing": false
            }
        ];
        return columns;
    }

    deleteElement ( element ) {
        this.messageDialogBoxService.show(this.getVariMessage("CONFIRM_CUSTOM_ELEMENT_DELETE"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    const captureView = this.customDataCaptureView() || [];
                    let toBeDeletedElems = captureView.filter(elem => elem.elementId === element.elementId);
                    toBeDeletedElems.forEach(elem => {
                        const idx = captureView.indexOf(elem);
                        if (idx > -1) {
                            captureView.splice(idx, 1);
                        }
                        removeDataSegmentElementFromEditor(elem.id, this.renderer, this.tinyMceEditor().editor);
                    });
                    this.customDataCaptureView.set(captureView);

                    const timeLapseEvents = this.originalTimeLapseEvents() || [];
                    let tempTimeLapseEvents = timeLapseEvents.filter(x => x.elementId === element.elementId);
                    tempTimeLapseEvents.forEach(tempTimeLapseEvent => {
                        const idx = timeLapseEvents.indexOf(tempTimeLapseEvent);
                        if (idx > -1) {
                            timeLapseEvents.splice(idx, 1);
                        }
                    });
                    this.originalTimeLapseEvents.set(timeLapseEvents);
                    this.updateSpecificInstructionText();
                }
            });
    }

    setAttachmentGrps() {
        if (this.domain.workInstructions().specificInstructionsHeader.snSpecInstructionsPk == 0 &&
            this.domain.workInstructions().specificInstructionList && this.domain.workInstructions().specificInstructionList.length > 0) {
            this.domain.workInstructions().specificInstructionsHeader.attachmentGrpViewable = 0;
            this.domain.workInstructions().specificInstructionsHeader.attachmentGrp = 0;
            const visibleGrpList = this.domain.workInstructions().specificInstructionList.flatMap(inst =>
                inst.attachmentGrpViewable ? inst.attachmentGrpViewable : []);
            const specificGrpList = this.domain.workInstructions().specificInstructionList.flatMap(inst =>
                inst.attachmentGrp ? inst.attachmentGrp : []);
            this.visibleAttachSettings.update(settings => ({ ...settings, attachmentGrpList: visibleGrpList }));
            this.specificAttachSettings.update(settings => ({ ...settings, attachmentGrpList: specificGrpList }));
            this.domain.attachmentGrpList = lodash.cloneDeep(specificGrpList);
            this.domain.visibleAttachmentGrpList = lodash.cloneDeep(visibleGrpList);
        } else {
            this.domain.attachmentGrpList = null;
            this.domain.visibleAttachmentGrpList = null;
            this.visibleAttachSettings.update(settings => ({ ...settings, attachmentGrpList: null }));
            this.specificAttachSettings.update(settings => ({ ...settings, attachmentGrpList: null }));
        }

        this.visibleAttachSettings.update(settings => ({ ...settings, attachmentGrp: this.domain.workInstructions().specificInstructionsHeader ? this.domain.workInstructions().specificInstructionsHeader.attachmentGrpViewable : 0 }));
        this.specificAttachSettings.update(settings => ({ ...settings, attachmentGrp: this.domain.workInstructions().specificInstructionsHeader ? this.domain.workInstructions().specificInstructionsHeader.attachmentGrp : 0 }));
    }

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents = [this.visibleAttachmentBar(), this.specificAttachmentBar()];

        // Update visible attachment settings
        const visibleSettings = this.visibleAttachmentBar().settings();
        this.visibleAttachSettings.set({
            ...visibleSettings,
            prevAttachGrp: visibleSettings.attachmentGrp,
            attachmentGrp: this.domain.workInstructions().specificInstructionsHeader?.attachmentGrpViewable,
            planNumber: this.domain.workInstructions().specificInstructionsHeader?.planNumber,
            planRevision: this.domain.workInstructions().specificInstructionsHeader?.planRevision,
            operationCode: this.domain.workInstructions().specificInstructionsHeader?.operationCode
        });

        // Update specific attachment settings
        const specificSettings = this.specificAttachmentBar().settings();
        this.specificAttachSettings.set({
            ...specificSettings,
            prevAttachGrp: specificSettings.attachmentGrp,
            attachmentGrp: this.domain.workInstructions().specificInstructionsHeader?.attachmentGrp,
            planNumber: this.domain.workInstructions().specificInstructionsHeader?.planNumber,
            planRevision: this.domain.workInstructions().specificInstructionsHeader?.planRevision,
            operationCode: this.domain.workInstructions().specificInstructionsHeader?.operationCode,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.workInstructions().specificInstructionsHeader?.partNumber,
                null, "Instruction", this.domain.workInstructions().specificInstructions.specInstSn)
        });

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.visibleAttachSettings(), this.specificAttachSettings()],
            dmAttachmentBarComponents[0].attachmentService,
            dmAttachmentBarComponents[0].lang()
        );
    }

    checkForDuplicateCustomElement(elementId) {
        let editorElement = getTinyMCEEditorHtmlElement(this.tinyMceEditor().editor)
        const idMap = new Map();
        let allElements = editorElement.getElementsByClassName("customElement");
        if (allElements.length > 0) {
            for (let element of allElements) {
                if (element.id == elementId) {
                    return true;
                }
            }
        }
        return false;
    }

    checkIfTinyMceLoaded(): Promise<boolean> {
        return new Promise((resolve) => {
            const check = () => {
                if (this.tinyMceLoaded()) {
                    resolve(true);
                } else {
                    setTimeout(check, 100); // Adjust the interval as needed
                }
            };
            check();
        });
    }

    closeAuditModal (): void {
        this.isAuditTrailScreen.set(false);
        hideModal("#specificInstructionAuditTrailWarningModal");
    }

}
