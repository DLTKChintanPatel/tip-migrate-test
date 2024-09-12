// LINT_TAG 6CADF8758C346A95B870AB869C6A67E09325BAD1FD3B611668951D6B883DC3F6
'use strict';
import { Component, OnDestroy, ElementRef, OnInit, ViewChild, Renderer2 } from "@angular/core";
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { WorkInstructionSpecificInstructionsDataService } from "./workInstructionSpecificInstructionsData.service";
import { PartitionedHtmlStringsAndSpanIds, WorkInstructionDomain } from "../../workInstruction.domain";
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import lodash from 'lodash';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import angular from 'angular';
import { addElementsToEditor, addSingleCustomElementToEditor, cleanInstructionEditor, divideHtmlStringIntoSegmentsBySpan, getSummernoteEditorHtmlElement, hideModal, removeDataSegmentElementFromEditor, showModal, cleanTinyMCEEditor, getTinyMCEEditorHtmlElement } from '../../../../utils/htmlComponentUtils';
import { GOperation } from "src/sm_client/app/common/dataservice/domain/GOperation.model";
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { uiLayoutUtils } from '../../../../utils/uiLayoutUtils';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import DataSource from 'devextreme/data/data_source';
import { DataSegmentFindFormComponent } from '../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { AssetFamilyFindFormComponent } from '../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { AssetNumberFindFormComponent } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { TipOperationUpdateFormComponent } from '../../../common/tipOperationUpdateForm/tipOperationUpdateForm.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";
import { map } from "rxjs/operators";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipAttachmentBarComponent } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { EditorComponent } from '@tinymce/tinymce-angular';

@Component({
    selector: 'work-instruction-specific-instruction-data',
    templateUrl: './workinstructionspecificinstructionsdata.html'
})
export class WorkInstructionSpecificInstructionsDataComponent extends BaseComponentController {

    workInstructionSpecificInstructionsDataService: WorkInstructionSpecificInstructionsDataService;
    customElementData: any;
    domain: WorkInstructionDomain;
    recordAssetGroupsGridContainer: string;
    customDataCaptureView: any;
    visibleAttachSettings: any;
    specificAttachSettings: any;
    auditTrailVisibleAttachmentSettings: any;
    specificInstructionAuditTrailAttachmentSettings: any;
    summernoteDisabled: boolean;
    isFromMfgPlan: boolean;
    specificInstructionAuditTrailSelectedRecord: any;
    mdManufacturingPlanDomain: any;
    isDataModified: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    originalTimeLapseEvents: any;
    auditTrailCustomDataCaptureView: any;
    retrievalMethods: any;
    assetSegmentRecordToAdd: any;
    segmentRecord: any;
    customDataCalcGridData: any;
    enableCustomDataCaptureOriginal: boolean;
    enableCustomDataCapture: boolean;
    dateModified: Date | string;
    whoModified: string;
    customRecordRev: number | null;
    assetTypePromtLabel: string;
    assetTypePromtHeader: string;
    assetTypeLabel: string;
    summerNoteConfig: any;
    currentRecordIndex: number;
    timeLapseEventListData: any;
    selectedRecordAssetRowIndex: number;
    currentInstOperation: GOperation;
    recordAssetGroupsGridConfig: any;
    htmlElementTemp: any;
    buildElementsList: any;
    specificInstructionAuditTrailListGridContainer: string;
    specificInstructionAuditTrailListGenericName: string;
    specificInstructionAuditTrailListGridData: any;
    specificInstructionAuditTrailListGridCanEdit: boolean;
    qyeryButton: boolean;
    auditTrailFirstLoad: boolean;
    mapSource: any;
    customDataCalcGridContainer: string;
    operationCodeCollections: any;
    currentSpecificInstructionAuditTrailGridResults: any;
    customDataCalcGridInstance: any;
    customDataCalcGridConfig: any;
    specificInstructionAuditListHelper: GridHelper;
    opCodeCustomDataCalcGridHelper: GridHelper;
    customDataCalcGridGenericName: string;
    specificInstructionAuditTrailListGridConfig: any;
    partitionedHtmlStringsAndSpanIds: PartitionedHtmlStringsAndSpanIds;
    tinyMceDisabled: boolean;
    tinyMceLoaded: boolean;
    tinyMceConfig: any;

    @ViewChild('specificInstructionAuditListComponent') specificInstructionAuditListComponent: GridComponent;
    @ViewChild('customDataCalcGridComponent') customDataCalcGridComponent: GridComponent;
    @ViewChild(TipOperationUpdateFormComponent) operationUpdateFormComponent: TipOperationUpdateFormComponent;
    @ViewChild(DataSegmentFindFormComponent) dataSegmentFindFormComponent: DataSegmentFindFormComponent;
    @ViewChild(AssetFamilyFindFormComponent) assetFamilyFindFormComponent: AssetFamilyFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild('timeLapseEventListGridComponent') timeLapseEventListGridComponent: GridComponent;
    @ViewChild('recordAssetGroupsGridComponent') recordAssetGroupsGridComponent: GridComponent;
    @ViewChild('summernoteElementRef') summernoteElementRef:ElementRef;
    @ViewChild("specificAttachment") specificAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("visibleAttachment") visibleAttachmentBar: TipAttachmentBarComponent;
    @ViewChild('tinyMceEditor') tinyMceEditor: EditorComponent;

    constructor ( workInstructionSpecificInstructionsDataService: WorkInstructionSpecificInstructionsDataService, angularDataService : AngularDataService, workInstructionDomain : WorkInstructionDomain, uiRouter : UIRouter, tipSharedService: TipSharedService,
        private renderer : Renderer2, private elementRef: ElementRef) {
        super( 'WorkInstructionSpecificInstructionsData', angularDataService, uiRouter, workInstructionDomain, tipSharedService);
        this.domain = workInstructionDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        if ( !this.vari ) {
            this.initLanguage( );
        }
        //this.$scope = $scope;
        //this.$compile = $compile;
        this.customDataCaptureView = [];
        this.summerNoteConfig = this.getSummerNoteConfig();
        this.tinyMceConfig = this.configureTinyMce();
        this.tinyMceLoaded = false;

        this.customElementData = {};
        this.buildElementsList = {};
        this.originalTimeLapseEvents = [];
        this.customDataCaptureView = [];
        this.specificInstructionAuditTrailSelectedRecord = {};
        this.summernoteDisabled = true;
        this.htmlElementTemp = "";
        this.visibleAttachSettings = {
            "isViewOnly":          !this.canEditOrDeleteSpecificInstruction(),
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "",
            "attachmentGrp":       this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable : 0,
            "viewingDoc":          false,
            "attachmentGrpList":   null,
            "allowedFileTypes": [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "bmp" ]
        };

        this.specificAttachSettings = {
            "isViewOnly":              !this.canEditOrDeleteSpecificInstruction(),
            "moduleType":              "SN",
            "canInsertAttachment":     true,
            "maxAttachmentSize":       0,
            "allowProprietary":        false,
            "canShowProprietary":      false,
            "businessUnit":            this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "",
            "attachmentGrp":           this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrp : 0,
            "viewingDoc":              false,
            "requirePagesForPdfFiles": true,
            "attachmentGrpList":       null
        };

        this.auditTrailVisibleAttachmentSettings = {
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
        };

        this.specificInstructionAuditTrailAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.visibleAttachSettings);
        this.setupAttachBars(this.specificAttachSettings);
        this.setupAttachBars(this.auditTrailVisibleAttachmentSettings);
        this.setupAttachBars(this.specificInstructionAuditTrailAttachmentSettings);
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
        //         self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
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
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
  
