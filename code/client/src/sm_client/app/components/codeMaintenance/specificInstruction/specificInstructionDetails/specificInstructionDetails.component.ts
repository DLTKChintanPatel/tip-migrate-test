// LINT_TAG 7DD95730B84715445B042AF002DEB20B113B4F80441990B7ADD2892361D0402C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewChecked, Component, ElementRef, OnDestroy, OnInit, Renderer2, TemplateRef, ViewChild, Compiler, ComponentRef, Injector, ViewContainerRef, NgModule, NgModuleRef, ComponentFactoryResolver, ComponentFactory, ChangeDetectorRef } from '@angular/core';
import BaseComponentController from '../../../baseComponent.controller';
import { SpecificInstructionDetailsService } from './specificInstructionDetails.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { PartitionedHtmlStringsAndSpanIds, SpecificInstructionDomain } from '../specificInstruction.domain';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SpecificInstructionComponent } from '../specificInstruction.component';
import { StateOrName, UIRouter } from '@uirouter/core';
import { GRID_CONTAINERS_GENERIC_NAMES, LOCAL_STORAGE_KEYS } from '../../../common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { isNullOrEmpty, isNullOrUndefined } from '../../../../utils/objectUtils';
import DevExpress from 'devextreme';
import { addElementsToEditor, addSingleCustomElementToEditor, cleanInstructionEditor, cleanTinyMCEEditor, divideHtmlStringIntoSegmentsBySpan, getSummernoteEditorHtmlElement, hideModal, removeDataSegmentElementFromEditor, removeSpanElementIfRedundant, showModal, getTinyMCEEditorHtmlElement } from '../../../../utils/htmlComponentUtils';
import { delay, map } from 'rxjs/operators';
import { uiLayoutUtils } from '../../../../utils/uiLayoutUtils';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { firstValueFrom } from '../../../../utils/observableUtils';
import { TipOperationUpdateFormComponent } from '../../../common/tipOperationUpdateForm/tipOperationUpdateForm.component';
import { DataSegmentFindFormComponent } from '../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { AssetFamilyFindFormComponent } from '../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { AssetNumberFindFormComponent } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { CustomElementDTO } from '../../../../common/dataservice/dto/customElementDTO.model';
import DataSource from 'devextreme/data/data_source';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import 'summernote';
import { SpecificInstructionCommonController } from '../specificInstructionCommon.controller';
import { LazyLoadedChildHelper } from '../../../../sharedTools/LazyLoadedChildHelper';
import { NgxSummernoteDirective } from 'ngx-summernote';
import { SfeTipQaUiElement } from '../../../shopFloorExecution/shopFloorExecution.types';
import { ncTypeSetupDefectCodeRelationState } from '../../../nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupDefectCodeRelation/ncTypeSetupDefectCodeRelation.state';
import { SpecificInstructionListService } from '../specificInstructionList/specificInstructionList.service';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { EditorComponent } from '@tinymce/tinymce-angular';

@Component({
	selector: 'specific-instruction-details',
    templateUrl: './specificInstructionDetails.html'
})
export class SpecificInstructionDetailsComponent extends SpecificInstructionCommonController implements OnInit, OnDestroy, AfterViewChecked {
    specificInstructionDetailsService: SpecificInstructionDetailsService;
    specificInstructionListService: SpecificInstructionListService;
    inputObj: any;
    angularDataService: AngularDataService;
    domain: SpecificInstructionDomain;
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    customDataCaptureView: any[];
    customElementData: any;
    buildElementsList: any;
    originalTimeLapseEvents: any[];
    summerNoteConfig: any;
    displaySpecInstHeader: boolean;
    stateParams: any;
    uiRouter: UIRouter;
    recordAssetGroupsGridContainer: string;
    recordAssetGroupsGridConfig: any;
    expanded: boolean;
    htmlEditor: any;
    messageDialogBoxService: MessageDialogBoxService;
    specificInstructionRecord: any = {};
    firstLoad: boolean = true;
    originalSpecificInstruction: any;
    dateModified: any;
    isSpecificInstructionCommentUpdated: boolean;
    originalRStatus: string;
    visibleAttachmentSettings: any;
    specificInstructionAttachmentSettings: any;
    specificInstructionAuditTrailListGridContainer: string;
    specificInstructionAuditTrailListGenericName: string;
    specificInstructionAuditTrailListGridData: any[];
    specificInstructionAuditTrailListGridCanEdit: boolean;
    specificInstructionAuditTrailSelectedRecord: any;
    currentSpecificInstructionAuditTrailGridResults: any[];
    qyeryButton: boolean;
    auditTrailFirstLoad: boolean;
    mapSource: DataSource;
    specificInstructionAuditTrailListGridConfig: any;
    currentRecordIndex: number;
    auditTrailVisibleAttachmentSettings: any;
    specificInstructionAuditTrailAttachmentSettings: any;
    customDataCalcGridData: any;
    auditTrailCustomDataCaptureView: CustomElementDTO[];
    segmentRecord: any;
    currentInstOpPk: any;
    isDataModified: boolean;
    customRecordRev: any;
    enableCustomDataCaptureOriginal: boolean;
    enableCustomDataCapture: boolean;
    whoModified: string | undefined;
    urlNavigateToList: StateOrName;
    assetTypePromtLabel: any;
    assetTypePromtHeader: any;
    assetTypeLabel: string;
    assetSegmentRecordToAdd: any;
    customDataCalcGridContainer: string;
    customDataCalcGridGenericName: string;
    customDataCalcGridConfig: any;
    retrievalMethods: { method: string; }[];
    operationCodeCollections: any;
    currentInstOperation: any;
    selectedRecordAssetRowIndex: any;
    specificInstructionAuditListHelper: GridHelper;
    opCodeCustomDataCalcGridHelper: GridHelper;
    customDataCalcGridInstance: any;
    timeLapseEventListData: any[];
    operationCodes: any[];
    summernoteDisabled: boolean;
    renderer: Renderer2;
    opCodeCustomDataCalcGridLoaded: boolean;
	summernoteOptions: any;
    tinyMceConfig: any;
    elementRef: ElementRef;
    partitionedHtmlStringsAndSpanIds: PartitionedHtmlStringsAndSpanIds;
    tinyMceDisabled: boolean;
    tinyMceLoaded: boolean;
    tinyMceContent: string;
    tinyMceContentEdited: boolean;
    tinymceFirstLoad: boolean;
    tinyMceContentT: string;
    @ViewChild('visibleAttachement') visibleAttachement: TipAttachmentBarComponent;
    @ViewChild('specificInstructionAttachment') specificInstructionAttachment: TipAttachmentBarComponent;
    @ViewChild('specificInstructionAuditListComponent') specificInstructionAuditListComponent: GridComponent;
    @ViewChild('customDataCalcGridComponent') customDataCalcGridComponent: GridComponent;
    @ViewChild(TipOperationUpdateFormComponent) operationUpdateFormComponent: TipOperationUpdateFormComponent;
    dataSegmentFindFormComponent = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindFormComponent.componentSetter(element)
    }

    assetFamilyFindFormComponent = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(element: AssetFamilyFindFormComponent) {
        this.assetFamilyFindFormComponent.componentSetter(element)
    }

    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(element);
    }
    @ViewChild('timeLapseEventListGridComponent') timeLapseEventListGridComponent: GridComponent;
    @ViewChild('recordAssetGroupsGridComponent') recordAssetGroupsGridComponent: GridComponent;
    @ViewChild('summernoteElementRef') summernoteElementRef:ElementRef;
    @ViewChild('extraElementArgumentsTemplate') private extraElementArgumentsTemplate: TemplateRef<any>;
    @ViewChild('container', { static: true }) containerRef!: ElementRef;
    @ViewChild('auditTrailVisibleAttachment') auditTrailVisibleAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('specificInstructionAuditTrailAttachment') specificInstructionAuditTrailAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('ngxSummerNote', { static: true }) ngxSummerNote: ElementRef;
    @ViewChild('ngxSummerNote', {read: ViewContainerRef}) ngxSummerNoteViewContainerRef: ViewContainerRef;
    @ViewChild(NgxSummernoteDirective, {read: ViewContainerRef}) summerNoteRef: ViewContainerRef;
    @ViewChild(NgxSummernoteDirective, { static: false }) summernote: NgxSummernoteDirective;
    @ViewChild('tinyMceEditor') tinyMceEditor: EditorComponent;


    // @ViewChild('visibleAttachment') visibleAttachmentComponent: TipAttachmentBarComponent;
    // @ViewChild('specificInstructionAttachment') specificInstructionAttachmentComponent: TipAttachmentBarComponent;