    ngOnInit(): void {
          super.onInit();
    }

    ngAfterViewInit(): void{
        this.specificInstructionAuditListHelper = new GridHelper(this.angularDataService, this.specificInstructionAuditTrailListGridContainer, this.specificInstructionAuditTrailListGenericName, this.specificInstructionAuditListComponent.getGridInstance());
        this.opCodeCustomDataCalcGridHelper = new GridHelper(this.angularDataService, this.customDataCalcGridContainer, this.customDataCalcGridGenericName, this.customDataCalcGridComponent.getGridInstance());
        this.initializeCustomVariable();
        this.domain.allAttachmentBars = [this.specificAttachmentBar, this.visibleAttachmentBar];
    }

    canEditOrDeleteSpecificInstruction() {
        let record = this.domain.workInstructions.specificInstructionsHeader;
        let header = this.domain.workInstructions.header;
        let clonedRecord = this.domain.workInstructions.specificInstructions;
        return !this.domain.screenIsViewOnly && !this.objectIsEmpty(record) && (record.snSpecInstructionsPk == 0
        || (this.domain.workInstructions.queryType == 'routing'
        && clonedRecord.routeCode == header.routeCode && clonedRecord.routeNumber == header.routingNumber)
        || (this.domain.workInstructions.queryType == 'workOrder'
        && (record.workOrder == header.workOrder))
        && (this.domain.workInstructions.selectedOperationStep && ((this.domain.workInstructions.selectedOperationStep.operationStatus == 'W' || this.domain.workInstructions.selectedOperationStep.operationStatus == 'A') && this.domain.canEditCurrentOperationStep)
        && (this.domain.workInstructions.selectedWo && (this.domain.workInstructions.selectedWo.manufacturingPlanRequired == "F" || this.domain.workInstructions.selectedWo.planApprovalStatus != "APPROVED")))
        ) && (this.domain.workInstructions.queryType != 'routing' || !this.domain.workInstructions.selectedRouting ||
        this.domain.workInstructions.selectedRouting.planNumber === 0)
        && this.isEditableBasedOnHoldStep()
        && this.isEditableBasedOnOpStep();
    }

    isEditableBasedOnHoldStep () {
        return this.domain.workInstructions.queryType == 'routing' || (this.domain.workInstructions && !this.isOperationStepOnHold(this.domain.workInstructions.selectedOperationStep));
    }

    isOperationStepOnHold(operationStep) {
        let holdStepOrder = lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrder", null);
        let holdStepOrderSub = lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrderSub", null);
        return holdStepOrder != null &&
            holdStepOrderSub != null &&
            operationStep &&
            (operationStep.stepOrder < holdStepOrder ||
                (operationStep.stepOrder == holdStepOrder && operationStep.stepOrderSub < holdStepOrderSub)
            );
    }

    isEditableBasedOnOpStep() {
        return !this.domain.alwEditRouteInspStepOnly || this.domain.allowedOpMethods.includes(lodash.get(this.domain, "workInstructions.selectedOperationStep.launchExternalType", ""));
    }

    loadSpecificInstructionData() {
        setTimeout(() => {
            this.customDataCaptureView = [];
            this.domain.customDataCaptureView = [];
            this.setSpecificInstructionData();
        }, 50);
        this.visibleAttachSettings.isViewOnly = !this.canEditOrDeleteSpecificInstruction();
        this.specificAttachSettings.isViewOnly = !this.canEditOrDeleteSpecificInstruction();
    }

    getSummerNoteConfig() {
        let self = this;
        let config = {
            'toolbar':   [
                [ 'headline', [ 'style' ] ],
                [ 'style', [ 'bold', 'italic', 'underline', 'superscript', 'subscript', 'strikethrough', 'clear' ] ],
                [ 'textsize', [ 'fontsize' ] ],
                [ 'color', [ 'color' ] ],
                [ 'alignment', [ 'ul', 'ol', 'paragraph', 'lineheight' ] ],
                [ 'height', [ 'height' ] ],
                //[ 'table', [ 'table' ] ],
                [ 'insert', [ 'link', 'picture', 'video', 'hr' ] ],
                [ 'view', [ 'fullscreen' ] ]
            ],
            'callbacks': {
                "onChange": (contents, $editable) => {
                    if (self.domain.workInstructions.recordEdited == false && self.canEditOrDeleteSpecificInstruction()
                        && self.domain.workInstructions.specificInstructionsHeaderText !== contents) {
                        self.updateSpecificInstructionText();
                        //$('#summernote').summernote('insertText', '');
                    }
                    if (contents.includes('font-family')) {
                        let allSelector = $editable[0].children;
                        for (let selector of allSelector) {
                            self.findSubSelectorAndSetFont(selector);
                        }
                    }
                    self.removeDuplicateCustomElement();
                }
            },
            'height': 450,
            'popover': {
                "image": [],
                "link":  [],
                "air":   []
            },
            'disableDragAndDrop': true
        };
        return config;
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
        this.domain.workInstructions.recordEdited = true;
        this.domain.workInstructions.textEdited = true;
    }

    async setSpecificInstructionData() {
        await this.checkIfTinyMceLoaded();
        this.visibleAttachSettings.businessUnit = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "";
        this.specificAttachSettings.businessUnit = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.businessUnit : "";

        this.setAttachmentGrps();
        this.htmlElementTemp = "";
        this.partitionedHtmlStringsAndSpanIds = divideHtmlStringIntoSegmentsBySpan(this.domain.workInstructions.specificInstructionsHeaderText);
        //set custom data
        if ((this.domain.workInstructions.specificInstructionsHeaderText && this.domain.workInstructions.specificInstructionsHeaderText != null) || this.domain.workInstructions.recordEdited) {
            if (this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk != 0) {
                this.loadElements();
                let self = this;
                setTimeout(() => {
                    if (!this.checkEditOrDeleteSpecificInstruction(self)) {
                        // $('.note-editable').attr('contenteditable', "false");
                        // this.summernoteDisabled = true;
                        this.tinyMceEditor.editor.getBody().setAttribute('contenteditable', 'false');
                        this.tinyMceEditor.editor.nodeChanged();
                    } else {
                        // $('.note-editable').attr('contenteditable', "true");
                        // $('#summernote').summernote('focus');
                        // $('.note-editable').on('drop', (event) => {
                        //     event.preventDefault();
                        // });
                        // this.summernoteDisabled = false;
                        this.tinyMceEditor.editor.getBody().setAttribute('contenteditable', 'true');
                        this.tinyMceEditor.editor.nodeChanged();
                    }
                    this.domain.workInstructions.recordEdited = false;
                }, 500);
            } else {
                setTimeout(() => {
                    // $('.note-editable').attr('contenteditable', "true");
                    // $('#summernote').summernote('focus');
                    // $('.note-editable').on('drop', (event) => {
                    //     event.preventDefault();
                    // });
                    // this.summernoteDisabled = false;
                    this.tinyMceEditor.editor.getBody().setAttribute('contenteditable', 'true');
                    this.tinyMceEditor.editor.nodeChanged();
                    this.setCustomDataCaptureView();
                }, 500);
            }
        } else {
            //cleanInstructionEditor(this.elementRef);
            cleanTinyMCEEditor(this.tinyMceEditor);
            setTimeout(() => {
                // $('.note-editable').attr('contenteditable', "false");
                // this.summernoteDisabled = true;
                this.tinyMceEditor.editor.getBody().setAttribute('contenteditable', 'false');
                this.tinyMceEditor.editor.nodeChanged();
            }, 500);
        }
    }

    checkEditOrDeleteSpecificInstruction(self) {
        let record = self.domain.workInstructions.specificInstructionsHeader;
        let header = self.domain.workInstructions.header;
        let clonedRecord = self.domain.workInstructions.specificInstructions;
        return !self.domain.screenIsViewOnly && !self.objectIsEmpty(record) && (record.snSpecInstructionsPk == 0
        || (self.domain.workInstructions.queryType == 'routing'
        && clonedRecord.routeCode == header.routeCode && clonedRecord.routeNumber == header.routingNumber)
        || (self.domain.workInstructions.queryType == 'workOrder'
        && (record.workOrder == header.workOrder))
        && (self.domain.workInstructions.selectedOperationStep && (self.domain.workInstructions.selectedOperationStep.operationStatus == 'W' && self.domain.canEditCurrentOperationStep)
        && (self.domain.workInstructions.selectedWo && (self.domain.workInstructions.selectedWo.manufacturingPlanRequired == "F" || self.domain.workInstructions.selectedWo.planApprovalStatus != "APPROVED")))
        ) && self.isEditableBasedOnHoldStep()
        && self.isEditableBasedOnOpStep();
    }

    saveTimeLapseEventChanges (operationTimeLapseDataList) {
        let params = {
            "timeLapseEventData": operationTimeLapseDataList
        };

        return firstValueFrom(this.angularDataService.saveOperationTimeLapseData(params).pipe(map(response => response.body))).then(data => {
            $log.info('routingList: ', data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#generalRoutingOpWarningModal');
            } else {
                return data;
            }
        });
    }