constructor(specificInstructionDetailsService: SpecificInstructionDetailsService, specificInstructionListService: SpecificInstructionListService, angularDataService: AngularDataService , specificInstructionDomain: SpecificInstructionDomain, mdManufacturingPlanDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService, uiRouter: UIRouter, renderer : Renderer2, elementRef: ElementRef,
    private changeDetectorRef: ChangeDetectorRef) {
        super("specificinstructiondetails", angularDataService,  specificInstructionDomain, uiRouter, tipSharedService, mdManufacturingPlanDomain, specificInstructionListService);
        super.activate();
        let self = this;
        this.specificInstructionDetailsService = specificInstructionDetailsService;
        this.specificInstructionListService = specificInstructionListService;
        this.domain = specificInstructionDomain;
        this.angularDataService = angularDataService;
        this.domain.reactivateDisable = false;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.uiRouter = uiRouter;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.renderer = renderer;
        this.visibleAttachmentSettings = {};
        this.specificInstructionAttachmentSettings = {};

        this.getSnSetUp ();
       
        this.customDataCaptureView = [];
        this.elementRef = elementRef;
        this.customElementData = {};
        this.buildElementsList = {};
        this.originalTimeLapseEvents = [];
        this.specificInstructionAuditTrailSelectedRecord = {};
        this.customDataCalcGridContainer = "opCodeCustomDataCalcGridContainer";
        this.customDataCalcGridGenericName = "opCodeCustomDataCalcGridGenericName";
        this.summernoteOptions = this.getSummerNoteConfig();
        this.stateParams = this.tipSharedService.uiRouter.globals.params;
        this.tinyMceConfig = this.configureTinyMce();
        this.tinyMceLoaded = false;
        this.tinyMceContent = '';
        this.tinyMceContentEdited = false;
        this.tinymceFirstLoad = true;
        this.tinyMceContentT = '';

        if (this.displaySpecInstHeader == null) {
            this.displaySpecInstHeader = true;
        }

       
        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            self.saveData();
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_SPECIFIC_INSTRUCTION", () => {
            self.createNewSpecificInstruction();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_SPECIFIC_INSTRUCTION", () => {
            self.deleteSpecificInstruction();
        });

        this.subscribeToEventQueueService(this.domain, "REACTIVATE_SPECIFIC_INSTRUCTION", () => {
            self.openReactivateConfirmModal();
        });
        
        this.subscribeToEventQueueService(this.domain, "CANCEL_CHANGES", () => {
            self.cancelChanges();
        });
       
        this.subscribeToEventQueueService(this.domain, "COPY_HEADER", () => {
            self.createNewSpecificInstruction( true );
        });

        this.subscribeToEventQueueService(this.domain, "SPECIFIC_INSTRUCTION_RECORD_CHANGED", () => {
            self.initializeVariables();
        });
        
        this.subscribeToEventQueueService(this.domain, "AUDIT_TRAIL", () => {
            self.openAuditTrailModal();
        });

        this.subscribeToEventQueueService(this.domain, "ESCAPE_PRESSED_MODAL_CLOSED", () => {
           // self.dataSegmentFindFormClickCancel();
        });

        this.subscribeToEventQueueService(this.domain, "OPERATION_STEP_SELECTION_CHANGED", () => {
            self.broadCastToRefreshSpecList();
        });

        this.subscribeToEventQueueService(this.domain, "CURRENT_OPERATION_SWITCH_TOGGLED", () => {
            if (self.domain.showCurrentOperationSelected == false) {
                this.uiRouter.stateService.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist");
            }
        });
       
        this.subscribeToEventQueueService(this.domain, "MANUFACTURING_PLAN_RECORD_CHANGED", () => {
            this.performPostNavigationOperationOnMfgPlan(self);
        });

        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.performPostNavigationOperationOnMfgPlan(self);
            this.initAttachmentBars();
            this.getSpecificInstructionForPlan("Details",this);
        });

        this.recordAssetGroupsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER;
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onInitMce(event: any) {
        console.log('Editor initialized:', event);
      }
  
    ngOnInit(): void {
        super.onInit();
        this.stateParams = this.uiRouter.globals.params;
        if (this.isInMfgPlanSpecificInstruction()) {
            if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
            } else {
                this.domain.goToFormViewWithSingleInst = false;
            }
        } else if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("app.codemaintenance.specificinstruction")) {
            this.domain.clearDomain();
            this.displaySpecInstHeader = false;
        }

        if (this.stateParams && this.stateParams.invokeCreateNew) {
            this.createNewSpecificInstruction(false, this.stateParams.initialValues ? this.stateParams.initialValues : {});
        }
        this.opCodeCustomDataCalcGridLoaded = false;
        this.inputObj = {
            type: "input",
            lable: "text field",
        }
        this.initializeCustomVariable();
    }

    ngAfterViewInit(): void {
        this.initAttachmentBars();
        this.tinyMceConfig = this.configureTinyMce();
        this.specificInstructionAuditListHelper = new GridHelper(this.angularDataService, this.specificInstructionAuditTrailListGridContainer, this.specificInstructionAuditTrailListGenericName, this.specificInstructionAuditListComponent.getGridInstance());
        if (this.domain.createNewRecord) {
            this.domain.createNewRecord = false;
            this.createNewSpecificInstruction();
        } else {
            this.initializeVariables();
        }
    }

    ngAfterViewChecked(): void {
        if(!this.opCodeCustomDataCalcGridLoaded && !lodash.isEmpty(this.customDataCalcGridComponent)) {
            this.opCodeCustomDataCalcGridLoaded = true;
            this.opCodeCustomDataCalcGridHelper = new GridHelper(this.angularDataService, this.customDataCalcGridContainer, this.customDataCalcGridGenericName, this.customDataCalcGridComponent.getGridInstance());
            this.initializeCustomVariable();
        }
    }

    performPostNavigationOperationOnMfgPlan(self: any) {
        self.domain.reloadOpSteps = true;
        self.getOperationStepsOfRoutingUnderMFGPlan();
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
                    if (self.domain.isDataModified == false && !self.firstLoad) {
                        self.updateSpecificInstructionText();
                    }
                    self.firstLoad = false;
                    if (contents.includes('font-family')) {
                        let allSpans = $editable[0].querySelectorAll('span');
                        allSpans.forEach(span => {
                            let font = span.style.fontFamily;
                            font = font ? font.replace("\"", "").replace("'", "") : null;
                            if (font) {
                                span.style.fontFamily = "Open Sans";
                            }
                        });
                    }
                    self.removeDuplicateCustomElement();
                }
            },
            'popover': {
                "image": [],
                "link":  [],
                "air":   []
            },
            'disableDragAndDrop': true,
            'height': 450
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


    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '350px');
        }
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].SPECIFIC_INSTRUCTION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSpecificInstruction();
                }
            });
    }

    reactivateSpecificInstruction () {
        this.specificInstructionRecord = lodash.cloneDeep( this.specificInstructionRecord );
        this.specificInstructionRecord.RStatus = "A";
        this.domain.isDataModified = true;
        this.saveData();
    }

    async createNewSpecificInstruction ( isForCopyHeader?, initialValues? ) {
        await this.checkIfTinyMceLoaded();
        if (this.isInMfgPlanSpecificInstruction()) {
            this.displaySpecInstHeader = true;
        }
        this.domain.isNew = true;
        this.originalSpecificInstruction = this.domain.currentSelectedSpecificInstructionRecord;
        this.domain.currentSelectedSpecificInstructionRecord = {
            "specificInstruction": ""
        };
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord;
        this.customDataCaptureView = [];
        if (this.isFromMfgPlan
            && !isNullOrEmpty(this.mdManufacturingPlanDomain)
            && !isNullOrEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber != null) {
            this.specificInstructionRecord.planApprovalStatus = "NEW";
        } else {
            this.specificInstructionRecord.planApprovalStatus = "APPROVED";
        }
        this.specificInstructionRecord.snSpecInstructionsPk = 0;
        this.specificInstructionRecord.partNumber = isForCopyHeader ? this.originalSpecificInstruction.partNumber : ((initialValues && initialValues.partNumber) ? initialValues.partNumber : "");
        this.specificInstructionRecord.operationCode = isForCopyHeader ? this.originalSpecificInstruction.operationCode : ((initialValues && initialValues.operationCode) ? initialValues.operationCode : ((this.domain && this.domain.operationCodeToUse) ? this.domain.operationCodeToUse : ""));
        this.specificInstructionRecord.RStatus = "A";
        this.specificInstructionRecord.businessUnit = this.userData.businessUnit;
        this.specificInstructionRecord.routeCode = null;
        this.specificInstructionRecord.workOrder = isForCopyHeader ? this.originalSpecificInstruction.workOrder : ((initialValues && initialValues.workOrder) ? initialValues.workOrder : this.isFromMfgPlan ? this.domain.snSetupObj.substWorkOrder : "");
        this.specificInstructionRecord.partRevision = isForCopyHeader ? this.originalSpecificInstruction.partRevision : ((initialValues && initialValues.partRevision) ? initialValues.partRevision : this.domain.snSetupObj.substPartRevSpecInst);
        this.specificInstructionRecord.specInstRev = 1;
        this.specificInstructionRecord.whoModified = this.userData.loginId;
        this.specificInstructionRecord.routeCode = null;
        this.specificInstructionRecord.routeNumber = null;
        this.domain.isDataModified = false;
        if (this.isFromMfgPlan
            && !isNullOrEmpty(this.mdManufacturingPlanDomain)
            && !isNullOrEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            if (!isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) && this.domain.isSpecficInstructionAddToPlan == true) {
                this.domain.currentSelectedSpecificInstructionRecord = lodash.cloneDeep(this.originalSpecificInstruction);
                this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord;
                this.loadSpecificInstrucion(lodash.cloneDeep(this.specificInstructionRecord)).then(() => this.domain.dataModified());
                this.specificInstructionRecord.planApprovalStatus = "NEW";
                this.specificInstructionRecord.planningApprovalType = this.mdManufacturingPlanDomain.currentSelectedRecord.planningApprovalType;
                this.specificInstructionRecord.workOrder = this.domain.snSetupObj.substWorkOrder;
                this.specificInstructionRecord.snSpecInstructionsPk = 0;
                this.specificInstructionRecord.specInstRev = 1;
            }
            this.specificInstructionRecord.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber != null ? this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber : "";
            this.specificInstructionRecord.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
            this.specificInstructionRecord.planningApprovalType = this.mdManufacturingPlanDomain.currentSelectedRecord.planningApprovalType;
            this.specificInstructionRecord.partNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.partNumber;
            this.specificInstructionRecord.partRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.partRevision;
            this.specificInstructionRecord.routeCode = this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode;
            this.specificInstructionRecord.routeNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.routeNumberOfRouteCode;
            if (!this.specificInstructionRecord.routeCode) {
                this.specificInstructionRecord.routeNumber = "";
            }
            if (!this.objectIsEmpty(this.domain.selectedStep)) {
                this.specificInstructionRecord.operationCode = this.domain.selectedStep.operationCode;
                this.specificInstructionRecord.stepOrder = this.domain.selectedStep.stepOrder;
                this.specificInstructionRecord.stepOrderSub = this.domain.selectedStep.stepOrderSub;
                this.domain.isDataModified = true;
            }
        }
        this.dateModified = "";
        if ( isForCopyHeader ) {
            this.specificInstructionRecord.stepOrder = this.originalSpecificInstruction.stepOrder;
            this.specificInstructionRecord.stepOrderSub = this.originalSpecificInstruction.stepOrderSub;
            this.specificInstructionRecord.routeCode = this.originalSpecificInstruction.routeCode;
            this.specificInstructionRecord.routeNumber = this.originalSpecificInstruction.routeNumber;
        } else if (initialValues) {
            this.specificInstructionRecord.stepOrder = (initialValues && initialValues.stepOrder) ? initialValues.stepOrder : null;
            this.specificInstructionRecord.stepOrderSub = (initialValues && initialValues.stepOrderSub) ? initialValues.stepOrderSub : null;
        } else if (isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) || this.domain.isSpecficInstructionAddToPlan == false) {
            this.specificInstructionRecord.stepOrder = this.specificInstructionRecord.stepOrder ? this.specificInstructionRecord.stepOrder : null;
            this.specificInstructionRecord.stepOrderSub = this.specificInstructionRecord.stepOrderSub ?
                this.specificInstructionRecord.stepOrderSub : null;
        }
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.isSpecificInstructionCommentUpdated = false;
        this.domain.isCreatingNewSpecificInstruction = true;
        this.domain.screenIsViewOnly = false;
        this.domain.isCopyHeaderDisable = true;
        this.originalRStatus = 'A';

        if (!isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) && this.domain.isSpecficInstructionAddToPlan == true) {
            this.domain.isDataModified = true;
            this.visibleAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrpViewable;
            this.visibleAttachmentSettings.businessUnit = this.specificInstructionRecord.businessUnit;
            if (!this.isInMfgPlanSpecificInstruction()) {
                // if adding to plan save instruction right away
                this.saveData();
            } else {
                this.checkForEditable();
            }
        } else {
            this.specificInstructionRecord.specificInstruction = "";
            this.isSpecificInstructionCommentUpdated = true;
            this.specificInstructionRecord.attachmentGrpViewable = 0;
            this.initAttachmentBars();
            // this.visibleAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrpViewable ;
           // this.specificInstructionRecord.recordChanged = "F";
            
            // $('.note-editable').attr('contenteditable', "true");
            // $('.note-editable').on('drop', (event) => {
            //     event.preventDefault();
            // });
            //$('#summernote').summernote('enable');
            //$('#summernote').summernote('focus');
            //this.summernoteDisabled = false;
            //this.ngxSummerNote.nativeElement.innerHTML = this.specificInstructionRecord.specificInstruction;
            //cleanInstructionEditor(this.elementRef);
            this.tinyMceEditor.editor.getBody().setAttribute('contenteditable', 'true');
            this.tinyMceEditor.editor.nodeChanged();
            cleanTinyMCEEditor(this.tinyMceEditor);
               
        }
        this.tinyMceContentEdited = false;
        this.tinyMceContent = this.tinyMceEditor.editor.getContent();
    }

    cancelChanges () {
        this.domain.currentSelectedSpecificInstructionRecord = lodash.cloneDeep( this.originalSpecificInstruction );
        this.initializeVariables();
        //this.domain.isDataModified = false;
        this.domain.isCreatingNewSpecificInstruction = false;
        this.domain.isSpecficInstructionAddToPlan = false;
        this.domain.isNew = false;
        if (this.isInMfgPlanSpecificInstruction()) {
            this.displaySpecInstHeader = false;
        }
        this.tinyMceContentEdited = false;
        this.tinyMceContent = this.tinyMceEditor.editor.getContent();
    }

    toggleSpecInstHeader() {
        this.displaySpecInstHeader = !this.displaySpecInstHeader;
    }

    deleteSpecificInstruction () {
        this.specificInstructionRecord = lodash.cloneDeep( this.specificInstructionRecord );
        this.specificInstructionRecord.RStatus = "I";
        this.domain.isDataModified = true;
        this.saveData();
    }

    shouldUpdateRecordChangeField() {
        return this.specificInstructionRecord
        && this.specificInstructionRecord.planRevision > 1
        && this.specificInstructionRecord.snSpecInstructionsPk > 0; // default value is false, so should not update record changed while creating new record
    }

    updateRecordChangedField() {
        if (this.shouldUpdateRecordChangeField()) {
            this.specificInstructionRecord.recordChanged = "T";
        }
    }

    async initializeVariables () {
        this.initAttachmentBars();
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = !this.canCreateSpecificInstruction();
        this.domain.deleteDisable = !this.canEditSpecInst();
        this.domain.isCopyHeaderDisable = false;
        this.domain.reactivateDisable = !this.canEditSpecInst() || this.domain.accessType != 'E';
        this.domain.auditTrailDisable = false;
        this.domain.isCreatingNewSpecificInstruction = false;
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord ? this.domain.currentSelectedSpecificInstructionRecord 
            : this.getDefaultEmptySpecificInstructionRecord();
        this.originalSpecificInstruction = lodash.cloneDeep( this.specificInstructionRecord );
        this.dateModified = this.specificInstructionRecord.dateModified ? this.angularDataService.dateToFrmtDateDetailedWithoutAmPm( this.specificInstructionRecord.dateModified ) : null;
        this.visibleAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrpViewable ? this.specificInstructionRecord.attachmentGrpViewable: 0;
        this.visibleAttachmentSettings.businessUnit = this.specificInstructionRecord.businessUnit ? this.specificInstructionRecord.businessUnit : null;
        this.specificInstructionAttachmentSettings.attachmentGrp = this.specificInstructionRecord.attachmentGrp ? this.specificInstructionRecord.attachmentGrp : 0;
        this.specificInstructionAttachmentSettings.businessUnit = this.specificInstructionRecord.businessUnit ? this.specificInstructionRecord.businessUnit : null;
        this.originalRStatus = !this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord) ? this.domain.currentSelectedSpecificInstructionRecord.RStatus : 'A';
        await this.checkIfTinyMceLoaded();
        this.checkForEditable();
        this.loadSpecificInstrucion();
        this.tinyMceContentEdited = false;
        this.tinyMceContent = this.tinyMceEditor.editor.getContent();
    }

    getDefaultEmptySpecificInstructionRecord() {
        return {
            specificInstruction: ""
        };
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


    checkForEditable () {
        this.domain.screenIsViewOnly = false;
        if ( !this.userData.menuAccessMap.SNfrmSnSpecInstruct218 && !this.userData.menuAccessMap.SFEfrmSnSpecInstruct828 ) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_SPECIFIC_INSTRUCTIONS;
            this.uiRouter.stateService.go( 'error', { "data": this.warningMessage } );
        } else {
            this.domain.screenIsViewOnly = this.specificInstructionRecord.RStatus == "I"
                || this.domain.accessType != 'E'
                || this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord)
                || isNullOrEmpty(this.domain.currentSelectedSpecificInstructionRecord.operationCode)
                || (this.domain.currentSelectedSpecificInstructionRecord.planNumber != null && !this.isFromMfgPlan && this.domain.currentSelectedSpecificInstructionRecord.planNumber > 0)
                || (this.isFromMfgPlan && this.domain.currentSelectedSpecificInstructionRecord.planNumber != this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber)
                || (this.isFromMfgPlan && this.userData.menuAccessMap.SFEfrmManufacturingPlan822 && this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E')
                || (this.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
                || !this.canEditSpecInst();
           // $('#specificInstructionsText').attr('contenteditable', !this.domain.screenIsViewOnly);
            this.domain.deleteDisable = this.domain.screenIsViewOnly;
            this.domain.recreateDisable = this.domain.accessType != 'E' || this.domain.screenIsViewOnly;
            this.domain.createNewDisable = !this.canCreateSpecificInstruction();
            this.domain.isCopyHeaderDisable = this.domain.accessType != 'E' || !this.specificInstructionRecord.operationCode || this.domain.screenIsViewOnly;
        }
        if (this.isInMfgPlanSpecificInstruction()) {
            let planApprovalStatus;
            let specificInstructionsPlanNumber;
            if (!this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord)) {
                planApprovalStatus = this.domain.currentSelectedSpecificInstructionRecord.planApprovalStatus;
                specificInstructionsPlanNumber = this.domain.currentSelectedSpecificInstructionRecord.planNumber;
            }
            let manufacturingPlansPlanNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            let condition = planApprovalStatus != 'NEW'
            || manufacturingPlansPlanNumber != specificInstructionsPlanNumber
            || this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus != 'A';
            this.domain.screenIsViewOnly = this.domain.screenIsViewOnly || condition;
        }
        this.visibleAttachmentSettings.isViewOnly = this.domain.screenIsViewOnly || this.domain.isSpecficInstructionAddToPlan || (this.specificInstructionRecord.businessUnit && this.specificInstructionRecord.businessUnit != this.userData.businessUnit);
        this.specificInstructionAttachmentSettings.isViewOnly = this.domain.screenIsViewOnly || this.domain.isSpecficInstructionAddToPlan || this.specificInstructionRecord.businessUnit != this.userData.businessUnit;
        if (this.domain.screenIsViewOnly || (this.specificInstructionRecord.businessUnit && this.specificInstructionRecord.businessUnit != this.userData.businessUnit)) {
            this.tinyMceEditor.editor.getBody().setAttribute('contenteditable', 'false');
            this.tinyMceEditor.editor.nodeChanged();
        } else {
            this.tinyMceEditor.editor.getBody().setAttribute('contenteditable', 'true');
            this.tinyMceEditor.editor.nodeChanged();
        }
        this.domain.isDataModified = false;
       
    }

    openAuditTrailModal () {
        if ( this.domain.currentSelectedSpecificInstructionRecord.specInstSn && this.domain.currentSelectedSpecificInstructionRecord.specInstSn > 0 ) {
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
            } );
            showModal("#specificInstructionAuditTrailWarningModal");
            let params = {
                "businessUnit":       this.domain.currentSelectedSpecificInstructionRecord.businessUnit,
                "specInstSn":         this.domain.currentSelectedSpecificInstructionRecord.specInstSn,
                "includeAllRevision": true
            };
            this.specificInstructionDetailsService.getSpecificInstructionAuditTrail( params ).subscribe( data =>{
                if ( data.message ) {
                    self.warningMessage = data.message;
                    showModal("#specificInstructionAuditTrailWarningModal");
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
        gridConfig.columns = self.specificInstructionDetailsService.getAuditTrailListGridColumns( self.vari[0] );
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
       
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = this.specificInstructionAuditListComponent.getGridInstance();

            if ( self.specificInstructionAuditTrailListGridData.length > 0 ) {
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.specificInstructionAuditTrailSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && ( lastSelectedRow == null || lodash.isEqual( lastSelectedRow, {} ) ) ) {
                    e.component.selectRowsByIndexes( [0] );
                    self.specificInstructionAuditTrailRowData = e.component.getSelectedRowsData()[0];
                    if ( self.specificInstructionAuditTrailRowData ) {
                        this.specificInstructionAuditTrailSelectedRecord = self.specificInstructionAuditTrailRowData;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeAuditTrailSelectedRow();
                }

                self.loadSpecificInstrucionForAuditTrail();

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );
                self.currentSpecificInstructionAuditTrailGridResults = self.mapSource.store()._array;
                if ( filter || sortOptions ) {
                    self.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self.currentSpecificInstructionAuditTrailGridResults = items;
                            if ( !self.auditTrailFirstLoad ) {
                                self.currentRecordIndex = 0;
                                self.specificInstructionAuditTrailSelectedRecord = self.currentSpecificInstructionAuditTrailGridResults[self.currentRecordIndex];
                                self.changeAuditTrailSelectedRow();
                            } else {
                                self.auditTrailFirstLoad = false;
                            }
                        } );
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.specificInstructionAuditTrailSelectedRecord = e.data;
                this.currentRecordIndex = this.currentSpecificInstructionAuditTrailGridResults.indexOf( e.data );
                this.auditTrailVisibleAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrpViewable;
                this.auditTrailVisibleAttachmentSettings.businessUnit = this.specificInstructionAuditTrailSelectedRecord.businessUnit;
                this.specificInstructionAuditTrailAttachmentSettings.attachmentGrp = this.specificInstructionAuditTrailSelectedRecord.attachmentGrp;
                this.specificInstructionAuditTrailAttachmentSettings.businessUnit = this.specificInstructionAuditTrailSelectedRecord.businessUnit;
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
            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                $log.info("params: ", params);
                this.specificInstructionDetailsService.getAllCustomElements(params).subscribe(data => {
                    $log.info("getAllCustomElements: ", data);
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        showModal("#operationCustomDataCaptureWarningModal");
                    } else {
                        if (data.elements && data.elements.length > 0) {
                            data.elements.forEach( (element:any, index) => {
                                if (!isNaN(element.elementId)) {
                                    element.elementId = -1 * element.elementId;
                                }  else {
                                    element.elementId = "-1" + element.elementId;
                                }
                                element.embeddedHtml = true;
                                element.isVisible = true;
                                element.isReadOnly = true;
                                element.updateElement = true;
                                element.isRequired = element.isRequired == 'T' ? true : false;
                                element.id = element.elementId;
                                element.isViewOnlyUser = true;
                                element.isRequiredCheckboxDisabled = true;
                                if (element.elementType === 'attachmentbarWithTextarea') {
                                    if (element.attachmentSettings && element.attachmentSettings.isViewOnly) {
                                        element.attachmentSettings.isViewOnly = true;
                                    } else {
                                        element.attachmentSettings = {
                                            "isViewOnly": true
                                        };
                                    }
                                }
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
                                    this.prepareTimeLapseEvent(data.elements[i], false, i);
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
                            data.elements.forEach(item => {
                                this.setAssetRecordSpecData(item);
                                this.setAssetRecordTypeElementLabel(item);
                            });
                            this.auditTrailCustomDataCaptureView = data.elements;
                            this.buildCustomDataElements(true);
                        }
                        this.domain.cancelDataModified(this);
                    }
                });
            }
        }
    }

    loadSpecificInstrucionForAuditTrail () {
        if ( this.specificInstructionAuditTrailSelectedRecord ) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.specificInstructionAuditTrailSelectedRecord.specInstMtsn,
                "businessUnit": this.specificInstructionAuditTrailSelectedRecord.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                this.specificInstructionDetailsService.getMemoText( specificInstrucionRequestDto )
                    .subscribe( data => {
                        let numberPattern = /id="\d+"/g;
                        let ids = data.memoHtml.match(numberPattern) || [];
                        for (let i = 0; i < ids.length; i++) {
                            let negativeId = ids[i].replace('="', '="-');
                            data.memoHtml = data.memoHtml.replace(ids[i], negativeId);
                        }
                        self.specificInstructionAuditTrailSelectedRecord.specificInstruction = data.memoHtml;
                        self.loadCustomElementForAuditTrial();
                    } );
            } else {
                self.specificInstructionAuditTrailSelectedRecord.specificInstruction = '';
            }
        }
    }

    changeAuditTrailSelectedRow () {
        let dataGrid = this.specificInstructionAuditListComponent.getGridInstance();
        dataGrid.selectRows( this.specificInstructionAuditTrailSelectedRecord, false );
    }
    initAttachmentBars() {
        this.visibleAttachmentSettings = {
            "isViewOnly":             false,
            "moduleType":             "SN",
            "canInsertAttachment":    true,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "",
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG" ],
            "invalidFileMessage":     this.getVariMessage("ONLY_FILES_WITH_FILE_EXTENSION_OF_PNG_GIF_JPG_JPEG_WMF_TIFF_ALLOWED"),
            "insertFileOnly":         true
        };
        this.specificInstructionAttachmentSettings = {
            "isViewOnly":              false,
            "moduleType":              "SN",
            "canInsertAttachment":     true,
            "maxAttachmentSize":       0,
            "allowProprietary":        false,
            "canShowProprietary":      false,
            "businessUnit":            "",
            "attachmentGrp":           0,
            "viewingDoc":              false,
            "excludeDocRev":           true,
            "requirePagesForPdfFiles": true,
            "additionalDmWhereUsedData": {},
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
            "viewingDoc":          false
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
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.setupAttachBars( this.specificInstructionAttachmentSettings );
        this.setupAttachBars( this.auditTrailVisibleAttachmentSettings );
        this.setupAttachBars( this.specificInstructionAuditTrailAttachmentSettings );
        this.domain.allAttachmentBarSettings = [
            this.visibleAttachmentSettings,
            this.specificInstructionAttachmentSettings
        ];
        this.domain.allAttachmentBarComponents = [this.visibleAttachement, this.specificInstructionAttachment];
    }

    saveVisibleAttachment ( attachmentGrp ) {
        this.domain.dataModified();
        this.specificInstructionRecord.attachmentGrpViewable = attachmentGrp;
        this.updateRecordChangedField();
    }

    saveSpecificInstructionVisibleAttachment ( attachmentGrp ) {
        this.domain.dataModified();
        this.specificInstructionRecord.attachmentGrp = attachmentGrp;
        this.updateRecordChangedField();
    }

    loadSpecificInstrucion(instruction?: any): Promise<void> {
        this.specificInstructionRecord.specificInstruction = "";
        instruction = instruction ? instruction : this.specificInstructionRecord; 
        if (instruction) {
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         instruction.specInstMtsn,
                "businessUnit": instruction.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                return firstValueFrom(this.specificInstructionDetailsService.getMemoText( specificInstrucionRequestDto ))
                    .then( data => {
                        this.isSpecificInstructionCommentUpdated = false;
                        data.memoHtml = this.removeDeleteButtonFromSpecInst(data.memoHtml);
                        this.firstLoad = true;
                        //cleanInstructionEditor(this.elementRef);
                        this.specificInstructionRecord.specificInstruction = '';
                        this.partitionedHtmlStringsAndSpanIds = divideHtmlStringIntoSegmentsBySpan(data.memoHtml);
                        this.domain.cancelDataModified(this);
                        cleanTinyMCEEditor(this.tinyMceEditor);
                        return this.loadElements(instruction);
                    } );
            } else {
                //cleanInstructionEditor(this.elementRef);
                cleanTinyMCEEditor(this.tinyMceEditor);
                this.specificInstructionRecord.specificInstruction = '';
                this.domain.cancelDataModified(this);
            }
            if (this.domain.screenIsViewOnly || (this.specificInstructionRecord.businessUnit && this.specificInstructionRecord.businessUnit != this.userData.businessUnit)) {
                // $('.note-editable').attr('contenteditable', "false");
                //     this.summernoteDisabled = true;
                //     $('#summernote').summernote('disable');
                // this.enableSummerNoteFullScreenButton();
                this.tinyMceEditor.editor.getBody().setAttribute('contenteditable', 'false');
                this.tinyMceEditor.editor.nodeChanged();
            } else {
                // $('.note-editable').attr('contenteditable', "true");
                // $('.note-editable').on('drop', (event) => {
                //     event.preventDefault();
                // });
                // $('#summernote').summernote('enable');
                // this.summernoteDisabled = false;
                this.tinyMceEditor.editor.getBody().setAttribute('contenteditable', 'true');
                this.tinyMceEditor.editor.nodeChanged();
            }
            this.domain.isDataModified = false;
        
        }
    }

    updateSpecificInstructionText () {
        if (!this.domain.screenIsViewOnly) {
            this.domain.dataModified();
            this.isSpecificInstructionCommentUpdated = true;
        }
    }

    saveData () {
        if ( this.specificInstructionRecord && this.specificInstructionRecord.operationCode ) {
            if ( this.domain.isDataModified || this.domain.isNew ) {
                let elementSpecs = this.updateRecordsToElementsRelation();
                let params = {};
                if (!isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) && this.domain.isSpecficInstructionAddToPlan == true) {
                    params =  {
                        "snSpecificInstruction":              this.domain.currentSelectedSpecificInstructionRecord,
                        "isSpecificInstructionDetailUpdated": true,
                        "businessUnit":                       this.userData.businessUnit,
                        "isFromManufacturingPlan":            true,
                        "mfgPlanBusinessUnit":                this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit,
                    };
                } else {
                    if (this.isSpecificInstructionCommentUpdated) {
                        this.updateRecordChangedField();
                    }
                    params = {
                        "isSpecificInstructionDetailUpdated":  true,
                        "isSpecificInstructionCommentUpdated": this.isSpecificInstructionCommentUpdated,
                        "specificInstructionCommentText":      this.updateHtml5ToSave(),
                        "snSpecificInstruction":               this.specificInstructionRecord
                    };
                }
                if (this.specificInstructionRecord.workOrder && this.specificInstructionRecord.workOrder != 'N/A' && this.specificInstructionRecord.snSpecInstructionsPk == 0) {
                    this.angularDataService.addMRUEntry('workOrderMRU', this.specificInstructionRecord.workOrder);
                }
                if (this.specificInstructionRecord.partNumber && this.specificInstructionRecord.snSpecInstructionsPk == 0) {
                    this.angularDataService.addMRUEntry('partNumberMRU', this.specificInstructionRecord.partNumber);
                }
                this.specificInstructionDetailsService.saveOrUpdateSpecificInstructionData( params ).subscribe( data =>{
                    if ( data.message == "DUPLICATE_ACTIVE_SPECIFIC_INSTRUCTION" ) {
                        this.warningMessage = this.vari[0][data.message];
                        showModal("#specificInstructionDetailsWarningModal");
                    } else if ( data.message == "NO_DATA_CHANGES" ) {
                        this.domain.isDataModified = false;
                        this.domain.isNew = false;
                        this.domain.saveDataDisable = true;
                        console.log( "NO DATA CHANGES" );
                    } else if ( data.message ) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal("#specificInstructionDetailsWarningModal");
                    } else {
                        if (this.isInMfgPlanSpecificInstruction() && (this.domain.isCreatingNewSpecificInstruction == true || this.domain.isSpecficInstructionAddToPlan == true)) {
                            this.domain.dispatchEvent("HIDE_HEADER");
                        }
                        this.domain.isCreatingNewSpecificInstruction = false;
                        this.domain.isDataModified = false;
                        this.domain.isNew = false;
                        this.domain.saveDataDisable = true;
                        this.domain.auditTrailDisable = false;
                        this.domain.isCopyHeaderDisable = true;
                        data.snSpecificInstruction.specificInstruction = lodash.cloneDeep(this.specificInstructionRecord.specificInstruction);
                        this.specificInstructionRecord = data.snSpecificInstruction;
                        if (this.currentInstOpPk) {
                            this.specificInstructionRecord.goperationPk = this.currentInstOpPk;
                        }
                        this.dateModified = this.specificInstructionRecord.dateModified ? this.angularDataService.dateToFrmtDateDetailedWithoutAmPm( this.specificInstructionRecord.dateModified ) : null;
                        this.saveUpdateElementsRelation(elementSpecs);
                        this.updateSpecificInstructionGridData ();
                        this.domain.currentSelectedSpecificInstructionRecord = this.specificInstructionRecord;
                        this.domain.currentRecordIndex = this.domain.currentSpecificInstructionGridResults.findIndex(item => item.snSpecInstructionsPk === this.specificInstructionRecord.snSpecInstructionsPk);
                        this.originalSpecificInstruction = lodash.cloneDeep( this.specificInstructionRecord );
                        //this.loadSpecificInstrucion();
                        this.checkForEditable();
                        this.domain.isSpecficInstructionAddToPlan = false;
                        this.isSpecificInstructionCommentUpdated = false;
                        this.domain.cancelDataModified(this);
                        this.updateDmWhereUsedList();
                        this.tinyMceContentEdited = false;
                        this.tinyMceContent = this.tinyMceEditor.editor.getContent();
                    }
                } );
            }
        } else {
            this.warningMessage = this.vari[0].ENTER_OPERATION_CODE;
            showModal("#specificInstructionDetailsWarningModal");
        }
    }

    updateRecordsToElementsRelation() {
        var elements = this.tinyMceEditor.editor.getBody().getElementsByClassName("customElement");
        let elementIds:any[] = [];
        let elementList:any[] = [];
        for (var i = 0; i < elements.length; i++) {
            let elementId = Number(this.getElementIdFromID(elements[i].id));
            if (elementIds.indexOf(elementId) === -1 && elementId != 0) {
                elementIds.push(elementId);
                var elts = this.customDataCaptureView.filter(x => x.elementId  == elementId);
                elts.forEach(element => {
                    let elementSpecData:any = {};
                    elementSpecData.elementId = elementId;
                    let containerElement = this.tinyMceEditor.editor.dom.get(elementId.toString());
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
                    if (element.elementType == "recordAsset" && this.segmentRecord.assetInputType != "undefined" &&  element.assetInputType != "undefined") {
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
        return id && isNaN(id) ? id.substring(7) : id;
    }

    updateHtml5ToSave() {
        let saveHtml:any = "";
        //saveHtml = angular.copy(this.specificInstructionRecord.specificInstruction);
        // saveHtml = $('#summernote').summernote('code');
        //let editorElement = getSummernoteEditorHtmlElement(this.elementRef);
        let editorElement = getTinyMCEEditorHtmlElement(this.tinyMceEditor.editor);
        saveHtml = this.getInstructionHtmlAfterRemovingSpecInstDataSegmentTag(editorElement);
        let elements = editorElement.getElementsByClassName("customElement");
        let redundantElementIds = [];
        for (var i = 0; i < elements.length; i++) {
            let id = this.getElementIdFromID(elements[i].id);
            if (id != 0) {
                saveHtml = saveHtml.replace( elements[i].innerHTML, "" );
                if(removeSpanElementIfRedundant(saveHtml, id, redundantElementIds, this.customDataCaptureView)) {
                    redundantElementIds.push(id);
                    continue;
                }
                // remove all divs that is outside of the element span
                let wrapped = $("<div>" + saveHtml + "</div>");
                wrapped.find('div.atchbar').remove();
                wrapped.find('div#cdc-' + elements[i].id).remove();
                wrapped.find('div#tle-' + elements[i].id).remove();
                saveHtml  = wrapped.html();
            }
        }
        // remove comment tags from the html string
        saveHtml = saveHtml.replace(/<!--.*?-->/g, "");
        // remove unnecesary white spaces between the tags
        saveHtml = saveHtml.replace(/>[\s]*(&|<)/g, ">$1");
        saveHtml = this.removeDeleteButtonFromSpecInst(saveHtml);
        // Remove invalid dotted border space holder
        while (saveHtml.includes('<span style="padding-top:12px"')) {
            //only a single span with the custom element id will be saved in db
            // all other html elements need to be cleared before saving, they will be added on runtime while rendering the instructon
            let startIdx = saveHtml.indexOf('<span style="padding-top:12px"');
            //closing tags of tipquai
            let closingString = "</tip-qa-ui></span></span></span></span>";
            let endIdx = saveHtml.substring(startIdx).indexOf(closingString);
            saveHtml = saveHtml.replace(saveHtml.substring(startIdx, startIdx + endIdx + closingString.length), "");
        }
        saveHtml = this.removeBogusElementsFromContent(saveHtml);
        return saveHtml;
     }

     removeBogusElementsFromContent(content: string): string {
        // Create a temporary DOM element to manipulate the content
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = content;
      
        // Select all elements with the data-mce-bogus attribute
        const bogusElements = tempDiv.querySelectorAll('[data-mce-bogus]');
      
        // Loop through the elements and remove them along with their parent <p> tag
        bogusElements.forEach((element) => {
          const parentParagraph = element.closest('p');
          if (parentParagraph) {
            parentParagraph.remove();
          } else {
            element.remove();
          }
        });
      
        // Return the modified content as a string
        return tempDiv.innerHTML;
      }
      

    saveUpdateElementsRelation(elementSpecs) {
        let operationTimeLapseDataList:any[] = [];
        let params = {
            "enableDataCapture": true,
            "moduleFk":          this.specificInstructionRecord.snSpecInstructionsPk,
            "moduleRev":         this.specificInstructionRecord.specInstRev,
            "moduleName":        "SNS",
            "loginId":           this.userData.loginId,
            "elementSpecData":   elementSpecs,
            "screenName":        "specificInstructions",
            "businessUnit":      this.userData.businessUnit
        };
        this.specificInstructionDetailsService.updateRecordsToElementsRelation( params ).subscribe( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                showModal("#specificInstructionDetailsWarningModal");
            } else {
                for ( let i = 0; i < this.customDataCaptureView.length; i++ ) {
                    if ( this.customDataCaptureView[i].elementType === 'timeLapseEvent' ) {
                        let operationTimeLapseData:any[] = [];
                        operationTimeLapseData = this.getOperationTimeLapseDataList(this.customDataCaptureView[i]);
                        if ( operationTimeLapseData && operationTimeLapseData.length > 0 ) {
                            operationTimeLapseDataList = operationTimeLapseDataList.concat(operationTimeLapseData);
                        }
                    }
                }
                let params = {
                    "operationCode": this.specificInstructionRecord.operationCode,
                    "planNumber":    this.specificInstructionRecord.planNumber,
                    "planRevision":  this.specificInstructionRecord.planRevision,
                    "businessUnit":  this.userData.businessUnit
                };
                this.angularDataService.getOperationCodeByPlanAndOperation(params).pipe(map(response => response.body )).subscribe(data1 => {
                    if (data1.message) {
                        this.warningMessage = this.getVariMessage(data1.message);
                        showModal("#specificInstructionDetailsWarningModal");
                    } else {
                        if ( operationTimeLapseDataList && operationTimeLapseDataList.length > 0 ) {
                            this.saveTimeLapseEventChanges(operationTimeLapseDataList).then( timLapseData => {
                                this.domain.saveDataDisable = true;
                                if (data.operationUpdated) {
                                    this.updateOperationRevisionForTemplates(data1.gOperation);
                                }
                            });
                        } else {
                            if (data.operationUpdated) {
                                this.updateOperationRevisionForTemplates(data1.gOperation);
                            }
                        }

                        console.log("saved elements");
                    }
                });
            }
        } );
    }

    saveTimeLapseEventChanges (operationTimeLapseDataList) {
        let params = {
            "timeLapseEventData": operationTimeLapseDataList
        };
        
        return firstValueFrom(this.angularDataService.saveOperationTimeLapseData(params).pipe(map(response => response.body ))).then(data => {
            $log.info('routingList: ', data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal("#generalRoutingOpWarningModal");
            } else {
                return data;
            }
        });
    }

    convertToRouteTemplateFromPlan(plan) {
        if (plan) {
            return {
                ...plan,
                "routeNumber": plan.routeNumberOfRouteCode
            };
        }
        return plan;
    }

    updateOperationRevisionForTemplates(operationRecord) {
        if (this.isFromMfgPlan && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber == operationRecord.planNumber
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision == operationRecord.planRevision) {
            if (this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode) {
                let params = {
                    "routeCodeTemplateList": [ this.convertToRouteTemplateFromPlan(this.mdManufacturingPlanDomain.currentSelectedRecord) ],
                    "operationRecord":       operationRecord
                };
                this.angularDataService.updateRouteCodeTemplateList( params ).pipe(map(response => response.body )).subscribe( data =>{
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
            this.operationUpdateFormComponent.showOperationUpdateFormWarningModal();
           // openOperationUpdateForm(this, formParams);
        }
    }

    getOperationTimeLapseDataList (customDataCaptureView) {
        if ( customDataCaptureView.isDataModified ) {
            this.isDataModified = true;
        }
        let operationTimeLapseDataList:any[] = [];
        let attributes = customDataCaptureView.attributes;
        for (let i = 0; i < attributes.length; i++) {
            let operationTimeLapseObj = {
                "gOperationPk":              this.specificInstructionRecord.goperationPk,
                "gUiElementPk":              customDataCaptureView.guiElementsPk,
                "dataSegmentPk":             attributes[i].guiElementsPk,
                "operationCodeCollectionPk": attributes[i].operationCodeCollectionPk,
                "stepOrder":                 attributes[i].stepOrder,
                "subStepOrder":              attributes[i].subStepOrder,
                "opCodeRevision":            this.customRecordRev,
                "modulePk":                  this.specificInstructionRecord.snSpecInstructionsPk
            };
            operationTimeLapseDataList.push(operationTimeLapseObj);
        }
        return operationTimeLapseDataList;
    }

    async loadElements(instruction?: any): Promise<void> {
        instruction = instruction ? instruction : this.specificInstructionRecord;
        this.originalTimeLapseEvents = [];
        this.customRecordRev = null;
        this.customDataCaptureView = [];
        let params = {
            "moduleFk":   instruction.snSpecInstructionsPk,
            "moduleRev":  instruction.specInstRev,
            "moduleName": "SNS",
            "screenName": "specificInstructions"
        };
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            $log.info("params: ", params);
            const data = await firstValueFrom(this.specificInstructionDetailsService.getAllCustomElements(params));//.then(data => {
                $log.info("getAllCustomElements: ", data);
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    showModal("#operationCustomDataCaptureWarningModal");
                } else {
                    if (data.customRecordDetail) {
                        this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.enableCustomDataCapture = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.dateModified = data.customRecordDetail.dateModified;
                        this.whoModified = data.customRecordDetail.whoModified;
                        this.customRecordRev = data.customRecordDetail.revision;
                    }
                    if (data.elements && data.elements.length > 0) {
                        data.elements.forEach( (element, index) => {
                            element.embeddedHtml = true;
                            element.isVisible = true;
                            element.isReadOnly = true;
                            element.updateElement = true;
                            element.isRequired = element.isRequired == 'T' ? true : false;
                            element.id = element.elementId; //TODO: Chinmoy
                            element.isViewOnlyUser = this.domain.screenIsViewOnly;
                            element.isRequiredCheckboxDisabled = this.domain.screenIsViewOnly;
                            if (element.elementType === 'attachmentbarWithTextarea') {
                                if (element.attachmentSettings && element.attachmentSettings.isViewOnly) {
                                    element.attachmentSettings.isViewOnly = this.domain.screenIsViewOnly || element.attachmentSettings.isViewOnly;
                                } else {
                                    element.attachmentSettings = {
                                        "isViewOnly": this.domain.screenIsViewOnly
                                    };
                                }
                            }
                            // if (element.elementType === 'timeLapseEvent') {
                            //     this.prepareTimeLapseEvent(element, false, index);
                            // }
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
                                await this.prepareTimeLapseEvent(data.elements[i], false, i);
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
                        data.elements.forEach(item => {
                            this.setAssetRecordSpecData(item);
                            this.setAssetRecordTypeElementLabel(item);
                        });
                        this.customDataCaptureView = data.elements;
                        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureView);
                    }
                    this.buildCustomDataElements(false);
                    this.domain.cancelDataModified(this);
                    setTimeout(() => {
                        this.tinymceFirstLoad = true;
                        //this.tinyMceEditor.editor.fire('blur');
                        //this.tinyMceEditor.editor.fire('change');
                        this.tinyMceEditor.editor.save();
                        //this.tinymceFirstLoad = true;
                        //this.tinyMceEditor.editor.fire('change');
                        this.tinyMceEditor.editor.setDirty(false);
                        this.tinyMceContentT = this.tinyMceEditor.editor.getContent();
                    }, 100);
                }
            //});
        }
    }

    getFillElements(isAuditTrail) {
        let fillElements:any = [];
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
        //| filter:{elementId:${fillElementId}}
        //| filter:{id:'${fillElementId}'}:true
        let html = "";
        let customElements = null;
        if (isAuditTrail) {
             html = `<span style="padding-top:12px"><span *ngFor="let element of auditTrailCustomDataCaptureView"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" [hidden]="true" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" (click)="deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tip-qa-ui [element]="element" [lang]="vari[0]"></tip-qa-ui>${this.extraElementArguments()}</span></span></span></span><br>`;
             if (isNaN(fillElementId)) {
                 html = `<span style="padding-top:12px"><span *ngFor="let element of auditTrailCustomDataCaptureView"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" [hidden]="true" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" (click)="deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tip-qa-ui [element]="element" [lang]="vari[0]"></tip-qa-ui>${this.extraElementArguments()}</span></span></span></span><br>`;
             }
        } else {
            if(isNaN(fillElementId)) {
                customElements = this.customDataCaptureView.filter(element => element.id == fillElementId);
            } else {
                customElements = this.customDataCaptureView.filter(element => element.elementId == fillElementId);
            }

            let parentSummernoteEditorElement = getSummernoteEditorHtmlElement(this.elementRef);
            // When the component loads for the first time, the elementRef property doesn't contain the reference to the summerNote element.
            // In these types of cases we would use the jQuery and directly access the 'note-editable' class of the summerNote Element.
            if(!parentSummernoteEditorElement) {
                parentSummernoteEditorElement = $('.note-editable')[0];
            }
            addSingleCustomElementToEditor(parentSummernoteEditorElement, customElements, fillElementId, true, this.angularDataService, this.renderer, this, "specificInstructions", "#" , this.tinyMceEditor.editor);
            //  html = `<span style="padding-top:12px"><span *ngFor="let element of customDataCaptureView"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" [hidden]="screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" (click)="deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tip-qa-ui [element]="element" [lang]="vari[0]"></tip-qa-ui>${this.extraElementArguments()}</span></span></span></span><br>`;
            //  if (isNaN(fillElementId)) {
            //      html = `<span style="padding-top:12px"><span *ngFor="let element of customDataCaptureView"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" [hidden]="screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" (click)="deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class ="row"><span class="col-md-12"><tip-qa-ui [element]="element" [lang]="vari[0]"></tip-qa-ui>${this.extraElementArguments()}</span></span></span></span><br>`;
            //  }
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
                removeDataSegmentElementFromEditor(element.id, this.renderer, this.tinyMceEditor.editor);
                return;
            }
            elementIdMap.set(elemId, element.id);
            //preparing for paint all the segments freshly
            removeDataSegmentElementFromEditor(element.id, this.renderer, this.tinyMceEditor.editor);
        })

        let parentSummernoteEditorElement = cleanInstructionEditor(this.elementRef);
        cleanTinyMCEEditor(this.tinyMceEditor);
        addElementsToEditor(parentSummernoteEditorElement, this.customDataCaptureView, this.angularDataService, this.renderer, this, "specificInstructions", this.partitionedHtmlStringsAndSpanIds.instructionStringsPartionedBySpan, this.partitionedHtmlStringsAndSpanIds.customElementSpanIds, this.tinyMceEditor.editor);
        this.domain.cancelDataModified(this);
    }

    updateSpecificInstructionGridData () {
        if ( this.specificInstructionRecord.specInstRev > 1 ) {
            if ( this.domain.specificInstructionGridData && this.domain.specificInstructionGridData.length > 0 ) {
                let rowIndex = this.domain.specificInstructionGridData.findIndex(rec => rec.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk);
                if ( rowIndex > -1 ) {
                    if ( this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                        this.domain.specificInstructionGridData[rowIndex] = this.specificInstructionRecord;
                    } else {
                        this.domain.specificInstructionGridData.splice( rowIndex, 1 );
                    }
                } else if ( this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                    this.domain.specificInstructionGridData.push(this.specificInstructionRecord);
                }
            } else if ( this.domain.specificInstructionGridData && this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                this.domain.specificInstructionGridData.push(this.specificInstructionRecord);
            }
            if ( this.domain.currentSpecificInstructionGridResults && this.domain.currentSpecificInstructionGridResults.length > 0 ) {
                let rowIndex = this.domain.currentSpecificInstructionGridResults.findIndex(rec => rec.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord.snSpecInstructionsPk);
                if ( rowIndex > -1 ) {
                    if ( this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                        this.domain.currentSpecificInstructionGridResults[rowIndex] = this.specificInstructionRecord;
                    } else {
                        this.domain.currentSpecificInstructionGridResults.splice( rowIndex, 1 );
                    }
                } else if ( this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                    this.domain.currentSpecificInstructionGridResults.push(this.specificInstructionRecord);
                }
            } else if ( this.domain.currentSpecificInstructionGridResults && this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                this.domain.currentSpecificInstructionGridResults.push(this.specificInstructionRecord);
            }

            if ( this.specificInstructionRecord.RStatus == 'I' && this.originalRStatus == 'A') {
                this.domain.currentSelectedSpecificInstructionRecord = {};
                this.specificInstructionRecord = this.getDefaultEmptySpecificInstructionRecord();
                if (this.isInMfgPlanSpecificInstruction()) {
                    this.uiRouter.stateService.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist');
                } else {
                    this.uiRouter.stateService.go('app.codemaintenance.specificinstruction.specificinstructionlist');
                }
            } else if ( this.specificInstructionRecord.RStatus == 'A' && this.originalRStatus == 'I') {
                this.domain.currentSelectedSpecificInstructionRecord = {};
                this.specificInstructionRecord = this.getDefaultEmptySpecificInstructionRecord();
                this.uiRouter.stateService.go( this.urlNavigateToList );
            }
        } else {
            if ( this.specificInstructionRecord.RStatus == this.originalRStatus ) {
                this.domain.specificInstructionGridData.push(this.specificInstructionRecord);
                this.domain.currentSpecificInstructionGridResults.push(this.specificInstructionRecord);
            } else if (!isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan) && this.domain.isSpecficInstructionAddToPlan == true) {
                this.domain.specificInstructionGridData.push(this.specificInstructionRecord);
                this.domain.currentSpecificInstructionGridResults.push(this.specificInstructionRecord);
            }
        }
    }
    

    getSnSetUp () {
        this.specificInstructionDetailsService.getSnSetup().subscribe( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                showModal("#specificInstructionDetailsWarningModal");
            } else {
                this.domain.snSetupObj = data.snSetup;
            }
        } );
    }

    warningModalClickOk () {
        if ( this.domain.isCreatingNewSpecificInstruction && this.vari[0].ENTER_OPERATION_CODE == this.warningMessage ) {
            $( "#operationCodeField" ).focus();
        }
        if (this.domain.isCreatingNewSpecificInstruction && this.vari[0].PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING == this.warningMessage) {
            $("#specificInstructionRouteCodeTextField").focus();
        }
    }

    addDataSegment() {
        this.dataSegmentFindFormComponent.loadComponent()
        .then(element => {
            let findFormParams = {
                "appliesTo": "OPERATION"
            };
            element.showFindForm(findFormParams, false, true, true, false);
        });
    }

    openAssetFamilyFindForm () {
        //marker
      //  this.assetFamilyFindFormComponent.showFindForm();
        this.assetFamilyFindFormComponent.loadComponent().then(component=>{
            component.showFindForm();
        });
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
       // angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.updateAssetValueInGrid(selectedRows[0].toolFamily);
        }
    }

    openAssetNumberFindForm() {
        //angular.element( '#assetNumberQuery' ).modal( 'show' );
       // this.assetNumberFindFormComponent.showFindForm();
        this.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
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

    assetPromptClickOk() {
        if (this.domain.recordAssetGroupsGridData.some(item => isNullOrEmpty(item.assetValue))) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ADD_MISSING_ASSET_INFO"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        hideModal("#assetTypeDataSegmentModal");
       
        let newElementToAdd = lodash.cloneDeep(this.assetSegmentRecordToAdd);
        newElementToAdd.attributes = JSON.stringify(this.segmentRecord);
        this.prepareElementToDisplay(newElementToAdd);
        this.createHtml(newElementToAdd);
       
    }

    setAssetRecordTypeElementLabel(elementToView) {
        if (elementToView.elementType === 'recordAsset') {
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

    setAssetRecordSpecData(elementToView) {
        if (elementToView.elementType === 'recordAsset') {
            let spec = '';
            let elementAttributes = JSON.parse(elementToView.attributes);
            let elementSpecData = elementToView.elementSpecData ? JSON.parse(elementToView.elementSpecData) : {};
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

    dataSegmentFindFormGridClickOK(row) {
        if (this.isDuplicateDataSegment(row[0])) {
            this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_SPECIFIC_INSTRUCTION"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let self = this;
        //this.setFocusAtCursorPosition();
        let newElementToAdd = lodash.cloneDeep( row[0] );
        if (newElementToAdd.elementType === 'recordAsset') {
            this.processRecordAssetGroupInfo(newElementToAdd);
            if (this.segmentRecord != "undefined") {
                let showAssetTypeDataSegmentModal = this.domain.recordAssetGroupsGridData.some(item => isNullOrEmpty(item.assetValue));
                if (showAssetTypeDataSegmentModal) {
                    this.setAssetSegmentPromptInputLabel();
                    showModal("#assetTypeDataSegmentModal");
                    this.domain.dataModified();
                    return;
                }
            }
        }
        if (newElementToAdd.elementType === 'timeLapseEvent') {
            this.prepareTimeLapseEvent(newElementToAdd, true);
            // For other data segments, this flag is turned on from creatHtml function
            this.isSpecificInstructionCommentUpdated = true;    
        } else {
            this.prepareElementToDisplay(newElementToAdd);
            self.createHtml(newElementToAdd);
        }
        this.domain.dataModified();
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
        elementToView.updateElement = true;
        elementToView.isReadOnly = true;
        elementToView.isViewOnlyUser = this.domain.screenIsViewOnly;
        elementToView.isRequiredCheckboxDisabled = this.domain.screenIsViewOnly;
        elementToView.dataSource = {} //dummy dataSource to avoid console error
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
        if (elementToView.elementType === 'customDataCalculation') {
            if (elementToView.customGrid) {
                this.customDataCalcGridData[elementToView.elementId] = elementToView.customGrid;
            } else {
                this.customDataCalcGridData[elementToView.elementId] = [];
            }
        }
    }

    createHtml(elementToView) {
        let self = this;
        let allowAdd = true;
        var fillElements = document.getElementsByClassName("customElement");
        for (var n = 0; n < fillElements.length; n++) {
            if (this.getElementIdFromID(fillElements[n].id) != 0 && fillElements[n].id == elementToView.id) {
                let correspondingElemInCustomArray = this.customDataCaptureView.find(elem => elem.elementId == elementToView.id);
                if (correspondingElemInCustomArray) {
                    allowAdd = false;
                } else {
                    removeDataSegmentElementFromEditor(elementToView.id, this.renderer, this.tinyMceEditor.editor);
                }
            }
        }
        if (allowAdd) {
            //| filter:{id:'${elementToView.id}'}:true
            //| filter:{elementId:${elementToView.elementId}}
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
            addSingleCustomElementToEditor(parentSummernoteEditorElement, customElements, elementToView.id, true, this.angularDataService, this.renderer, this, "specificInstructions", "#", this.tinyMceEditor.editor);
            this.isSpecificInstructionCommentUpdated = true;
        } else {
            this.warningMessage = this.vari[0].DUPLICATE_CUSTOM_ELEMENT_ADDED;
            showModal("#specificInstructionDetailsWarningModal");
        }
    }

    extraElementArguments() {
        let string = `
        <div id="cdc-{{element.id}}" class="equal-margin" *ngIf="element.elementType == 'customDataCalculation' && element.updateElement">
            <div class="scheduler-border"  [hidden]="false">
                <div class="row margin-btn-rows" [hidden]="false">
                    <div class = "col-md-6">
                        <label > {{vari[0].CUSTOM_DATA_CALCULATION}} </label>
                    </div>
                    <div class = "col-md-3">
                        <input type="checkbox" [disabled]="screenIsViewOnly" [(ngModel)]="element.isRequired" />
		                <label>{{vari[0].REQUIRED}}</label>
                    </div>
                    <div class='col-xs-12' >
                        <tip-grid #customDataCalcGridComponent
                            [gridContainer]="customDataCalcGridContainer"
                            [gridconfig]="customDataCalcGridConfig"
                            [stateGenericName]="customDataCalcGridGenericName"
                            [results]="customDataCalcGridData[element.elementId]"
                            [lang]= "vari[0]"
                            >
                        </tip-grid>
                    </div>
                </div>
            </div>
        </div>
        <div id="tle-{{element.id}}" class="equal-margin" *ngIf="element.elementType == 'timeLapseEvent' && element.updateElement">
            <div class="scheduler-border"  [hidden]="false">
                <div class="row margin-btn-rows" [hidden]="false">
                    <div class='col-xs-6 text-left'>
                        <div class="col-sm-4 col-xs-4"><label style="font-size: large;">{{vari[0].TIME_LAPSE_EVENT}}</label></div>
                        <div class="col-sm-8 col-xs-8"><input type="text" class="form-control" [(ngModel)]="element.label" readonly/></div>
                    </div>
                    <div class='col-xs-12 margin-btn-rows'>
                        <tip-grid #timeLapseEventListGridComponent
                            [gridContainer]= "element.timeLapseEventListGridConainer" 
                            [gridConfig]= "element.timeLapseEventListGridConfig" 
                            [results]= "element.attributes" 
                            [stateGenericName]= "element.timeLapseEventListGenericName"
                            [lang]= "vari[0]"
                            >
                        </tip-grid>
                    </div>
                </div>
            </div>
        </div>`;
        return string;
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
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
        
        if(this.domain.currentSelectedSpecificInstructionRecord && this.domain.currentSelectedSpecificInstructionRecord.length > 0) {
            this.selectOperationStepBasedOnSelectedInstructionRecord();
        }
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer);
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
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

        if (this.opCodeCustomDataCalcGridHelper) {
            gridConfig.stateStoring = this.opCodeCustomDataCalcGridHelper.initGridStateStoring();
            gridConfig.toolbar = this.opCodeCustomDataCalcGridHelper.getToolBarConfig(gridConfig.columns);
        }
        
        return gridConfig;
    }

    cancelTimeLapseEventChanges (timeLapseDataSegmentPK) {
        let originalTimeLapseDataSegment = this.originalTimeLapseEvents.find(x => x.guiElementsPk === timeLapseDataSegmentPK);

        for ( var i = 0;i < this.customDataCaptureView.length;i++ ) {
            if (this.customDataCaptureView[i].guiElementsPk === timeLapseDataSegmentPK) {
                this.customDataCaptureView[i].attributes = lodash.cloneDeep(originalTimeLapseDataSegment.attributes);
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

    getCustomDataCalcGridColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn>  = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["IDENTIFIER"]
            },
            {
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing": true,
                "caption":      lang["DISPLAY_ORDER"]
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang["FINAL"],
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
                "caption":   lang["VALUE_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang["RETRIEVAL_METHOD"],
                "lookup":    {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang["DEVICE_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMin',
                "caption":   lang["TOLERANCE_MIN"]
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMax',
                "caption":   lang["TOLERANCE_MAX"]
            },
            {
                "alignment": 'center',
                "dataField": 'formula',
                "caption":   lang["FORMULA"]
            }
        ];
        return columns;
    }
    //marker
    async getDataSegments(gUiElementsPkList: any[]):  Promise<any[]>{
        if (gUiElementsPkList && gUiElementsPkList.length > 0) {
            let params = {
                "businessUnit":        this.userData.businessUnit,
                "customElementPkList": gUiElementsPkList
            };
            const result = await firstValueFrom(this.angularDataService.getCustomElementsByPkList(params));
            const data = result.body;
            let dataSegmentListGridData: any[] = [];
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#specificInstructionDetailsWarningModal");
            } else {
                dataSegmentListGridData = data.elements;
            }
            return dataSegmentListGridData;
        } else {
            return Promise.resolve([]);
        }
    }

    getOperationCodes() {
        let params:any = {
            "businessUnit":  this.userData.businessUnit,
            "operationCode": this.specificInstructionRecord.operationCode
        };

        // get plan related op codes
        if (!this.objectIsEmpty(this.mdManufacturingPlanDomain)
            && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            params.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            params.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
        }
        //marker
        return firstValueFrom(this.angularDataService.getSpecInstOperationInfo(params).pipe(map(response => response.body ))).then(data => {
            $log.info('routingList: ', data);
            let temp:any[] = [];
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal("#specificInstructionDetailsWarningModal");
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

    async prepareTimeLapseEvent (timeLapseEvent, isNew, index?) {
        timeLapseEvent.attributes = JSON.parse(timeLapseEvent.attributes);
        let dataSegments:any[] = [];
        this.timeLapseEventListData = [];
        this.operationCodes = [];

        let gUiElementsPkList = [];
        if (timeLapseEvent.attributes && timeLapseEvent.attributes.length > 0) {
            gUiElementsPkList = timeLapseEvent.attributes.map(element => element.elementsPk);
        }

        const data = await this.getDataSegments(gUiElementsPkList);//.then( data => {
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
                    segment.operationCodeCollectionPk = i > 0 ? this.specificInstructionRecord.goperationPk : null;
                    segment.attributes = typeof segment.attributes == 'string' ? JSON.parse(segment.attributes) : segment.attributes;
                    dataSegments.push(segment);
                }
            }

            if (dataSegments.length) {
                const data = await this.getOperationCodes();//.then( data => {
                    this.operationCodeCollections = data;

                    if (this.currentInstOperation) {
                        this.specificInstructionRecord.goperationPk = this.currentInstOperation.goperationPk;
                    }

                    if (dataSegments.length > 1) {
                        //TWJ-3121: Last time lapse row should have the current operation code
                        dataSegments[dataSegments.length - 1].operationCodeCollectionPk = this.specificInstructionRecord.goperationPk;
                    }

                    timeLapseEvent.attributes = dataSegments;
                    timeLapseEvent.id = timeLapseEvent.elementId;

                    if ( isNew ) {
                        //clear custom data capture view if there is any junk data for same element id
                        let existingSameTimeLapseElment = this.customDataCaptureView && this.customDataCaptureView.length > 0
                            ? this.customDataCaptureView.find(elem => elem.id == timeLapseEvent.id) : null;
                        if (existingSameTimeLapseElment) {
                            let idx = this.customDataCaptureView.indexOf(existingSameTimeLapseElment);
                            this.customDataCaptureView.splice(idx, 1, timeLapseEvent);
                        }
                        this.prepareTimeLapseGridConfig(timeLapseEvent);
                        this.prepareElementToDisplay( timeLapseEvent );
                        this.createHtml(timeLapseEvent);
                        this.isDataModified = true;
                        //this.customDataCaptureView.push( timeLapseEvent );
                        
                    } else {
                        const data = await this.getOperationTimeLapseData(this.specificInstructionRecord.goperationPk, timeLapseEvent.guiElementsPk, this.specificInstructionRecord.snSpecInstructionsPk);//.then(data=>{
                            let attributes = timeLapseEvent.attributes;

                            data.sort((a, b) => a.operationTimeLapseDataPk > b.operationTimeLapseDataPk ? -1 : 1);

                            for (let i = 0; i < attributes.length; i++) {
                                let segment = data.find(x => x.dataSegmentPk === attributes[i].guiElementsPk && (isNullOrEmpty(x.modulePk) || x.modulePk == this.specificInstructionRecord.snSpecInstructionsPk));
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
                        //});
                    }
                //});
            }
        //});
    }
    //marker
    getOperationTimeLapseData(gOperationPk, gUiElementPk, specInstPk) {
        let params:any = {
            "gOperationPk": gOperationPk,
            "gUiElementPk": gUiElementPk,
            "modulePk":     specInstPk,
            "businessUnit": this.userData.businessUnit
        };

        if (!this.objectIsEmpty(this.mdManufacturingPlanDomain)
            && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            //To update time lapse rows' operation code collection pk with cloned operations' pk
            params.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            params.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
        }
        //marker
        return firstValueFrom(this.angularDataService.getOperationTimeLapseData(params).pipe(map(response => response.body ))).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal("#generalRoutingOpWarningModal");
            } else {
                return data.timeLapseEventData;
            }
        });
    }

    prepareTimeLapseGridConfig(timeLapseEvent) {
        this.originalTimeLapseEvents.push( lodash.cloneDeep(timeLapseEvent) );
        timeLapseEvent.timeLapseEventListGridConainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        timeLapseEvent.timeLapseEventListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GENERIC_NAME;
        timeLapseEvent.timeLapseEventListGridConfig = this.getTimeLapseEventListGridConfig(timeLapseEvent);
    }

    getTimeLapseEventListGridConfig(selectedRow) {
        let gridConfig = GridComponent.getGridDefaultConfig(selectedRow.timeLapseEventListGridConainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.specificInstructionDetailsService.getTimeLapseEventListColumns(this.vari[0], this.domain.screenIsViewOnly);
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        gridConfig.editing = {
            "mode":          'cell',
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

        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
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

        gridConfig.onEditorPreparing = (e) => {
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
                        //$('#summernote').summernote('insertText', '');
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
            console.log(e);
            selectedRow.isDataModified = true;
            this.isDataModified = true;
        };

        gridConfig['height'] = 180;
        return gridConfig;
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.checkGoingToStateToSaveModifiedData(transitionInfo) && (this.domain.isDataModified || this.domain.isCreatingNewSpecificInstruction)) {
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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


    getRecordAssetGroupsGridColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn>  =  [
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
                "cellTemplate": () => {
                        if (!this.domain.screenIsViewOnly) {
                            if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetNumber') {
                                return 'assetNumberViewTemplate';
                            } else if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetFamily') {
                                return 'assetFamilyViewTemplate';
                            }
                        }
                    },
                    "editCellTemplate": () => {
                        if (!this.domain.screenIsViewOnly) {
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
    //latest marker
    getRecordAssetGroupsGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.recordAssetGroupsGridContainer);
        gridConfig.columns = this.getRecordAssetGroupsGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'results',
            'editing.allowUpdating': '!screenIsViewOnly'
        };
        gridConfig['editing'] =  { "mode": 'cell',  };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            
        };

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
        let params:any = {
            "businessUnit": this.userData.businessUnit,
            "elementType":  "recordAsset"
        };
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            params.assetNumber = assetValue;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            params.assetFamily = assetValue;
        }
        //marker
        this.angularDataService.validateAssetNumberOrFamily(params).pipe(map(response => response.body )).subscribe(data => {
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
        let subElements:any[] = [];
        if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
            let groupNames:any[] = [];
            let groupsToShow:any[] = [];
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
                if (this.segmentRecord.assetInputType == 'assetNumber') {
                    label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
                } else if (this.segmentRecord.assetInputType == 'assetFamily') {
                    label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
                }
                elem.label = label.replace('%1%', groupsToShow[i].groupName ? groupsToShow[i].groupName : '');
                elem.id = elementToView.id + '-' + i;
                subElements.push(elem);
            }
        } else if (this.segmentRecord.assetInputType == 'undefined') {
            let elem = lodash.cloneDeep(elementToView);
            elem.required = this.segmentRecord.required == 'T';
            subElements.push(elem);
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
            datagrid.selectRowsByIndexes(this.selectedRecordAssetRowIndex);
        }
    }

    deleteElement ( element ) {
        this.messageDialogBoxService.show(this.getVariMessage("CONFIRM_CUSTOM_ELEMENT_DELETE"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let toBeDeletedElems = this.customDataCaptureView.filter(elem => elem.elementId === element.elementId);
                    toBeDeletedElems.forEach(elem => {
                        this.customDataCaptureView.splice(this.customDataCaptureView.indexOf(elem), 1);
                        removeDataSegmentElementFromEditor(elem.id, this.renderer, this.tinyMceEditor.editor);
                    });
                    let tempTimeLapseEvents = this.originalTimeLapseEvents.filter(x => x.elementId === element.elementId);
                    tempTimeLapseEvents.forEach(tempTimeLapseEvent => {
                        this.originalTimeLapseEvents.splice( this.originalTimeLapseEvents.indexOf(tempTimeLapseEvent), 1 );
                    });
                    this.domain.dataModified();
                }
            });
    }

    // setFocusAtCursorPosition() {
    //     $('#summernote').summernote('editor.saveRange');
    //     $('#summernote').summernote('editor.restoreRange');
    //     $('#summernote').summernote('editor.focus');
    // }

    // enableSummerNoteFullScreenButton() {
    //     $('.btn-fullscreen').attr('disabled', "false");
    //     $('.btn-fullscreen').removeClass('disabled');
    // }

    canEditOrDeleteSpecificInstruction(){
        if(this.domain.screenIsViewOnly || this.domain.isSpecficInstructionAddToPlan || this.specificInstructionRecord.businessUnit != this.userData.businessUnit)
        {
            return false;
        }else{
            return true;
        }
    }

    updateDmWhereUsedList(): void {
        this.specificInstructionAttachment.settings.prevAttachGrp = this.specificInstructionAttachment.settings.attachmentGrp;
        this.specificInstructionAttachment.settings.attachmentGrp = this.specificInstructionRecord.attachmentGrp;
        this.specificInstructionAttachment.settings.planNumber = this.specificInstructionRecord.planNumber;
        this.specificInstructionAttachment.settings.planRevision = this.specificInstructionRecord.planRevision;
        this.specificInstructionAttachment.settings.operationCode = this.specificInstructionRecord.operationCode;
        this.specificInstructionAttachment.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.specificInstructionRecord.partNumber,
            null, "Instruction", this.specificInstructionRecord.specInstSn);
        TipAttachmentBarComponent.updateDmWhereUsedList([this.specificInstructionAttachment]);
    }

    getInstructionHtmlAfterRemovingSpecInstDataSegmentTag(editorElement) {
        let editorElementCopy = $(editorElement).clone(true);
        if ($(editorElementCopy).find('spec-inst-with-ds-element').length > 0) {
            $(editorElementCopy).find('spec-inst-with-ds-element').remove();
        }
        $(editorElementCopy).removeClass('specInstWithDataSegments');
        return editorElementCopy[0].innerHTML;
    }

    removeDuplicateCustomElement() {
        //let editorElement = getSummernoteEditorHtmlElement(this.elementRef);
        let editorElement = getTinyMCEEditorHtmlElement(this.tinyMceEditor.editor);
        const idMap = new Map();
        let allElements = editorElement.getElementsByClassName("customElement");
        if (allElements.length > 0) {
            for (let element of allElements) {
                const id = element.id;
                if (id) {
                  if (idMap.has(id) && !isNullOrUndefined(element.parentNode)) {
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
//apiKey='oklggx5pyrd9y5d8i62epif3035tfpldnamztaypc6le770x'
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
            setup: (editor) => {
                editor.on('change', (event) => {
                    let cc = this.tinyMceEditor.editor.getContent();
                    console.log('a: ',cc);
                    console.log('a: ',this.tinyMceContentT);
                    if (this.tinymceFirstLoad) {
                       this.tinymceFirstLoad = false;
                    } else {
                        this.updateSpecificInstructionText();
                        this.removeDuplicateCustomElement();
                    }
                    // if (this.tinyMceContentEdited) {
                    //     this.removeDuplicateCustomElement();
                    // } else {
                    //     let editorContent = this.tinyMceEditor.editor.getContent();
                    //     if (this.tinyMceContent != editorContent) {
                    //         this.updateSpecificInstructionText();
                    //         this.removeDuplicateCustomElement();
                    //         this.tinyMceContentEdited = true;
                    //     }
                    // }
                });
                editor.on('click', (event) => {
                    if (event.target.type === 'checkbox') {
                        setTimeout(() => {
                            const checkboxElement = event.target;

                            checkboxElement.checked = !checkboxElement.checked;
                            checkboxElement.dispatchEvent(new Event('change'));
                        }, 300);
                        this.updateSpecificInstructionText();
                    }
                });
                editor.on('focus', (editor) => {
                    console.log('Editor focused!');
                    // if (editor.getContent() === '') {
                    //     editor.setContent(''); // This ensures no <p> tag is added
                    // }
                });
            },
            init_instance_callback: (editor) => {
                this.tinyMceLoaded = true;
            },
            content_style: 'body { padding: 10px; font-family: "Open Sans", sans-serif;}'
        };
        return editorConfig;
    }
}   