    updateOperationRevisionForTemplates(operationRecord) {
        if (this.isFromMfgPlan && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber == operationRecord.planNumber
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision == operationRecord.planRevision) {
            if (this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode) {
                let params = {
                    "routeCodeTemplateList": [ this.mdManufacturingPlanDomain.currentSelectedRecord ],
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
            this.operationUpdateFormComponent.openOperationUpdateForm(formParams);
        }
    }

    getOperationTimeLapseDataList (customDataCaptureView) {
        if ( customDataCaptureView.isDataModified ) {
            this.isDataModified = true;
        }
        let operationTimeLapseDataList: any = [];
        let attributes = customDataCaptureView.attributes;
        for (let i = 0; i < attributes.length; i++) {
            let operationTimeLapseObj: any = {
                "gOperationPk":              this.domain.workInstructions.selectedOperationStep.goperationPk,
                "gUiElementPk":              customDataCaptureView.guiElementsPk,
                "dataSegmentPk":             attributes[i].guiElementsPk,
                "operationCodeCollectionPk": attributes[i].operationCodeCollectionPk,
                "stepOrder":                 attributes[i].stepOrder,
                "subStepOrder":              attributes[i].subStepOrder,
                "opCodeRevision":            this.customRecordRev,
                "modulePk":                  this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk
            };
            operationTimeLapseDataList.push(operationTimeLapseObj);
        }
        return operationTimeLapseDataList;
    }

    loadElements () {
        this.originalTimeLapseEvents = [];
        this.customRecordRev = null;
        let params = {
            "moduleFk":   this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk,
            "moduleRev":  this.domain.workInstructions.specificInstructionsHeader.specInstRev,
            "moduleName": "SNS",
            "screenName": "specificInstructions"
        };
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            $log.info("params: ", params);
            this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body)).subscribe(data => {
                $log.info("getAllCustomElements: ", data);
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    showModal('#generalWorkInstructionDataWarningModal');
                } else {
                    if (data.customRecordDetail) {
                        this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.enableCustomDataCapture = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.dateModified = data.customRecordDetail.dateModified;
                        this.whoModified = data.customRecordDetail.whoModified;
                        this.customRecordRev = data.customRecordDetail.revision;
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
                                lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
                                lData.tempNumMinValue = angular.copy(lData.numMinValue);
                                lData.numMaxValue = null;
                                lData.numMinValue = null;
                                for (let key in lData) {
                                    element[key] = lData[key];
                                }
                            }
                        });
                        for (var i = 0; i < data.elements.length; i++) {
                            if (data.elements[i].elementType === 'timeLapseEvent') {
                                this.prepareTimeLapseEvent(data.elements[i], false);
                            }
                            if (data.elements[i].elementType == "recordAsset") {
                                this.processRecordAssetGroupInfo(data.elements[i]);
                                this.prepareSubElementsForRecordAsset(data.elements[i]);
                            }
                            if (data.elements[i].elementType === 'customDataCalculation') {
                                if (data.elements[i].customGrid) {
                                    this.customDataCalcGridData[data.elements[i].elementId] = data.elements[i].customGrid;
                                } else {
                                    this.customDataCalcGridData[data.elements[i].elementId] = [];
                                }
                            }
                        }
                        data.elements.forEach(item => this.setAssetRecordTypeElementLabel(item));
                        this.customDataCaptureView = data.elements;
                        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureView);
                    }
                    this.buildCustomDataElements(false);
                }
            });
        }
    }

    getFillElements(isAuditTrail) {
        let fillElements: any = [];
        if (!isAuditTrail) {
            // if (document.getElementsByClassName("form-control input-md summernote")[0]) {
            //     document.getElementsByClassName("form-control input-md summernote")[0].innerHTML = "";
            // }
            fillElements = document.getElementsByClassName("customElement");
        } else {
            let auditTrialModalInstructionDiv = document.getElementById("auditTrialDataSegment");
            if (auditTrialModalInstructionDiv) {
                fillElements = auditTrialModalInstructionDiv.getElementsByClassName("customElement");
            }
        }
        return fillElements;
    }

    getDataSegmentHtml(isAuditTrail, fillElementId) {
        let html: any = "";
        let customElements = null;
        if (isAuditTrail) {
            html = angular.element(`<span style="padding-top:12px"><span ng-repeat="element in vm.auditTrailCustomDataCaptureView | filter:{elementId:${fillElementId}}"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" ng-hide="true" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" ng-click="vm.deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span></span></span></span><br>`);
            if (isNaN(fillElementId)) {
                html = angular.element(`<span style="padding-top:12px"><span ng-repeat="element in vm.auditTrailCustomDataCaptureView | filter:{id:'${fillElementId}'}:true"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" ng-hide="true" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" ng-click="vm.deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span></span></span></span><br>`);
            }
        } else {
            if(isNaN(fillElementId)) {
                customElements = this.customDataCaptureView.filter(element => element.id == fillElementId);
            } else {
                customElements = this.customDataCaptureView.filter(element => element.elementId == fillElementId);
            }
            let parentSummernoteEditorElement = getSummernoteEditorHtmlElement(this.elementRef);
            addSingleCustomElementToEditor(parentSummernoteEditorElement, customElements, fillElementId, true, this.angularDataService, this.renderer, this, "workInstructions", "#" + this.summernoteElementRef.nativeElement.id, this.tinyMceEditor.editor);
        }
        return html;
    }

    buildCustomDataElements(isAuditTrail) {
        let self = this;
        let fillElements = Array.from(this.getFillElements(isAuditTrail));
        let elementIdMap: Map<string | number, string | number> = new Map<string | number , string | number>();
        fillElements.forEach((element: any) => {
            let elemId = this.getElementIdFromID(element.id);
            if(!lodash.isEmpty(elementIdMap.get(elemId))) {
                //preparing for paint all the segments freshly
                removeDataSegmentElementFromEditor(element.id, this.renderer);
                return;
            }
            elementIdMap.set(elemId, element.id);
            //preparing for paint all the segments freshly
            removeDataSegmentElementFromEditor(element.id, this.renderer);
        })
        let parentSummernoteEditorElement = cleanInstructionEditor(this.elementRef);
        cleanTinyMCEEditor(this.tinyMceEditor);
        addElementsToEditor(parentSummernoteEditorElement, this.customDataCaptureView, this.angularDataService, this.renderer, this, "specificInstructions", this.partitionedHtmlStringsAndSpanIds.instructionStringsPartionedBySpan, this.partitionedHtmlStringsAndSpanIds.customElementSpanIds, this.tinyMceEditor.editor);
        self.cancelDataModified(isAuditTrail);
    }

    cancelDataModified(isAuditTrail) {
        if (this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk != 0 && !isAuditTrail) {
            this.domain.workInstructions.recordEdited = false;
            this.domain.workInstructions.textEdited = false;
        }
    }

    extraElementArguments() {
        let string = `
        <div id="cdc-{{element.id}}" class="equal-margin" ng-if="element.elementType == 'customDataCalculation' && element.updateElement">
            <div class="scheduler-border"  ng-show="true">
                <div class="row margin-btn-rows" ng-show="true">
                    <div class = "col-md-6">
                        <label > {{vm.vari[0].CUSTOM_DATA_CALCULATION}} </label>
                    </div>
                    <div class = "col-md-3">
                        <input type="checkbox" ng-disabled="!vm.checkEditOrDeleteSpecificInstruction(vm)" ng-model="element.isRequired" />
		                <label>{{vm.vari[0].REQUIRED}}</label>
                    </div>
                    <div class='col-xs-12' >
                        <tipgrid
                            gridcontainer="vm.customDataCalcGridContainer"
                            gridconfig="vm.customDataCalcGridConfig"
                            results="vm.customDataCalcGridData[element.elementId]"
                            lang= "vm.vari[0]"
                            pagescope= "vm">
                        </tipgrid>
                    </div>
                </div>
            </div>
        </div>
        <div id="tle-{{element.id}}" class="equal-margin" ng-if="element.elementType == 'timeLapseEvent' && element.updateElement">
            <div class="scheduler-border"  ng-show="true">
                <div class="row margin-btn-rows" ng-show="true">
                    <div class='col-xs-6 text-left'>
                        <div class="col-sm-4 col-xs-4"><label style="font-size: large;">{{vm.vari[0].TIME_LAPSE_EVENT}}</label></div>
                        <div class="col-sm-8 col-xs-8"><input type="text" class="form-control" ng-model="element.label" readonly/></div>
                    </div>
                    <div class='col-xs-12 margin-btn-rows'>
                        <tipgrid
                            gridcontainer= "element.timeLapseEventListGridConainer" 
                            gridconfig= "element.timeLapseEventListGridConfig" 
                            results= "element.attributes" 
                            gridcanedit= "true"
                            stategenericname= "element.timeLapseEventListGenericName"
                            lang= "vm.vari[0]"
                            savestate= "vm.saveGridConfigOkClick"
                            deletestate= "vm.onGridConfigDeleteClick"
                            pagescope= "vm">
                        </tipgrid>
                    </div>
                </div>
            </div>
        </div>`;
        return string;
    }

    openAssetFamilyFindForm () {
        //marker
        this.assetFamilyFindFormComponent.showFindForm();
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
       // angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.updateAssetValueInGrid(selectedRows[0].toolFamily);
        }
    }

    openAssetNumberFindForm() {
        //angular.element( '#assetNumberQuery' ).modal( 'show' );
        this.assetNumberFindFormComponent.showFindForm();
    }

    assetNumberFindFormGridClickOK(rows) {
        //angular.element( '#assetNumberQuery' ).modal( 'hide' );
        if (rows && rows.length > 0) {
            this.updateAssetValueInGrid(rows[0].toolNum);
        }
    }

    setAssetSegmentPromptInputLabel() {
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            this.assetTypePromtLabel = this.vari[0].ASSET_NUMBER_TO_CAPTURE;
            this.assetTypePromtHeader = this.vari[0].PLEASE_ENTER_ASSET_NUMBERS_TO_CAPTURE;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            this.assetTypePromtLabel = this.vari[0].ASSET_FAMILY_TO_CAPTURE;
            this.assetTypePromtHeader = this.vari[0].PLEASE_ENTER_ASSET_FAMILIES_TO_CAPTURE;
        } else {
            this.assetTypeLabel = '';
            this.assetTypePromtHeader = '';
        }
    }

    cancelTimeLapseEventChanges (timeLapseDataSegmentPK) {
        let originalTimeLapseDataSegment = this.originalTimeLapseEvents.find(x => x.guiElementsPk === timeLapseDataSegmentPK);

        for ( var i = 0;i < this.customDataCaptureView.length;i++ ) {
            if (this.customDataCaptureView[i].guiElementsPk === timeLapseDataSegmentPK) {
                this.customDataCaptureView[i].attributes = angular.copy(originalTimeLapseDataSegment.attributes);
                this.customDataCaptureView[i].isDataModified = false;
            }
        }

        var isModified = false;
        this.originalTimeLapseEvents.forEach(event => {
            for ( var i = 0;i < this.customDataCaptureView.length;i++ ) {
                if (this.customDataCaptureView[i].guiElementsPk === event.guiElementsPk && this.customDataCaptureView[i].isDataModified) {
                    isModified = true;
                }
            }
        });

        this.isDataModified = isModified || this.isDataModified;
    }

    setAssetRecordTypeElementLabel(elementToView) {
        this.setAssetRecordSpecData(elementToView);
        if (elementToView.elementType == 'recordAsset') {
            let label = "";
            let elementAttributes = JSON.parse(elementToView.attributes);
            if (elementAttributes.assetInputType === "assetNumber") {
                label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', elementToView.assetNumber || elementAttributes.assetNumber || '');
            } else if (elementAttributes.assetInputType === 'assetFamily') {
                label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', elementToView.assetFamily || elementAttributes.assetNumber || '');
            } else {
                label = elementToView.label;
            }
            elementToView.label = label;
        }
    }

    getDataSegments() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };

        return firstValueFrom(this.angularDataService.findCustomElement(params)).then(data =>{
            let dataSegmentListGridData = [];
            if (data.message) {
                this.warningMessage = data.message;
                showModal('#specificInstructionDetailsWarningModal');
            } else {
                dataSegmentListGridData = data.customElements;
            }
            return dataSegmentListGridData;
        });
    }

    getOperationCodes() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "operationCode": this.domain.workInstructions.specificInstructionsHeader.operationCode,
            "planNumber":    this.domain.workInstructions.specificInstructionsHeader.planNumber,
            "planRevision":  this.domain.workInstructions.specificInstructionsHeader.planRevision
        };

        return firstValueFrom(this.angularDataService.getSpecInstOperationInfo(params).pipe(map(response => response.body))).then(data => {
            $log.info('routingList: ', data);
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

    prepareTimeLapseEvent (timeLapseEvent, isNew) {
        timeLapseEvent.attributes = JSON.parse(timeLapseEvent.attributes);
        let dataSegments: any = [];
        this.timeLapseEventListData = [];
        //this.operationCodes = [];

        this.getDataSegments().then( data => {
            //find segments by matching element Id
            for (var i = 0; i < timeLapseEvent.attributes.length; i++) {
                let element = timeLapseEvent.attributes[i];
                let segment = data.find(x => x.guiElementsPk === element.elementsPk);
                if ( segment ) {
                    segment = angular.copy(segment);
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
                    segment.operationCodeCollectionPk = i > 0 ? this.domain.workInstructions.selectedOperationStep.goperationPk : null;
                    segment.attributes = typeof segment.attributes == 'string' ? JSON.parse(segment.attributes) : segment.attributes;
                    dataSegments.push(segment);
                }
            }

            if (dataSegments.length) {
                this.getOperationCodes().then( data => {
                    this.operationCodeCollections = data;
                    if (this.currentInstOperation) {
                        this.domain.workInstructions.selectedOperationStep.goperationPk = this.currentInstOperation.goperationPk;
                    }

                    if (dataSegments.length > 1) {
                        //TWJ-5248: Last time lapse row should have the current operation code
                        dataSegments[dataSegments.length - 1].operationCodeCollectionPk = this.domain.workInstructions.selectedOperationStep.goperationPk;
                    }

                    timeLapseEvent.attributes = dataSegments;
                    timeLapseEvent.id = timeLapseEvent.elementId;
                    if ( isNew ) {
                        this.prepareElementToDisplay( timeLapseEvent );
                        this.createHtml(timeLapseEvent);
                        this.isDataModified = true;
                        //this.customDataCaptureView.push( timeLapseEvent );
                        this.prepareTimeLapseGridConfig(timeLapseEvent);
                    } else {
                        this.getOperationTimeLapseData(this.domain.workInstructions.selectedOperationStep.goperationPk, timeLapseEvent.guiElementsPk,
                            this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk).then(data=>{
                            let attributes = timeLapseEvent.attributes;

                            data.sort((a, b) => a.operationTimeLapseDataPk > b.operationTimeLapseDataPk ? -1 : 1);

                            for (let i = 0; i < attributes.length; i++) {
                                let segment = data.find(x => x.dataSegmentPk === attributes[i].guiElementsPk && (this.isNullOrEmpty(x.modulePk) || x.modulePk == this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk));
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
                        });
                    }
                });
            }
        });
    }

    getOperationTimeLapseData(gOperationPk, gUiElementPk, specInstPk) {
        let params = {
            "gOperationPk": gOperationPk,
            "gUiElementPk": gUiElementPk,
            "modulePk":     specInstPk,
            "planNumber":   this.domain.workInstructions.specificInstructionsHeader.planNumber,
            "planRevision": this.domain.workInstructions.specificInstructionsHeader.planRevision,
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
        this.originalTimeLapseEvents.push( angular.copy(timeLapseEvent) );
        timeLapseEvent.timeLapseEventListGridConainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        timeLapseEvent.timeLapseEventListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GENERIC_NAME;
        timeLapseEvent.timeLapseEventListGridConfig = this.getTimeLapseEventListGridConfig(timeLapseEvent);
    }

    getTimeLapseEventListGridConfig(selectedRow) {
        let gridConfig = GridComponent.getGridDefaultConfig(selectedRow.timeLapseEventListGridConainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.getTimeLapseEventListColumns(this.vari[0]);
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
                                "store": self.operationCodeCollections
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
                                "store": self.operationCodeCollections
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
            $log.info('onEditorPreparing', e);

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
                        //enable summernote?
                      //  $('#summernote').summernote('insertText', '');
                    };
                }
            }
            // if (e.parentType === "dataRow" && (e.dataField === "subStepOrder" || e.dataField === "stepOrder")) {
            //     if (e.row.data.elementType == 'timeLapseEvent') {
            //         if (e.dataField === "subStepOrder") {
            //             e.editorOptions.onValueChanged = (args) => {
            //                 e.row.data.subStepOrder = args.value;
            //                 $('summernote').summernote('insertText', 'aaa');
            //             };
            //         }
            //         if (e.dataField === "stepOrder") {
            //             e.editorOptions.onValueChanged = (args) => {
            //                 e.row.data.stepOrder = args.value;
            //                 $('summernote').summernote('insertText', 'aaa');
            //             };
            //         }
            //     }
            // }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.row && e.column.dataField == 'label' && e.data.elementType == 'timeLapseEvent') {
                e.cellElement.classList.add('readonly');
                let fieldHtml = "<div>" + (e.displayValue || "") + "</div>";
                e.cellElement.innerHTML = fieldHtml;
            }
        };

        gridConfig.onRowUpdating = e => {
            console.log(e);
            selectedRow.isDataModified = true;
            this.isDataModified = true;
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
        let newElementToAdd = angular.copy(this.assetSegmentRecordToAdd);
        newElementToAdd.attributes = JSON.stringify(this.segmentRecord);
        this.prepareElementToDisplay(newElementToAdd);
        setTimeout(()=> {
            this.createHtml(newElementToAdd);
        }, 100);
    }

    addDataSegment() {
        let findFormParams = {
            "appliesTo": "OPERATION"
        };
        this.dataSegmentFindFormComponent.showFindForm(findFormParams, false, true, true, false);
    }

    dataSegmentFindFormGridClickOK(row) {
        if (this.isDuplicateDataSegment(row[0])) {
            this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_WORK_INSTRUCTION"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let self = this;
        //this.setFocusAtCursorPosition();
        let newElementToAdd = angular.copy( row[0] );
        if (newElementToAdd.elementType === 'recordAsset') {
            this.processRecordAssetGroupInfo(newElementToAdd);
            if (this.segmentRecord.assetInputType != "undefined") {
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
        for (var n = 0; n < fillElements.length; n++) {
            if (this.getElementIdFromID(fillElements[n].id) != 0 && fillElements[n].id == elementToView.id) {
                let correspondingElemInCustomArray = this.customDataCaptureView.find(elem => elem.elementId == elementToView.id);
                if (correspondingElemInCustomArray) {
                    allowAdd = false;
                } else {
                    removeDataSegmentElementFromEditor(elementToView.id, this.renderer);
                }
            }
        }
        if (allowAdd) {
            let existsInCapture = false;
            this.customDataCaptureView.forEach(element => {
                if (element.id == elementToView.id) {
                    existsInCapture = true;
                }
            });
            if (!existsInCapture) {
                this.customDataCaptureView.push(elementToView);
            }

            let customElements = null;
            if (elementToView.elementType === 'recordAsset' && isNaN(elementToView.id as number)) {
                customElements = this.customDataCaptureView.filter(element => element.id == elementToView.id);
                // html = `<span *ngFor="let element of customDataCaptureView"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" [hidden]="screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" (click)="deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class="row"><span class="col-md-12"><tip-qa-ui [element]="element" [lang]="vari[0]"></tip-qa-ui>${this.extraElementArguments()}</span></span></span><br>`;
            } else {
                customElements = this.customDataCaptureView.filter(element => element.elementId == elementToView.elementId);
                // html = `<span *ngFor="let element of customDataCaptureView"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" [hidden]="screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" (click)="deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class="row"><span class="col-md-12"><tip-qa-ui [element]="element" [lang]="vari[0]"></tip-qa-ui>${this.extraElementArguments()}</span></span></span><br>`;
            }
            let parentSummernoteEditorElement = getSummernoteEditorHtmlElement(this.elementRef);
            addSingleCustomElementToEditor(parentSummernoteEditorElement, customElements, elementToView.id, true, this.angularDataService, this.renderer, this, "workInstructions", "#" + this.summernoteElementRef.nativeElement.id, this.tinyMceEditor.editor);
            this.domain.workInstructions.recordEdited = true;
            this.domain.workInstructions.textEdited = true;
        //     let htmlCode = '<br><span id="' + elementToView.id + '" class="customElement" contenteditable="false" [(ngModel)]="input" >';

        //    // let html = '<span>element rendering</span>'
        //      let html = '<span style="padding-top:12px"><span *ngFor="let element of customDataCaptureView | filter:{elementId:${elementToView.elementId}}"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" [hidden]="screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" (click)="deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tip-qa-ui [element]="element" [lang]="vari[0]"></tip-qa-ui>${this.extraElementArguments()}</span></span></span></span><br>';
        //     if (elementToView.elementType === 'recordAsset' && isNaN(elementToView.id)) {
        //         html = '<span style="padding-top:12px"><span *ngFor="let element of customDataCaptureView | filter:{id:${elementToView.id}}:true"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" [hidden]="screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" (click)="deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tip-qa-ui [element]="element" [lang]="vari[0]"></tip-qa-ui>${this.extraElementArguments()}</span></span></span></span><br>';
        //     }
        //     html += "</span></br>";
        //     htmlCode += html;
        //     this.htmlElementTemp = htmlCode;
        } else {
            this.warningMessage = this.vari[0].DUPLICATE_CUSTOM_ELEMENT_ADDED;
            showModal( '#generalWorkInstructionDataWarningModal' );
        }
    }

    saveUpdateElementsRelation() {
        let operationTimeLapseDataList = [];
        let elementSpecs = this.updateRecordsToElementsRelation();
        let params = {
            "enableDataCapture": true,
            "moduleFk":          this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk,
            "moduleRev":         this.domain.workInstructions.specificInstructionsHeader.specInstRev,
            "moduleName":        "SNS",
            "loginId":           this.userData.loginId,
            "elementSpecData":   elementSpecs,
            "screenName":        "specificInstructions",
            "businessUnit":      this.userData.businessUnit
        };
        this.angularDataService.updateRecordsToElementsRelation( params ).pipe(map(response => response.body)).subscribe( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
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
                            this.updateOperationRevisionForTemplates(this.domain.workInstructions.selectedOperationStep);
                            // let formParams = {
                            //     "operationRecord": this.operationRecord
                            // };
                            // openOperationUpdateForm(this, formParams);
                        }
                        //this.loadElements();
                    });
                } else {
                    if (data.operationUpdated) {
                        this.updateOperationRevisionForTemplates(this.domain.workInstructions.selectedOperationStep);
                    }
                }
            }
        } );
    }

    updateRecordsToElementsRelation() {
        var elements = document.getElementsByClassName("customElement");
        $log.info("elements ===>", elements);
        let elementIds: any = [];
        let elementList: any = [];
        for (var i = 0; i < elements.length; i++) {
            let elementId = Number(this.getElementIdFromID(elements[i].id));
            if (elementIds.indexOf(elementId) === -1 && elementId != 0) {
                elementIds.push(elementId);
                var elts = this.customDataCaptureView.filter(x => x.elementId  == elementId);
                elts.forEach(element => {
                    let elementSpecData: any = {};
                    elementSpecData.elementId = elementId;
                    elementSpecData.isRequired = element.isRequired ? "T" : "F";
                    if (element.elementType == "recordAsset" && this.segmentRecord.assetInputType != "undefined" && element.assetInputType != "undefined")  {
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
        if (this.specificAttachSettings.attachmentGrpList && this.specificAttachSettings.attachmentGrpList.length > 0) {
            this.specificAttachSettings.attachmentGrp = 0;
            if (this.specificAttachSettings.attachmentGrpList.findIndex(grp => grp == group) == -1) {
                this.specificAttachSettings.attachmentGrpList.push(group);
            }
        }
        this.domain.workInstructions.specificInstructionsHeader.attachmentGrp = group;
        this.domain.workInstructions.recordEdited = true;
    }

    saveVisibleAttachments(group) {
        if (this.visibleAttachSettings.attachmentGrpList && this.visibleAttachSettings.attachmentGrpList.length > 0) {
            this.visibleAttachSettings.attachmentGrp = 0;
            if (this.visibleAttachSettings.attachmentGrpList.findIndex(grp => grp == group) == -1) {
                this.visibleAttachSettings.attachmentGrpList.push(group);
            }
        }
        this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable = group;
        this.domain.workInstructions.recordEdited = true;
    }

    openAuditTrailModal () {
        if (this.domain.workInstructions.specificInstructions.specInstSn && this.domain.workInstructions.specificInstructions.specInstSn > 0 ) {
            let self = this;
            this.specificInstructionAuditTrailListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_CONTAINER;
            this.specificInstructionAuditTrailListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_GENERIC_NAME;
            this.specificInstructionAuditTrailListGridData = [];
            this.specificInstructionAuditTrailListGridCanEdit = false;
            this.specificInstructionAuditTrailSelectedRecord = {};
            this.currentSpecificInstructionAuditTrailGridResults = [];
            this.qyeryButton = false;
            this.auditTrailFirstLoad = true;
            this.mapSource = new DataSource( {
                "store":    this.specificInstructionAuditTrailListGridData,
                "paginate": false
            });

            showModal( "#specificInstructionAuditTrailWarningModal" );
            let params = {
                "businessUnit":       this.domain.workInstructions.specificInstructions.businessUnit,
                "specInstSn":         this.domain.workInstructions.specificInstructions.specInstSn,
                "includeAllRevision": true
            };
            this.angularDataService.getSpecificInstructionQueryResult( params ).pipe(map(response => response.body)).subscribe( data =>{
                if ( data.message ) {
                    self.warningMessage = data.message;
                    showModal( "#specificInstructionAuditTrailWarningModal" );
                } else {
                    self.specificInstructionAuditTrailListGridConfig = self.listAuditTrailGetGridConfig( self );
                    if ( data.specificInstructionList ) {
                        self.specificInstructionAuditTrailListGridData = data.specificInstructionList;
                    } else {
                        self.specificInstructionAuditTrailListGridData = [];
                    }
                }
            } );
        }
    }

    listAuditTrailGetGridConfig ( self ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.specificInstructionAuditTrailListGridContainer); //Load default config from Grid Component
        gridConfig.columns = self.getAuditTrailListGridColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = this.specificInstructionAuditListHelper.initGridStateStoring();
        gridConfig.toolbar = this.specificInstructionAuditListHelper.getToolBarConfig(gridConfig.columns);

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.specificInstructionAuditListComponent.getGridInstance();

            if (self.specificInstructionAuditTrailListGridData.length > 0) {
                let filter =  dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.specificInstructionAuditTrailSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null ||  angular.equals(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes([0]);
                    self.specificInstructionAuditTrailRowData = e.component.getSelectedRowsData()[0];
                    if (self.specificInstructionAuditTrailRowData) {
                        this.specificInstructionAuditTrailSelectedRecord = self.specificInstructionAuditTrailRowData;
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
                            $log.info('My filtered datasource', items);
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
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.specificInstructionAuditTrailSelectedRecord = e.data;
                this.currentRecordIndex = this.currentSpecificInstructionAuditTrailGridResults.indexOf(e.data);
                this.auditTrailVisibleAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrpViewable;
                this.specificInstructionAuditTrailAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrp;
                this.loadSpecificInstrucionForAuditTrail();
            }
        };

        return gridConfig;
    }

    loadCustomElementForAuditTrial() {
        if (this.specificInstructionAuditTrailSelectedRecord) {
            let params = {
                "moduleFk":   this.specificInstructionAuditTrailSelectedRecord.snSpecInstructionsPk,
                "moduleRev":  this.specificInstructionAuditTrailSelectedRecord.specInstRev,
                "moduleName": "SNS",
                "screenName": "specificInstructions"
            };
            if (params.moduleFk > 0 && params.moduleRev > 0) {
                this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body)).subscribe(data=> {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
                                lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
                                lData.tempNumMinValue = angular.copy(lData.numMinValue);
                                lData.numMaxValue = null;
                                lData.numMinValue = null;
                                for (let key in lData) {
                                    element[key] = lData[key];
                                }
                            }
                        });
                        for (var i = 0; i < data.elements.length; i++) {
                            if (data.elements[i].elementType === 'timeLapseEvent') {
                                this.prepareTimeLapseEvent(data.elements[i], false);
                            }
                            if (data.elements[i].elementType == "recordAsset") {
                                this.processRecordAssetGroupInfo(data.elements[i]);
                                this.prepareSubElementsForRecordAsset(data.elements[i]);
                            }
                            if (data.elements[i].elementType === 'customDataCalculation') {
                                if (data.elements[i].customGrid) {
                                    this.customDataCalcGridData[data.elements[i].elementId] = data.elements[i].customGrid;
                                } else {
                                    this.customDataCalcGridData[data.elements[i].elementId] = [];
                                }
                            }
                        }
                        data.elements.forEach(item => this.setAssetRecordTypeElementLabel(item));
                        this.auditTrailCustomDataCaptureView = data.elements;
                        this.buildCustomDataElements(true);
                    }
                });
            }
        }
    }

    loadSpecificInstrucionForAuditTrail () {
        if (this.specificInstructionAuditTrailSelectedRecord) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.specificInstructionAuditTrailSelectedRecord.specInstMtsn,
                "businessUnit": this.specificInstructionAuditTrailSelectedRecord.businessUnit ? 
                    this.specificInstructionAuditTrailSelectedRecord.businessUnit :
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
                        self.specificInstructionAuditTrailSelectedRecord.specificInstruction = data.text;
                        self.loadCustomElementForAuditTrial();
                    } );
            } else {
                self.specificInstructionAuditTrailSelectedRecord.specificInstruction = '';
            }
        }
    }

    changeAuditTrailSelectedRow() {
        let dataGrid = this.specificInstructionAuditListComponent.getGridInstance();
        dataGrid.selectRows(this.specificInstructionAuditTrailSelectedRecord, false);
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
            },
        ];
        return columns;
    }

    initializeCustomVariable() {
        this.retrievalMethods = [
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
        ];
        this.customDataCalcGridData = {};
        this.customDataCalcGridContainer = "opCodeCustomDataCalcGridContainer";
        this.customDataCalcGridGenericName = "opCodeCustomDataCalcGridGenericName";
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer);
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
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

        gridConfig['selection'] = { "mode": 'single' };

        gridConfig['editing'] =  { "mode": 'cell' };

        gridConfig.onContentReady = ( e ) => {
            this.customDataCalcGridInstance = e.component;
        };

        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.rowIndex ]);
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

        gridConfig.stateStoring = this.opCodeCustomDataCalcGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.opCodeCustomDataCalcGridHelper.getToolBarConfig(gridConfig.columns);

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
                "caption":   lang.FORMULA,
                "minWidth":  300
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
                            if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetNumber') {
                                return 'assetNumberViewTemplate';
                            } else if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetFamily') {
                                return 'assetFamilyViewTemplate';
                            }
                        }
                    },
                    "editCellTemplate": function() {
                        if (!this.screenIsViewOnly) {
                            if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetNumber') {
                              return 'assetNumberEditTemplate';    
                            } else if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetFamily') {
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
        gridConfig.columns = this.getRecordAssetGroupsGridColumns(this.vari[0]);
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
        //                         style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openAssetNumberFindForm()">`;
        //                         template += `</i>`;
        //                         cellElement.append(self.$compile(template)(self.$scope));
        //                     } else if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetFamily') {
        //                         let template = "";
        //                         template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                         style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openAssetFamilyFindForm()">`;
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
                this.selectedRecordAssetRowIndex = e.rowIndex;
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.rowIndex != null) {
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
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
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            params.assetNumber = assetValue;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            params.assetFamily = assetValue;
        }
        this.angularDataService.validateAssetNumberOrFamily(params).pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.domain.recordAssetGroupsGridData[this.selectedRecordAssetRowIndex].assetValue = "";
            }
        });
    }

    processRecordAssetGroupInfo(newElementToAdd) {
        this.assetSegmentRecordToAdd = newElementToAdd;
        this.segmentRecord = JSON.parse(newElementToAdd.attributes);
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
        this.domain.recordAssetGroupsGridData = this.segmentRecord.recordAssetGroupsGrid ? this.segmentRecord.recordAssetGroupsGrid : [];
    }

    prepareSubElementsForRecordAsset(elementToView) {
        let subElements: any = [];
        if (this.segmentRecord.assetInputType == 'undefined') {
            let elem: any = angular.copy(elementToView);
            elem.required = this.segmentRecord.required == 'T';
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
                let elem = angular.copy(elementToView);
                elem.required = groupsToShow[i].isRequired == 'T';
                elem.drawRedBorder = elem.required;
                let label;
                if (this.segmentRecord.assetInputType == 'assetNumber') {
                    label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
                } else if (this.segmentRecord.assetInputType == 'assetFamily') {
                    label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
                }
                elem.label = label.replace('%1%', groupsToShow[i].groupName ? groupsToShow[i].groupName : '');
                elem.id = elementToView.id + '-' + i;
                subElements.push(elem);
            }
        }
        elementToView.subElements = subElements;
    }

    isDuplicateDataSegment(selectedElement) {
        let duplicateElement = this.customDataCaptureView.find(elem => elem.elementId == selectedElement.elementId);
        if (duplicateElement) {
            //If the added segment being cleared by backspace instead of clicking the x button at the top
            //then the segment will be removed from spec inst text but will still be in the data capture array
            //therefore checking only in the array will not be enough, need to double check in spec inst text also
            if (!this.checkForDuplicateCustomElement(duplicateElement.elementId.toString())) {
                this.customDataCaptureView.splice(this.customDataCaptureView.indexOf(duplicateElement), 1);
                duplicateElement = null;
            }
        }
        return duplicateElement;
    }

    updateAssetValueInGrid(value) {
        let datagrid = this.recordAssetGroupsGridComponent.getGridInstance();
        let currentSelectedRecordInGrid = datagrid.getSelectedRowsData()[0];
        let actualIndex = this.domain.recordAssetGroupsGridData.findIndex(item => item.rowId == currentSelectedRecordInGrid.rowId);
        if (actualIndex != -1) {
            this.domain.recordAssetGroupsGridData[actualIndex].assetValue = value;
            datagrid.selectRowsByIndexes([this.selectedRecordAssetRowIndex]);
        }
    }

    setCustomDataCaptureView() {
        if (this.domain.customDataCaptureView) {
            let tempData = angular.copy(this.domain.customDataCaptureView);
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
                    lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
                    lData.tempNumMinValue = angular.copy(lData.numMinValue);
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
                    if (tempData[i].customGrid) {
                        this.customDataCalcGridData[tempData[i].elementId] = tempData[i].customGrid;
                    } else {
                        this.customDataCalcGridData[tempData[i].elementId] = [];
                    }
                }
            }
            tempData.forEach(item => this.setAssetRecordTypeElementLabel(item));
            this.customDataCaptureView = tempData;
        } else {
            this.customDataCaptureView = [];
        }
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureView);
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
                    let toBeDeletedElems = this.customDataCaptureView.filter(elem => elem.elementId === element.elementId);
                    toBeDeletedElems.forEach(elem => {
                        this.customDataCaptureView.splice(this.customDataCaptureView.indexOf(elem), 1);
                        removeDataSegmentElementFromEditor(elem.id, this.renderer);
                        // let htmlElem : any = document.getElementById(elem.id);
                        // htmlElem = angular.element(htmlElem);
                        // htmlElem.remove();
                    });
                    let tempTimeLapseEvents = this.originalTimeLapseEvents.filter(x => x.elementId === element.elementId);
                    tempTimeLapseEvents.forEach(tempTimeLapseEvent => {
                        this.originalTimeLapseEvents.splice( this.originalTimeLapseEvents.indexOf(tempTimeLapseEvent), 1 );
                    });
                    this.updateSpecificInstructionText();
                }
            });
    }

    // setFocusAtCursorPosition() {
    //     $('#summernote').summernote('editor.saveRange');
    //     $('#summernote').summernote('editor.restoreRange');
    //     $('#summernote').summernote('editor.focus');
    // }

    setAttachmentGrps() {
        if (this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk == 0 &&
            this.domain.workInstructions.specificInstructionList && this.domain.workInstructions.specificInstructionList.length > 0) {
            this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable = 0;
            this.domain.workInstructions.specificInstructionsHeader.attachmentGrp = 0;
            this.visibleAttachSettings.attachmentGrpList = this.domain.workInstructions.specificInstructionList.flatMap(inst =>
                inst.attachmentGrpViewable ? inst.attachmentGrpViewable : []);
            this.specificAttachSettings.attachmentGrpList = this.domain.workInstructions.specificInstructionList.flatMap(inst =>
                inst.attachmentGrp ? inst.attachmentGrp : []);
            this.domain.attachmentGrpList = angular.copy(this.specificAttachSettings.attachmentGrpList);
            this.domain.visibleAttachmentGrpList = angular.copy(this.visibleAttachSettings.attachmentGrpList);
        } else {
            this.domain.attachmentGrpList = null;
            this.domain.visibleAttachmentGrpList = null;
            this.visibleAttachSettings.attachmentGrpList = null;
            this.specificAttachSettings.attachmentGrpList = null;
        }

        this.visibleAttachSettings.attachmentGrp = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrpViewable : 0;
        this.specificAttachSettings.attachmentGrp = this.domain.workInstructions.specificInstructionsHeader ? this.domain.workInstructions.specificInstructionsHeader.attachmentGrp : 0;
    }

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents = [this.visibleAttachmentBar, this.specificAttachmentBar];
        dmAttachmentBarComponents.forEach(att => {
            att.settings.prevAttachGrp = att.settings.attachmentGrp;
            att.settings.planNumber = this.domain.workInstructions.specificInstructionsHeader?.planNumber;
            att.settings.planRevision = this.domain.workInstructions.specificInstructionsHeader?.planRevision;
            att.settings.operationCode = this.domain.workInstructions.specificInstructionsHeader?.operationCode;
        });
        this.visibleAttachmentBar.settings.attachmentGrp = this.domain.workInstructions.specificInstructionsHeader?.attachmentGrpViewable;
        this.specificAttachmentBar.settings.attachmentGrp = this.domain.workInstructions.specificInstructionsHeader?.attachmentGrp;
        this.specificAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.workInstructions.specificInstructionsHeader?.partNumber,
            null, "Instruction", this.domain.workInstructions.specificInstructions.specInstSn);
        TipAttachmentBarComponent.updateDmWhereUsedList(dmAttachmentBarComponents);
    }

    removeDuplicateCustomElement() {
        //let editorElement = getSummernoteEditorHtmlElement(this.elementRef);
        let editorElement = getTinyMCEEditorHtmlElement(this.tinyMceEditor.editor)
        const idMap = new Map();
        let allElements = editorElement.getElementsByClassName("customElement");
        if (allElements.length > 0) {
            for (let element of allElements) {
                const id = element.id;
                if (id) {
                  if (idMap.has(id) && !this.isNullOrUndefined(element.parentNode)) {
                    element.parentNode.removeChild(element);
                  } else {
                    idMap.set(id, element);
                  }
                }
            }
        }
    }

    checkForDuplicateCustomElement(elementId) {
        let editorElement = getTinyMCEEditorHtmlElement(this.tinyMceEditor.editor)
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
                if (this.tinyMceLoaded) {
                    resolve(true);
                } else {
                    setTimeout(check, 100); // Adjust the interval as needed
                }
            };
            check();
        });
    }

    configureTinyMce() {
        let editorConfig = {
            license_key: 'gpl',
            base_url: 'assets/tinymce', // Root for resources
            suffix: '.min',
            content_css: [
                'assets/global/css/tinymceCustom.css',
                'assets/global/css/bootstrap.css',
                'assets/global/css/devExTheme.css'
            ],
            menubar: false,
            plugins: [
                'advlist', 'autolink', 'link', 'image', 'lists', 
                'searchreplace', 'fullscreen', 'media'
              ],
            toolbar: 'styles | bold italic underline strikethrough subscript superscript | fontsize | forecolor | alignleft aligncenter alignright alignjustify | ' +
                'bullist numlist outdent indent | link image media fullscreen',
            readonly: 1,
            setup: (editor) => {
                editor.on('change', () => {
                    this.updateSpecificInstructionText();
                    this.removeDuplicateCustomElement();
                });
                editor.on('click', function(e) {
                    if (e.target.type === 'checkbox') {
                        setTimeout(() => {
                            const checkboxElement = e.target;
                            console.log('Clicked element:', checkboxElement);

                            checkboxElement.checked = !checkboxElement.checked;
                            checkboxElement.dispatchEvent(new Event('change')); 
                        }, 300)
                    }
                });
                // editor.on('focus', (editor) => {
                //     console.log('Editor focused!');
                //     if (editor.getContent() === '') {
                //         editor.setContent(''); // This ensures no <p> tag is added
                //     }
                // });
            },
            init_instance_callback: (editor) => {
                this.tinyMceLoaded = true;
            },
            content_style: 'body { padding: 10px; font-family: "Open Sans", sans-serif;}'
        };
        return editorConfig;
    }
}

