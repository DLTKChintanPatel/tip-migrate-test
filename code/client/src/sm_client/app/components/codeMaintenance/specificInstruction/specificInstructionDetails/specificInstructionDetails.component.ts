// LINT_TAG 7DD95730B84715445B042AF002DEB20B113B4F80441990B7ADD2892361D0402C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewChecked, Component, ElementRef, OnDestroy, OnInit, Renderer2, TemplateRef, ViewChild, viewChild, signal, effect, ChangeDetectionStrategy } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SpecificInstructionDetailsService } from './specificInstructionDetails.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PartitionedHtmlStringsAndSpanIds, SpecificInstructionDomain } from '../specificInstruction.domain';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { isNullOrEmpty, isObjectNullOrEmpty, objectIsEmpty } from '../../../../utils/objectUtils';
import { addElementsToEditor, addSingleCustomElementToEditor, cleanTinyMCEEditor, divideHtmlStringIntoSegmentsBySpan, hideModal, removeDataSegmentElementFromEditor, removeSpanElementIfRedundant, showModal, getTinyMCEEditorHtmlElement, addElementsToAuditTrail, shouldRemoveSpanElementIfRedundant } from '../../../../utils/htmlComponentUtils';
import { map } from 'rxjs/operators';
import { uiLayoutUtils } from '../../../../utils/uiLayoutUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { firstValueFrom } from '../../../../utils/observableUtils';
import { TipOperationUpdateFormComponent } from 'src/sm_client/app/components/common/tipOperationUpdateForm/tipOperationUpdateForm.component';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { AssetFamilyFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SpecificInstructionCommonController } from '../specificInstructionCommon.controller';
import { LazyLoadedChildHelper } from '../../../../sharedTools/LazyLoadedChildHelper';
import { SpecificInstructionListService } from '../specificInstructionList/specificInstructionList.service';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { EditorComponent } from '@tinymce/tinymce-angular';
import { getDefaultTinyMCEEditorConfig } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { SfeTipQaUiElement } from '../../../shopFloorExecution/shopFloorExecution.types';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'specific-instruction-details',
    templateUrl: './specificInstructionDetails.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipOperationUpdateFormComponent,
        DataSegmentFindFormComponent,
        AssetFamilyFindFormComponent,
        AssetNumberFindFormComponent,
        EditorComponent
    ]
})
export class SpecificInstructionDetailsComponent extends SpecificInstructionCommonController implements OnInit, OnDestroy, AfterViewChecked {
    specificInstructionDetailsService: SpecificInstructionDetailsService;
    specificInstructionListService: SpecificInstructionListService;
    inputObj: any;
    angularDataService: AngularDataService;
    domain: SpecificInstructionDomain;
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    customDataCaptureView: any[];
    customElementData = signal<any>({});
    buildElementsList = signal<any>({});
    originalTimeLapseEvents = signal<any[]>([]);
    displaySpecInstHeader = signal<boolean>(true);
    stateParams: any;
    navigationService: NavigationService;
    recordAssetGroupsGridContainer: string;
    recordAssetGroupsGridConfig: any;
    expanded = signal<boolean>(false);
    htmlEditor = signal<any>(null);
    messageDialogBoxService: MessageDialogBoxService;
    specificInstructionRecord: any = {};
    firstLoad = signal<boolean>(true);
    originalSpecificInstruction = signal<any>(null);
    dateModified = signal<any>(null);
    isSpecificInstructionCommentUpdated = signal<boolean>(false);
    originalRStatus = signal<string>('');
    readonly refreshDataSource = signal<number>(0);
    private loadSpecificInstrucionGeneration = 0;
    visibleAttachmentSettings: any = null;
    specificInstructionAttachmentSettings: any = null;
    specificInstructionAuditTrailListGridContainer: string;
    specificInstructionAuditTrailListGenericName: string;
    specificInstructionAuditTrailListGridData = signal<any[]>([]);
    specificInstructionAuditTrailListGridCanEdit = signal<boolean>(false);
    specificInstructionAuditTrailSelectedRecord = signal<any>({});
    currentSpecificInstructionAuditTrailGridResults = signal<any[]>([]);
    qyeryButton = signal<boolean>(false);
    auditTrailFirstLoad = signal<boolean>(false);
    specificInstructionAuditTrailListGridConfig = signal<any>(null);
    currentRecordIndex = signal<number>(0);
    auditTrailVisibleAttachmentSettings: any = null;
    specificInstructionAuditTrailAttachmentSettings: any = null;
    customDataCalcGridData = signal<any>(null);
    warningMessage = signal<string>('');
    auditTrailCustomDataCaptureView = signal<SfeTipQaUiElement[]>([]);
    segmentRecord = signal<any>(null);
    currentInstOpPk = signal<any>(null);
    isDataModified = signal<boolean>(false);
    customRecordRev = signal<any>(null);
    enableCustomDataCaptureOriginal = signal<boolean>(false);
    enableCustomDataCapture = signal<boolean>(false);
    whoModified = signal<string | undefined>(undefined);
    assetTypePromtLabel = signal<any>(null);
    assetTypePromtHeader = signal<any>(null);
    assetTypeLabel = signal<string>('');
    assetSegmentRecordToAdd = signal<any>(null);
    customDataCalcGridContainer: string;
    customDataCalcGridGenericName: string;
    customDataCalcGridConfig: any;
    retrievalMethods: { method: string; }[];
    operationCodeCollections = signal<any>(null);
    currentInstOperation = signal<any>(null);
    selectedRecordAssetRowIndex = signal<any>(null);
    specificInstructionAuditListHelper: GridHelper;
    opCodeCustomDataCalcGridHelper: GridHelper;
    customDataCalcGridInstance = signal<any>(null);
    timeLapseEventListData = signal<any[]>([]);
    operationCodes = signal<any[]>([]);
    renderer: Renderer2;
    opCodeCustomDataCalcGridLoaded = signal<boolean>(false);
    tinyMceConfig = signal<any>(null);
    elementRef: ElementRef;
    partitionedHtmlStringsAndSpanIds = signal<PartitionedHtmlStringsAndSpanIds | null>(null);
    tinyMceLoaded = signal<boolean>(false);
    tinymceFirstLoad: boolean = true;
    isAuditTrailGridContentReady = signal<boolean>(false);
    isAuditTrailScreen = signal<boolean>(false);
    segmentLabelEditValue: string;
    private _segmentLabelEditElementId: number;

    @ViewChild('visibleAttachement') visibleAttachement: TipAttachmentBarComponent;
    @ViewChild('specificInstructionAttachment') specificInstructionAttachment: TipAttachmentBarComponent;
    specificInstructionAuditListComponent = viewChild<GridComponent>('specificInstructionAuditListComponent');
    customDataCalcGridComponent = viewChild<GridComponent>('customDataCalcGridComponent');
    operationUpdateFormComponent = viewChild(TipOperationUpdateFormComponent);
    dataSegmentFindFormComponent = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    dataSegmentFindFormChild = viewChild(DataSegmentFindFormComponent);

    assetFamilyFindFormComponent = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    assetFamilyFindFormChild = viewChild(AssetFamilyFindFormComponent);

    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormChild = viewChild(AssetNumberFindFormComponent);

    timeLapseEventListGridComponent = viewChild<GridComponent>('timeLapseEventListGridComponent');
    recordAssetGroupsGridComponent = viewChild<GridComponent>('recordAssetGroupsGridComponent');
    extraElementArgumentsTemplate = viewChild<TemplateRef<any>>('extraElementArgumentsTemplate');
    containerRef = viewChild.required<ElementRef>('container');
    @ViewChild('auditTrailVisibleAttachment') auditTrailVisibleAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('specificInstructionAuditTrailAttachment') specificInstructionAuditTrailAttachmentComponent: TipAttachmentBarComponent;
    tinyMceEditor = viewChild<EditorComponent>('tinyMceEditor');

    // @ViewChild('visibleAttachment') visibleAttachmentComponent: TipAttachmentBarComponent;
    // @ViewChild('specificInstructionAttachment') specificInstructionAttachmentComponent: TipAttachmentBarComponent;

constructor(specificInstructionDetailsService: SpecificInstructionDetailsService, specificInstructionListService: SpecificInstructionListService, angularDataService: AngularDataService, specificInstructionDomain: SpecificInstructionDomain, mdManufacturingPlanDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService, navigationService: NavigationService, renderer : Renderer2, elementRef: ElementRef, private sanitizer: DomSanitizer, public notificationService: NotificationService, router: Router) {
        super("specificinstructiondetails", angularDataService,  specificInstructionDomain, navigationService, tipSharedService, mdManufacturingPlanDomain, specificInstructionListService, notificationService, router);
        super.activate();
        let self = this;
        this.specificInstructionDetailsService = specificInstructionDetailsService;
        this.specificInstructionListService = specificInstructionListService;
        this.domain = specificInstructionDomain;
        this.angularDataService = angularDataService;
        this.domain.reactivateDisable.set(false);
        this.domain.screenIsViewOnly.set(false);
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        this.navigationService = navigationService;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.renderer = renderer;
        this.visibleAttachmentSettings = {};
        this.specificInstructionAttachmentSettings = {};

        this.getSnSetUp ();

        this.customDataCaptureView = [];
        this.elementRef = elementRef;
        this.customDataCalcGridContainer = "opCodeCustomDataCalcGridContainer";
        this.customDataCalcGridGenericName = "opCodeCustomDataCalcGridGenericName";
        this.stateParams = this.navigationService.getCurrentParams();
        this.tinyMceLoaded.set(false);
        this.tinyMceConfig.set(getDefaultTinyMCEEditorConfig(this, false));
        this.tinymceFirstLoad = true;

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
            if (self.domain?.currentSelectedSpecificInstructionRecord()?.specInstSn) {
                self.checkAndSubscribeToLock(self.domain.currentSelectedSpecificInstructionRecord().specInstSn);
            }
            this.domain.screenIsViewOnly.set(false);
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
            if (self.domain.showCurrentOperationSelected() == false) {
                this.navigateWithReload('/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionlist', {});
            }
        });

        this.subscribeToEventQueueService(this.domain, "MANUFACTURING_PLAN_RECORD_CHANGED", () => {
            this.performPostNavigationOperationOnMfgPlan(self);
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.domain.screenIsViewOnly.set(true);
            self.checkForEditable();
        });

        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.performPostNavigationOperationOnMfgPlan(self);
            this.initAttachmentBars();
            this.getSpecificInstructionForPlan("Details", this);
            this.domain.dispatchEvent('SUBSCRIBE_PLAN_UPDATE');
        });

        // Connect viewChild signals to LazyLoadedChildHelper
        effect(() => {
            const dataSegmentComponent = this.dataSegmentFindFormChild();
            if (dataSegmentComponent) {
                this.dataSegmentFindFormComponent.componentSetter(dataSegmentComponent);
            }
        });

        effect(() => {
            const assetFamilyComponent = this.assetFamilyFindFormChild();
            if (assetFamilyComponent) {
                this.assetFamilyFindFormComponent.componentSetter(assetFamilyComponent);
            }
        });

        effect(() => {
            const assetNumberComponent = this.assetNumberFindFormChild();
            if (assetNumberComponent) {
                this.assetNumberFindFormComponent.componentSetter(assetNumberComponent);
            }
        });

        this.recordAssetGroupsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER;
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
    }

    ngOnDestroy(): void {
        this.clearLockStateAndUnsubscribe();
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.stateParams = this.navigationService.getCurrentParams();
        if (this.isInMfgPlanSpecificInstruction()) {
            if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
            } else {
                this.domain.goToFormViewWithSingleInst.set(false);
            }
        } else if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("/app/codemaintenance/specificinstruction")) {
            this.domain.clearDomain();
            this.displaySpecInstHeader.set(false);
        }

        if (this.stateParams && this.stateParams.invokeCreateNew) {
            this.createNewSpecificInstruction(false, this.stateParams.initialValues ? this.stateParams.initialValues : {});
        }
        this.opCodeCustomDataCalcGridLoaded.set(false);
        this.inputObj = {
            type: "input",
            lable: "text field",
        }
        this.initializeCustomVariable();
    }

    ngAfterViewInit(): void {
        this.initAttachmentBars();
        this.specificInstructionAuditListHelper = new GridHelper(this.angularDataService, this.specificInstructionAuditTrailListGridContainer, this.specificInstructionAuditTrailListGenericName, this.specificInstructionAuditListComponent()?.getGridInstance());
        if (this.domain.createNewRecord()) {
            this.domain.createNewRecord.set(false);
            this.createNewSpecificInstruction();
        } else if (!objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord()) && this.domain.currentSelectedSpecificInstructionRecord().specInstSn) {
            // Only initialize if there's a valid selected record with specInstSn
            this.getAndInitializeRecord();
        } else {
            // Initialize empty specific instruction form when no record is selected
            this.initializeVariables();
        }
    }

    ngAfterViewChecked(): void {
        if(!this.opCodeCustomDataCalcGridLoaded() && !lodash.isEmpty(this.customDataCalcGridComponent())) {
            this.opCodeCustomDataCalcGridLoaded.set(true);
            this.opCodeCustomDataCalcGridHelper = new GridHelper(this.angularDataService, this.customDataCalcGridContainer, this.customDataCalcGridGenericName, this.customDataCalcGridComponent()?.getGridInstance());
            this.initializeCustomVariable();
        }
    }

    performPostNavigationOperationOnMfgPlan(self: SpecificInstructionDetailsComponent) {
        self.domain.reloadOpSteps.set(true);
        self.domain.operationStepsLoaded.set(false);
        self.getOperationStepsOfRoutingUnderMFGPlan();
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
        this.expanded.set(this.expanded() ? false : true);
        if (this.expanded()) {
            this.htmlEditor()?.option('height', '1000px');
        } else {
            this.htmlEditor()?.option('height', '350px');
        }
    }

    openReactivateConfirmModal() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().SPECIFIC_INSTRUCTION);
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
        this.domain.currentSelectedSpecificInstructionRecord.update(r => ({ ...(r || {}), RStatus: "A" }));
        this.domain.isDataModified.set(true);
        this.saveData();
    }

    async createNewSpecificInstruction ( isForCopyHeader?, initialValues? ) {
        await this.checkIfTinyMceLoaded();
        if (this.isInMfgPlanSpecificInstruction()) {
            this.displaySpecInstHeader.set(true);
        }
        this.domain.isNew.set(true);
        this.originalSpecificInstruction.set(this.domain.currentSelectedSpecificInstructionRecord());
        this.domain.currentSelectedSpecificInstructionRecord.set({
            "specificInstruction": ""
        });
        this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord();
        this.customDataCaptureView = [];
        if (this.isFromMfgPlan()
            && !isNullOrEmpty(this.mdManufacturingPlanDomain)
            && !isNullOrEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber != null) {
            this.specificInstructionRecord.planApprovalStatus = "NEW";
        } else {
            this.specificInstructionRecord.planApprovalStatus = "APPROVED";
        }
        this.specificInstructionRecord.snSpecInstructionsPk = 0;
        this.specificInstructionRecord.partNumber = isForCopyHeader ? this.originalSpecificInstruction()?.partNumber : ((initialValues && initialValues.partNumber) ? initialValues.partNumber : "");
        this.specificInstructionRecord.operationCode = isForCopyHeader ? this.originalSpecificInstruction()?.operationCode : ((initialValues && initialValues.operationCode) ? initialValues.operationCode : ((this.domain && this.domain.operationCodeToUse()) ? this.domain.operationCodeToUse() : ""));
        this.specificInstructionRecord.RStatus = "A";
        this.specificInstructionRecord.businessUnit = this.userData.businessUnit;
        this.specificInstructionRecord.routeCode = null;
        this.specificInstructionRecord.workOrder = isForCopyHeader ? this.originalSpecificInstruction()?.workOrder : ((initialValues && initialValues.workOrder) ? initialValues.workOrder : this.isFromMfgPlan() ? this.domain.snSetupObj().substWorkOrder : "");
        this.specificInstructionRecord.partRevision = isForCopyHeader ? this.originalSpecificInstruction()?.partRevision : ((initialValues && initialValues.partRevision) ? initialValues.partRevision : this.domain.snSetupObj().substPartRevSpecInst);
        this.specificInstructionRecord.specInstRev = 1;
        this.specificInstructionRecord.whoModified = this.userData.loginId;
        this.specificInstructionRecord.routeCode = null;
        this.specificInstructionRecord.routeNumber = null;
        this.domain.isDataModified.set(false);
        if (this.isFromMfgPlan()
            && !isNullOrEmpty(this.mdManufacturingPlanDomain)
            && !isNullOrEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            if (!isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan()) && this.domain.isSpecficInstructionAddToPlan() == true) {
                this.domain.currentSelectedSpecificInstructionRecord.set(lodash.cloneDeep(this.originalSpecificInstruction()));
                this.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord();
                this.loadSpecificInstrucion(lodash.cloneDeep(this.specificInstructionRecord)).then(() => this.dataModified());
                this.specificInstructionRecord.planApprovalStatus = "NEW";
                this.specificInstructionRecord.planningApprovalType = this.mdManufacturingPlanDomain.currentSelectedRecord.planningApprovalType;
                this.specificInstructionRecord.workOrder = this.domain.snSetupObj().substWorkOrder;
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
            if (!objectIsEmpty(this.domain.selectedStep())) {
                this.specificInstructionRecord.operationCode = this.domain.selectedStep().operationCode;
                this.specificInstructionRecord.stepOrder = this.domain.selectedStep().stepOrder;
                this.specificInstructionRecord.stepOrderSub = this.domain.selectedStep().stepOrderSub;
                this.domain.isDataModified.set(true);
            }
        }
        this.dateModified.set("");
        if ( isForCopyHeader ) {
            this.specificInstructionRecord.stepOrder = this.originalSpecificInstruction()?.stepOrder;
            this.specificInstructionRecord.stepOrderSub = this.originalSpecificInstruction()?.stepOrderSub;
            this.specificInstructionRecord.routeCode = this.originalSpecificInstruction()?.routeCode;
            this.specificInstructionRecord.routeNumber = this.originalSpecificInstruction()?.routeNumber;
        } else if (initialValues) {
            this.specificInstructionRecord.stepOrder = (initialValues && initialValues.stepOrder) ? initialValues.stepOrder : null;
            this.specificInstructionRecord.stepOrderSub = (initialValues && initialValues.stepOrderSub) ? initialValues.stepOrderSub : null;
        } else if (isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan()) || this.domain.isSpecficInstructionAddToPlan() == false) {
            this.specificInstructionRecord.stepOrder = this.specificInstructionRecord.stepOrder ? this.specificInstructionRecord.stepOrder : null;
            this.specificInstructionRecord.stepOrderSub = this.specificInstructionRecord.stepOrderSub ?
                this.specificInstructionRecord.stepOrderSub : null;
        }
        this.domain.saveDataDisable.set(false);
        this.domain.deleteDisable.set(true);
        this.domain.createNewDisable.set(true);
        this.isSpecificInstructionCommentUpdated.set(false);
        this.domain.isCreatingNewSpecificInstruction.set(true);
        this.domain.screenIsViewOnly.set(false);
        this.domain.isCopyHeaderDisable.set(true);
        this.domain.auditTrailDisable.set(true);
        this.originalRStatus.set('A');

        if (!isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan()) && this.domain.isSpecficInstructionAddToPlan() == true) {
            this.domain.isDataModified.set(true);
            if (this.visibleAttachmentSettings) {
                this.visibleAttachmentSettings = {
                    ...this.visibleAttachmentSettings,
                    attachmentGrp: this.specificInstructionRecord.attachmentGrpViewable,
                    businessUnit: this.specificInstructionRecord.businessUnit,
                };
                this.refreshDataSource.update(v => v + 1);
            }
            if (!this.isInMfgPlanSpecificInstruction()) {
                // if adding to plan save instruction right away
                this.saveData();
            } else {
                this.checkForEditable();
            }
        } else {
            this.specificInstructionRecord.specificInstruction = "";
            this.isSpecificInstructionCommentUpdated.set(true);
            this.specificInstructionRecord.attachmentGrpViewable = 0;
            this.initAttachmentBars();
            setTimeout(() => {
                this.tinyMceEditor()?.editor.getBody()?.setAttribute('contenteditable', 'true');
                this.tinyMceEditor()?.editor.nodeChanged();
            }, 300)
            cleanTinyMCEEditor(this.tinyMceEditor());

        }
    }

    cancelChanges () {
        this.domain.currentSelectedSpecificInstructionRecord.set(lodash.cloneDeep( this.originalSpecificInstruction() ));
        this.initializeVariables();
        //this.domain.isDataModified.set(false);
        this.domain.isCreatingNewSpecificInstruction.set(false);
        this.domain.isSpecficInstructionAddToPlan.set(false);
        this.domain.isNew.set(false);
        if (this.isInMfgPlanSpecificInstruction()) {
            this.displaySpecInstHeader.set(false);
        }
        if(this.specificInstructionRecord?.specInstSn) {
            this.unlockRecord(this.specificInstructionRecord.specInstSn, this.domain)
        }
    }

    toggleSpecInstHeader() {
        this.displaySpecInstHeader.set(!this.displaySpecInstHeader());
    }

    deleteSpecificInstruction () {
        this.specificInstructionRecord = lodash.cloneDeep( this.specificInstructionRecord );
        this.specificInstructionRecord.RStatus = "I";
        this.domain.currentSelectedSpecificInstructionRecord.update(r => ({ ...(r || {}), RStatus: "I" }));
        this.domain.isDataModified.set(true);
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
        this.domain.saveDataDisable.set(true);
        this.domain.createNewDisable.set(!this.canCreateSpecificInstruction());
        this.domain.deleteDisable.set(!this.canEditSpecInst());
        this.domain.isCopyHeaderDisable.set(false);
        this.domain.reactivateDisable.set(!this.canEditSpecInst() || this.domain.accessType() != 'E');
        this.domain.isCreatingNewSpecificInstruction.set(false);
        this.specificInstructionRecord = !objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord()) ?
                                                        this.domain.currentSelectedSpecificInstructionRecord() :
                                                        this.getDefaultEmptySpecificInstructionRecord();
        this.domain.auditTrailDisable.set(!(this.specificInstructionRecord.snSpecInstructionsPk > 0));
        this.originalSpecificInstruction.set(lodash.cloneDeep( this.specificInstructionRecord ));
        this.dateModified.set(this.specificInstructionRecord.dateModified ? this.angularDataService.dateToFrmtDateDetailedWithoutAmPm( this.specificInstructionRecord.dateModified ) : null);
        if (this.visibleAttachmentSettings) {
            this.visibleAttachmentSettings = {
                ...this.visibleAttachmentSettings,
                attachmentGrp: this.specificInstructionRecord.attachmentGrpViewable ? this.specificInstructionRecord.attachmentGrpViewable : 0,
                businessUnit: this.specificInstructionRecord.businessUnit ? this.specificInstructionRecord.businessUnit : null,
            };
        }
        if (this.specificInstructionAttachmentSettings) {
            this.specificInstructionAttachmentSettings = {
                ...this.specificInstructionAttachmentSettings,
                attachmentGrp: this.specificInstructionRecord.attachmentGrp ? this.specificInstructionRecord.attachmentGrp : 0,
                businessUnit: this.specificInstructionRecord.businessUnit ? this.specificInstructionRecord.businessUnit : null,
            };
        }
        this.refreshDataSource.update(v => v + 1);
        this.originalRStatus.set(!this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord()) ? this.domain.currentSelectedSpecificInstructionRecord().RStatus : 'A');
        await this.checkIfTinyMceLoaded();
        this.checkForEditable();
        this.loadSpecificInstrucion().then(() =>{
            if (this.domain.screenIsViewOnly() || (this.specificInstructionRecord.businessUnit && this.specificInstructionRecord.businessUnit != this.userData.businessUnit)) {
                setTimeout(() => {
                    this.tinyMceEditor()?.editor?.getBody()?.setAttribute('contenteditable', 'false');
                    this.tinyMceEditor()?.editor?.nodeChanged();
                }, 300)
            } else {
                setTimeout(() => {
                    this.tinyMceEditor()?.editor?.getBody()?.setAttribute('contenteditable', 'true');
                    this.tinyMceEditor()?.editor?.nodeChanged();
                }, 300)
            }
        });
    }

    getDefaultEmptySpecificInstructionRecord() {
        return {
            specificInstruction: ""
        };
    }

    checkIfTinyMceLoaded(): Promise<boolean> {
        if(!this.tinyMceLoaded() && this.isInMfgPlanSpecificInstruction()) {
            this.showLoadPanel();
        }
        return new Promise((resolve) => {
            const check = () => {
                if (this.tinyMceLoaded()) {
                    if(this.isInMfgPlanSpecificInstruction()) {
                         this.hideLoadPanel();
                    }
                    resolve(true);
                } else {
                    setTimeout(check, 100); // Adjust the interval as needed
                }
            };
            check();
        });
    }

    checkForEditable () {
        if ( !this.userData.menuAccessMap.SNfrmSnSpecInstruct218 && !this.userData.menuAccessMap.SFEfrmSnSpecInstruct828 ) {
            this.warningMessage.set(this.lang().NOT_AUTHORIZED_SPECIFIC_INSTRUCTIONS);
            this.navigate(['error'], { "data": this.warningMessage() });
        } else {
            this.domain.screenIsViewOnly.set(this.specificInstructionRecord.RStatus == "I"
                || this.domain.accessType() != 'E'
                || this.objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord())
                || isNullOrEmpty(this.domain.currentSelectedSpecificInstructionRecord().operationCode)
                || (this.domain.currentSelectedSpecificInstructionRecord().planNumber != null && !this.isFromMfgPlan() && this.domain.currentSelectedSpecificInstructionRecord().planNumber > 0)
                || (this.isFromMfgPlan() && this.domain.currentSelectedSpecificInstructionRecord().planNumber != this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber)
                || (this.isFromMfgPlan() && this.userData.menuAccessMap.SFEfrmManufacturingPlan822 && this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E')
                || (this.isFromMfgPlan() && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
                || !this.canEditSpecInst()
                || this.domain.screenIsViewOnly());
            this.domain.deleteDisable.set(this.domain.screenIsViewOnly());
            this.domain.recreateDisable.set(this.domain.accessType() != 'E' || this.domain.screenIsViewOnly());
            this.domain.createNewDisable.set(!this.canCreateSpecificInstruction());
            this.domain.isCopyHeaderDisable.set(this.domain.accessType() != 'E' || !this.specificInstructionRecord.operationCode || this.domain.screenIsViewOnly());
        }
        if (this.isInMfgPlanSpecificInstruction()) {
            let planApprovalStatus;
            let specificInstructionsPlanNumber;
            if (!objectIsEmpty(this.domain.currentSelectedSpecificInstructionRecord())) {
                planApprovalStatus = this.domain.currentSelectedSpecificInstructionRecord().planApprovalStatus;
                specificInstructionsPlanNumber = this.domain.currentSelectedSpecificInstructionRecord().planNumber;
            }
            let manufacturingPlansPlanNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            let condition = planApprovalStatus != 'NEW'
            || manufacturingPlansPlanNumber != specificInstructionsPlanNumber
            || this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus != 'A'
            || this.mdManufacturingPlanDomain.getDisableUpdatedPlanStatus();
            this.domain.screenIsViewOnly.set(this.domain.screenIsViewOnly() || condition);
        }
        if (this.visibleAttachmentSettings) {
            this.visibleAttachmentSettings = {
                ...this.visibleAttachmentSettings,
                attachmentGrp: this.specificInstructionRecord.attachmentGrpViewable || 0,
                businessUnit: this.specificInstructionRecord.businessUnit || this.visibleAttachmentSettings.businessUnit,
                isViewOnly: this.domain.screenIsViewOnly() || this.domain.isSpecficInstructionAddToPlan() || (this.specificInstructionRecord.businessUnit && this.specificInstructionRecord.businessUnit != this.userData.businessUnit)
            };
        }
        if (this.specificInstructionAttachmentSettings) {
            this.specificInstructionAttachmentSettings = {
                ...this.specificInstructionAttachmentSettings,
                attachmentGrp: this.specificInstructionRecord.attachmentGrp || 0,
                businessUnit: this.specificInstructionRecord.businessUnit || this.specificInstructionAttachmentSettings.businessUnit,
                isViewOnly: this.domain.screenIsViewOnly() || this.domain.isSpecficInstructionAddToPlan() || this.specificInstructionRecord.businessUnit != this.userData.businessUnit
            };
        }
        this.refreshDataSource.update(v => v + 1);
        if (this.domain.screenIsViewOnly() || (this.specificInstructionRecord.businessUnit && this.specificInstructionRecord.businessUnit != this.userData.businessUnit)) {
            setTimeout(() => {
                this.tinyMceEditor()?.editor.getBody()?.setAttribute('contenteditable', 'false');
                this.tinyMceEditor()?.editor.nodeChanged();
            }, 300)
        } else {
           setTimeout(() => {
                this.tinyMceEditor()?.editor.getBody()?.setAttribute('contenteditable', 'true');
                this.tinyMceEditor()?.editor.nodeChanged();
            }, 300)
        }
        this.domain.isDataModified.set(false);

    }

    openAuditTrailModal () {
        if ( this.domain.currentSelectedSpecificInstructionRecord().specInstSn && this.domain.currentSelectedSpecificInstructionRecord().specInstSn > 0 ) {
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
            } ));
            showModal("#specificInstructionAuditTrailWarningModal");
            let params = {
                "businessUnit":       this.domain.currentSelectedSpecificInstructionRecord().businessUnit,
                "specInstSn":         this.domain.currentSelectedSpecificInstructionRecord().specInstSn,
                "includeAllRevision": true
            };
            this.specificInstructionDetailsService.getSpecificInstructionAuditTrail( params ).subscribe( data =>{
                if ( data.message ) {
                    self.warningMessage.set(data.message);
                    showModal("#specificInstructionAuditTrailWarningModal");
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

    closeAuditModal (): void {
        this.isAuditTrailScreen.set(false);
        hideModal("#specificInstructionAuditTrailWarningModal");
    }

    listAuditTrailGetGridConfig ( self ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.specificInstructionAuditTrailListGridContainer); //Load default config from Grid Component
        gridConfig.columns = self.specificInstructionDetailsService.getAuditTrailListGridColumns( self.lang() );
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
            let dataGrid = this.specificInstructionAuditListComponent()?.getGridInstance();

            if ( self.specificInstructionAuditTrailListGridData().length > 0  && !this.isAuditTrailGridContentReady()) {
                this.isAuditTrailGridContentReady.set(true);
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.specificInstructionAuditTrailSelectedRecord();
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && ( lastSelectedRow == null || lodash.isEqual( lastSelectedRow, {} ) ) ) {
                    e.component.selectRowsByIndexes( [0] );
                    self.specificInstructionAuditTrailRowData = e.component.getSelectedRowsData()[0];
                    if ( self.specificInstructionAuditTrailRowData ) {
                        this.specificInstructionAuditTrailSelectedRecord.set(self.specificInstructionAuditTrailRowData);
                    }
                } else if ( lastSelectedRow ) {
                    this.changeAuditTrailSelectedRow();
                }

                self.loadSpecificInstrucionForAuditTrail();

                const mapSource = self.mapSource();
                mapSource.filter( filter ? filter : null );
                mapSource.sort( sortOptions ? sortOptions : null );
                self.currentSpecificInstructionAuditTrailGridResults.set(mapSource.store()._array);
                if ( filter || sortOptions ) {
                    mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self.currentSpecificInstructionAuditTrailGridResults.set(items);
                            if ( !self.auditTrailFirstLoad() ) {
                                self.currentRecordIndex.set(0);
                                self.specificInstructionAuditTrailSelectedRecord.set(self.currentSpecificInstructionAuditTrailGridResults()[self.currentRecordIndex()]);
                                self.changeAuditTrailSelectedRow();
                            } else {
                                self.auditTrailFirstLoad.set(false);
                            }
                        } );
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.isAuditTrailGridContentReady.set(false);
                this.specificInstructionAuditTrailSelectedRecord.set(e.data);
                this.currentRecordIndex.set(this.currentSpecificInstructionAuditTrailGridResults().indexOf( e.data ));
                const selectedRecord = this.specificInstructionAuditTrailSelectedRecord();
                if (this.auditTrailVisibleAttachmentSettings) {
                    this.auditTrailVisibleAttachmentSettings.attachmentGrp = selectedRecord.attachmentGrpViewable;
                    this.auditTrailVisibleAttachmentSettings.businessUnit = selectedRecord.businessUnit;
                }
                if (this.specificInstructionAuditTrailAttachmentSettings) {
                    this.specificInstructionAuditTrailAttachmentSettings.attachmentGrp = selectedRecord.attachmentGrp;
                    this.specificInstructionAuditTrailAttachmentSettings.businessUnit = selectedRecord.businessUnit;
                }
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
            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                $log.info("params: ", params);
                const data = await firstValueFrom(this.specificInstructionDetailsService.getAllCustomElements(params));
                $log.info("getAllCustomElements: ", data);
                let message = data.message;
                if (message) {
                    this.warningMessage.set(this.lang()[message] ? this.lang()[message] : message);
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
                                await this.prepareTimeLapseEvent(data.elements[i], false);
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
                        this.auditTrailCustomDataCaptureView.set(data.elements);
                        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.auditTrailCustomDataCaptureView());
                        this.buildCustomDataElements(true);
                    }
                    this.domain.cancelDataModified(this);
                }
            }
        }
    }

    loadSpecificInstrucionForAuditTrail () {
        const selectedRecord = this.specificInstructionAuditTrailSelectedRecord();
        if ( selectedRecord ) {
            let self = this;
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         selectedRecord.specInstMtsn,
                "businessUnit": selectedRecord.businessUnit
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
                        const currentRecord = self.specificInstructionAuditTrailSelectedRecord();
                        if (currentRecord) {
                            currentRecord.specificInstruction = this.sanitizer.bypassSecurityTrustHtml(data.memoHtml);
                        }
                        self.loadCustomElementForAuditTrial();
                    } );
            } else {
                const currentRecord = self.specificInstructionAuditTrailSelectedRecord();
                if (currentRecord) {
                    currentRecord.specificInstruction = '';
                }
            }
        }
    }

    changeAuditTrailSelectedRow () {
        let dataGrid = this.specificInstructionAuditListComponent()?.getGridInstance();
        dataGrid.selectRows( this.specificInstructionAuditTrailSelectedRecord(), false );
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
        this.domain.allAttachmentBarSettings.set([
            this.visibleAttachmentSettings,
            this.specificInstructionAttachmentSettings
        ]);
        this.domain.allAttachmentBarComponents.set([this.visibleAttachement, this.specificInstructionAttachment]);
    }

    saveVisibleAttachment ( attachmentGrp ) {
        this.specificInstructionRecord.attachmentGrpViewable = attachmentGrp;
        this.domain.currentSelectedSpecificInstructionRecord.update(r => ({...r, attachmentGrpViewable: attachmentGrp}));
        this.dataModified();
        this.updateRecordChangedField();
    }

    saveSpecificInstructionVisibleAttachment ( attachmentGrp ) {
        this.specificInstructionRecord.attachmentGrp = attachmentGrp;
        this.domain.currentSelectedSpecificInstructionRecord.update(r => ({...r, attachmentGrp: attachmentGrp}));
        this.dataModified();
        this.updateRecordChangedField();
    }

    loadSpecificInstrucion(instruction?: any): Promise<void> {
        const currentGen = ++this.loadSpecificInstrucionGeneration;
        let promise = Promise.resolve();
        this.specificInstructionRecord = { ...this.specificInstructionRecord, specificInstruction: "" };
        this.domain.currentSelectedSpecificInstructionRecord.set(this.specificInstructionRecord);
        instruction = instruction ? instruction : this.specificInstructionRecord;
        if (instruction) {
            let specificInstrucionRequestDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         instruction.specInstMtsn,
                "businessUnit": instruction.businessUnit
            };
            if ( specificInstrucionRequestDto.mtsn != null && specificInstrucionRequestDto.mtsn != 0 ) {
                cleanTinyMCEEditor(this.tinyMceEditor());
                promise = firstValueFrom(this.specificInstructionDetailsService.getMemoText( specificInstrucionRequestDto ))
                    .then( data => {
                        if (currentGen !== this.loadSpecificInstrucionGeneration) {
                            return;
                        }
                        this.isSpecificInstructionCommentUpdated.set(false);
                        data.memoHtml = this.removeDeleteButtonFromSpecInst(data.memoHtml);
                        this.firstLoad.set(true);
                        this.specificInstructionRecord = { ...this.specificInstructionRecord, specificInstruction: '' };
                        this.domain.currentSelectedSpecificInstructionRecord.set(this.specificInstructionRecord);
                        this.partitionedHtmlStringsAndSpanIds.set(divideHtmlStringIntoSegmentsBySpan(data.memoHtml));
                        this.refreshDataSource.update(v => v + 1);
                        this.domain.cancelDataModified(this);
                        cleanTinyMCEEditor(this.tinyMceEditor());
                        return this.loadElements(instruction);
                    } );
            } else {
                cleanTinyMCEEditor(this.tinyMceEditor());
                this.specificInstructionRecord = { ...this.specificInstructionRecord, specificInstruction: '' };
                this.domain.currentSelectedSpecificInstructionRecord.set(this.specificInstructionRecord);
                this.domain.cancelDataModified(this);
            }
            this.domain.isDataModified.set(false);
            return promise;
        }
    }

    updateSpecificInstructionText () {
        if (!this.domain.screenIsViewOnly()) {
            this.dataModified();
            this.isSpecificInstructionCommentUpdated.set(true);
        }
    }

    saveData () {
        // Parent header fields (Operation Code, Work Order, etc.) are bound to the domain signal
        // and update it immutably (new object each change). The local specificInstructionRecord
        // can hold a stale reference, so sync from the domain before validating/saving.
        const domainRecord = this.domain.currentSelectedSpecificInstructionRecord();
        if (this.specificInstructionRecord && domainRecord && !objectIsEmpty(domainRecord)) {
            Object.assign(this.specificInstructionRecord, domainRecord);
        }
        if ( this.specificInstructionRecord && this.specificInstructionRecord.operationCode ) {
            if ( this.domain.isDataModified() || this.domain.isNew() ) {
                let elementSpecs = this.updateRecordsToElementsRelation();
                let params = {};
                if (!isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan()) && this.domain.isSpecficInstructionAddToPlan() == true) {
                    params =  {
                        "snSpecificInstruction":                   this.domain.currentSelectedSpecificInstructionRecord(),
                        "isSpecificInstructionDetailUpdated":       true,
                        "businessUnit":                             this.userData.businessUnit,
                        "isFromManufacturingPlan":                  true,
                        "mfgPlanBusinessUnit":                      this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit,
                        "isSpecificInstructionCommentUpdated":      this.isSpecificInstructionCommentUpdated(),
                        "specificInstructionCommentText":           this.updateHtml5ToSave(),
                    };
                } else {
                    if (this.isSpecificInstructionCommentUpdated()) {
                        this.updateRecordChangedField();
                    } else {
                        console.log('DATASEGMENT_DEBUG: isSpecificInstructionCommentUpdated is FALSE - NOT updating comment field');
                    }
                    params = {
                        "isSpecificInstructionDetailUpdated":  true,
                        "isSpecificInstructionCommentUpdated": this.isSpecificInstructionCommentUpdated(),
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
                        this.warningMessage.set(this.getVariMessage(data.message));
                        showModal("#specificInstructionDetailsWarningModal");
                    } else if ( data.message == "NO_DATA_CHANGES" ) {
                        this.domain.isDataModified.set(false);
                        this.domain.isNew.set(false);
                        this.domain.saveDataDisable.set(true);
                        console.log( "NO DATA CHANGES" );
                        if(this.domain?.currentSelectedSpecificInstructionRecord()?.specInstSn) {
                            this.unlockRecord(this.domain.currentSelectedSpecificInstructionRecord().specInstSn, this.domain)
                        }
                    } else if ( data.message ) {
                        this.warningMessage.set(this.getVariMessage(data.message));
                        showModal("#specificInstructionDetailsWarningModal");
                    } else {
                        if (this.isInMfgPlanSpecificInstruction() && this.domain.isSpecficInstructionAddToPlan() == true) {
                            this.domain.dispatchEvent("HIDE_HEADER");
                        }
                        this.domain.isCreatingNewSpecificInstruction.set(false);
                        this.domain.isDataModified.set(false);
                        this.domain.saveDataDisable.set(true);
                        this.domain.auditTrailDisable.set(false);
                        this.domain.isCopyHeaderDisable.set(true);
                        // Preserve the editor's full-UI HTML (with rendered data-segment widgets) in the local record
                        // so the [(ngModel)] two-way binding doesn't push stripped placeholder-only HTML back into
                        // the editor and visually wipe the data segments. The server already received the stripped
                        // HTML via the `specificInstructionCommentText` param. Reading directly from the editor
                        // avoids relying on a potentially-stale specificInstructionRecord under OnPush.
                        const editorFullUiHtml = this.tinyMceEditor()?.editor?.getContent();
                        data.snSpecificInstruction.specificInstruction = editorFullUiHtml ?? this.specificInstructionRecord.specificInstruction ?? '';
                        this.specificInstructionRecord = data.snSpecificInstruction;
                        if (this.currentInstOpPk()) {
                            this.specificInstructionRecord.goperationPk = this.currentInstOpPk();
                        }
                        this.dateModified.set(this.specificInstructionRecord.dateModified ? this.angularDataService.dateToFrmtDateDetailedWithoutAmPm( this.specificInstructionRecord.dateModified ) : null);
                        this.saveUpdateElementsRelation(elementSpecs);
                        if (this.specificInstructionRecord.RStatus === 'I') {
                            this.angularDataService.recordNotify({
                                businessUnit: this.userData.businessUnit,
                                loginId: this.userData.loginId,
                                lockSN: this.specificInstructionRecord.specInstSn,
                                lockValue: null,
                                moduleCode: this.domain.recordLockModuleCode
                            }).subscribe();
                            this.unsubscribeRecord(this.specificInstructionRecord.specInstSn, this.notificationService, this.domain);
                        }
                        this.updateSpecificInstructionGridData ();
                        this.domain.currentSelectedSpecificInstructionRecord.set(this.specificInstructionRecord);
                        this.domain.currentRecordIndex.set(this.domain.currentSpecificInstructionGridResults().findIndex(item => item.snSpecInstructionsPk === this.specificInstructionRecord.snSpecInstructionsPk));
                        this.originalSpecificInstruction.set(lodash.cloneDeep( this.specificInstructionRecord ));
                        // Keep partitionedHtmlStringsAndSpanIds in sync with the canonical stripped HTML
                        // that was sent to the server (not the editor's full-UI HTML now held in the record).
                        this.partitionedHtmlStringsAndSpanIds.set(divideHtmlStringIntoSegmentsBySpan(this.updateHtml5ToSave() || ''));
                        this.refreshDataSource.update(v => v + 1);
                        //this.loadSpecificInstrucion();
                        this.checkForEditable();
                        this.domain.isSpecficInstructionAddToPlan.set(false);
                        this.isSpecificInstructionCommentUpdated.set(false);
                        this.domain.cancelDataModified(this);
                        if (this.domain.isNew()) {
                            this.checkAndSubscribeToLock(this.domain.currentSelectedSpecificInstructionRecord().specInstSn);
                        } else {
                            this.unlockRecord(this.domain.currentSelectedSpecificInstructionRecord().specInstSn, this.domain)
                        }
                        this.domain.isNew.set(false);
                        this.updateDmWhereUsedList();
                    }
                } );
            }
        } else {
            this.warningMessage.set(this.lang().ENTER_OPERATION_CODE);
            showModal("#specificInstructionDetailsWarningModal");
        }
    }

    updateRecordsToElementsRelation() {
        var elements = this.tinyMceEditor()?.editor.getBody()?.getElementsByClassName("customElement");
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
                    let containerElement;
                    if (element.elementType == "customDataCalculation") {
                        containerElement = this.tinyMceEditor()?.editor.dom.get("cdc-"+elementId.toString());
                    } else {
                        containerElement = this.tinyMceEditor()?.editor.dom.get(elementId.toString());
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
                    if (element.elementType == "recordAsset" && this.segmentRecord()?.assetInputType != "undefined" &&  element.assetInputType != "undefined") {
                        elementSpecData.recordAssetGroupsGrid = element.recordAssetGroupsGrid;
                        elementSpecData.recordAssetGroupsGrid.forEach(item => {
                            item.screenName = "specificInstructions";
                            item.GUiElementsId = element.elementId;
                        });
                    }
                    elementSpecData.segmentLabel = element.segmentLabel;
                    elementList.push(elementSpecData);
                });
            }
        }
        return elementList;
    }

    updateSegmentLabel(elementId: number, segmentLabel: string): void {
        const element = this.customDataCaptureView.find(x => x.elementId == elementId);
        if (element) {
            element.segmentLabel = segmentLabel;
            this.dataModified();
        }
    }

    getElementIdFromID(id) {
        return id && isNaN(id) ? id.substring(7) : id;
    }

    updateHtml5ToSave() {
        let saveHtml:any = "";
        let editorElement = getTinyMCEEditorHtmlElement(this.tinyMceEditor()?.editor);
        saveHtml = this.getInstructionHtmlAfterRemovingSpecInstDataSegmentTag(editorElement);
        let elements = editorElement.getElementsByClassName("customElement");

        let redundantElementIds = [];
        for (var i = 0; i < elements.length; i++) {
            let id = this.getElementIdFromID(elements[i].id);
            if (id != 0) {
                saveHtml = saveHtml.replace( elements[i].innerHTML, "" );

                // Check if this span is in TinyMCE offscreen selection (should always be removed)
                let isOffscreenSelection = elements[i].parentElement?.classList.contains('mce-offscreen-selection');
                let shouldRemove = false;
                if (isOffscreenSelection) {
                    // Always remove TinyMCE offscreen selection duplicates
                    console.log(`DATASEGMENT_DEBUG: REMOVING span id=${id} - TinyMCE offscreen selection`);
                    shouldRemove = true;
                } else if (redundantElementIds.includes(id)) {
                    // Remove legitimate duplicates (but this should be rare due to isDuplicateDataSegment prevention)
                    console.log(`DATASEGMENT_DEBUG: REMOVING span id=${id} - legitimate duplicate`);
                    shouldRemove = true;
                } else {
                    // Keep the first visible span and mark ID as seen
                    console.log(`DATASEGMENT_DEBUG: KEEPING span id=${id} - primary visible span`);
                    redundantElementIds.push(id);
                }

                if(shouldRemove) {
                    // Remove the specific span element, not just any span with this ID
                    let spanHtml = elements[i].outerHTML;
                    saveHtml = saveHtml.replace(spanHtml, "");
                    continue;
                }
                // remove all divs that is outside of the element span
                let wrapped = $("<div>" + saveHtml + "</div>");
                wrapped.find('div.atchbar').remove();
                wrapped.find('div#cdc-' + elements[i].id).remove();
                wrapped.find('div#tle-' + elements[i].id).remove();
                redundantElementIds.push(id);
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

        bogusElements.forEach((bogusEl) => {
            const parentP = bogusEl.parentElement;
            // Remove the bogus element itself
            bogusEl.remove();

            // Optional: If the parent paragraph is now empty (or only contained bogus elements), remove it too.
            if (parentP && parentP.tagName === 'P' && parentP.innerHTML.trim() === '') {
                // Check if the paragraph originally ONLY contained bogus elements or became empty.
                // A simple check is if its innerHTML is now empty or just whitespace.
                if (!parentP.hasChildNodes() || parentP.textContent.trim() === '') {
                    parentP.remove();
                }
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
                this.warningMessage.set(this.lang()[message] ? this.lang()[message] : message);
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
                        this.warningMessage.set(this.getVariMessage(data1.message));
                        showModal("#specificInstructionDetailsWarningModal");
                    } else {
                        if ( operationTimeLapseDataList && operationTimeLapseDataList.length > 0 ) {
                            this.saveTimeLapseEventChanges(operationTimeLapseDataList).then( timLapseData => {
                                this.domain.saveDataDisable.set(true);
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
            // TODO: Fix hlog usage - $log.info('routingList: ', data);
            if (data.message) {
                this.warningMessage.set(this.getVariMessage(data.message));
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
        if (this.isFromMfgPlan() && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber == operationRecord.planNumber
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
                "isFromMfgPlan":   this.isFromMfgPlan(),
                "operationRecord": operationRecord
            };
            this.operationUpdateFormComponent()?.showOperationUpdateFormWarningModal();
           // openOperationUpdateForm(this, formParams);
        }
    }

    showLoadPanel() : void {
        this.tipSharedService.angularDataService.updateRequests(null);
    }

    hideLoadPanel() : void {
        this.angularDataService.updateResponses(null);
    }

    getOperationTimeLapseDataList (customDataCaptureView) {
        if ( customDataCaptureView.isDataModified ) {
            this.isDataModified.set(true);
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
                "opCodeRevision":            this.customRecordRev(),
                "modulePk":                  this.specificInstructionRecord.snSpecInstructionsPk
            };
            operationTimeLapseDataList.push(operationTimeLapseObj);
        }
        return operationTimeLapseDataList;
    }

    async loadElements(instruction?: any): Promise<void> {
        instruction = instruction ? instruction : this.specificInstructionRecord;
        this.originalTimeLapseEvents.set([]);
        this.customRecordRev.set(null);
        this.customDataCaptureView = [];

        // If this specific instruction is linked to an operation (goperationPk exists),
        // we need to load data segments from the operation code to get the latest updates
        let useOperationData = false;
        let operationData: any = null;

        if (instruction.goperationPk && instruction.goperationPk != 0) {
            // Query the operation code directly to get its current custom data elements
            // We use the operation's own goperationPk and pass 0 for revision to get active/latest
            let operationParams = {
                "moduleFk":   instruction.goperationPk,
                "moduleRev":  0,  // Pass 0 to attempt getting latest, or we need to query operation record first
                "moduleName": "SN",
                "screenName": "specificInstructions"
            };
            $log.info("Attempting to load data segments from linked Operation Code - params: ", operationParams);
            try {
                // Try to load from operation - if it has data segments, use them
                const opResult = await firstValueFrom(this.specificInstructionDetailsService.getAllCustomElements(operationParams));
                if (opResult && !opResult.message && (opResult.elements || opResult.customRecordDetail)) {
                    operationData = opResult;
                    useOperationData = true;
                    $log.info("Successfully loaded data segments from Operation Code: ", operationData);
                }
            } catch (error) {
                $log.warn("Could not load from Operation Code, will fall back to Specific Instruction: ", error);
            }
        }

        // Prepare data object that will hold the final elements to display
        let finalData: any = { elements: [] };

        // If we successfully loaded from operation, use that as the primary source
        if (useOperationData && operationData) {
            finalData = operationData;
            $log.info("Using data segments from linked Operation Code as primary source");

            // Set custom record details from operation
            if (operationData.customRecordDetail) {
                this.enableCustomDataCaptureOriginal.set(operationData.customRecordDetail.enableCustomDataCapture === 'T' ? true : false);
                this.enableCustomDataCapture.set(operationData.customRecordDetail.enableCustomDataCapture === 'T' ? true : false);
                this.dateModified.set(operationData.customRecordDetail.dateModified);
                this.whoModified.set(operationData.customRecordDetail.whoModified);
                this.customRecordRev.set(operationData.customRecordDetail.revision);
            }
        } else {
            // Fallback: load from the Specific Instruction itself
            let params = {
                "moduleFk":   instruction.snSpecInstructionsPk,
                "moduleRev":  instruction.specInstRev,
                "moduleName": "SNS",
                "screenName": "specificInstructions",
                "goperationPk": instruction.goperationPk  // Pass the operation PK so backend can merge if needed
            };

            if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
                $log.info("Loading from Specific Instruction - params: ", params);
                try {
                    const data = await firstValueFrom(this.specificInstructionDetailsService.getAllCustomElements(params));
                    $log.info("getAllCustomElements from Specific Instruction: ", data);
                    let message = data.message;
                    if (message) {
                        this.warningMessage.set(this.lang()[message] ? this.lang()[message] : message);
                        showModal("#operationCustomDataCaptureWarningModal");
                        return; // Exit early on error
                    } else {
                        finalData = data;

                        // Set custom record details from specific instruction
                        if (data.customRecordDetail) {
                            this.enableCustomDataCaptureOriginal.set(data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false);
                            this.enableCustomDataCapture.set(data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false);
                            this.dateModified.set(data.customRecordDetail.dateModified);
                            this.whoModified.set(data.customRecordDetail.whoModified);
                            this.customRecordRev.set(data.customRecordDetail.revision);
                        }
                    }
                } catch (error) {
                    $log.error("Error loading from Specific Instruction: ", error);
                    return; // Exit early on error
                }
            } else {
                $log.info("Specific Instruction has no data yet (moduleFk or moduleRev is 0), finalData.elements will be empty");
            }
        }

        // Process the elements regardless of source (operation or specific instruction)
        if (finalData.elements && finalData.elements.length > 0) {
            finalData.elements.forEach( (element, index) => {
                element.embeddedHtml = true;
                element.isVisible = true;
                element.isReadOnly = true;
                element.updateElement = true;
                element.isRequired = element.isRequired == 'T' ? true : false;
                element.id = element.elementId; //TODO: Chinmoy
                element.isViewOnlyUser = this.domain.screenIsViewOnly();
                element.isRequiredCheckboxDisabled = this.domain.screenIsViewOnly();
                if (element.elementType === 'attachmentbarWithTextarea') {
                    if (element.attachmentSettings && element.attachmentSettings.isViewOnly) {
                        element.attachmentSettings.isViewOnly = this.domain.screenIsViewOnly() || element.attachmentSettings.isViewOnly;
                    } else {
                        element.attachmentSettings = {
                            "isViewOnly": this.domain.screenIsViewOnly()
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

            for (var i = 0; i < finalData.elements.length; i++) {
                if (finalData.elements[i].elementType === 'timeLapseEvent') {
                    await this.prepareTimeLapseEvent(finalData.elements[i], false);
                }
                if (finalData.elements[i].elementType == "recordAsset") {
                    this.processRecordAssetGroupInfo(finalData.elements[i]);
                    this.prepareSubElementsForRecordAsset(finalData.elements[i]);
                }
                if (finalData.elements[i].elementType === 'customDataCalculation') {
                    if (finalData.elements[i].customGrid) {
                        this.customDataCalcGridData[finalData.elements[i].elementId] = finalData.elements[i].customGrid;
                    } else {
                        this.customDataCalcGridData[finalData.elements[i].elementId] = [];
                    }
                }
            }

            finalData.elements.forEach(item => {
                this.setAssetRecordSpecData(item);
                this.setAssetRecordTypeElementLabel(item);
            });

            this.customDataCaptureView = finalData.elements;
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureView);
        }

        this.buildCustomDataElements(false);
        this.domain.cancelDataModified(this);
        setTimeout(() => {
            this.tinymceFirstLoad = true;
            this.tinyMceEditor()?.editor.save();
            this.tinyMceEditor()?.editor.setDirty(false);
        }, 100);
    }

    buildCustomDataElements(isAuditTrail) {
        if (isAuditTrail) {
            addElementsToAuditTrail(this.auditTrailCustomDataCaptureView(), this.angularDataService, this.renderer, this, "specificInstructions");
        } else {
            const partitioned = this.partitionedHtmlStringsAndSpanIds();
            if (partitioned) {
                addElementsToEditor( this.customDataCaptureView, this.angularDataService, this.renderer, this, "specificInstructions", partitioned.instructionStringsPartionedBySpan, partitioned.customElementSpanIds, this.tinyMceEditor()?.editor);
            }
            this.domain.cancelDataModified(this);
        }
    }

    updateSpecificInstructionGridData () {
        if ( this.specificInstructionRecord.specInstRev > 1 ) {
            if ( this.domain.specificInstructionGridData() && this.domain.specificInstructionGridData().length > 0 ) {
                const gridData = this.domain.specificInstructionGridData();
                let rowIndex = gridData.findIndex(rec => rec.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord().snSpecInstructionsPk);
                if ( rowIndex > -1 ) {
                    if ( this.specificInstructionRecord.RStatus == this.originalRStatus() ) {
                        const updatedGridData = [...gridData];
                        updatedGridData[rowIndex] = this.specificInstructionRecord;
                        this.domain.specificInstructionGridData.set(updatedGridData);
                    } else {
                        const updatedGridData = [...gridData];
                        updatedGridData.splice( rowIndex, 1 );
                        this.domain.specificInstructionGridData.set(updatedGridData);
                    }
                } else if ( this.specificInstructionRecord.RStatus == this.originalRStatus() ) {
                    this.domain.specificInstructionGridData.set([...gridData, this.specificInstructionRecord]);
                }
            } else if ( this.domain.specificInstructionGridData() && this.specificInstructionRecord.RStatus == this.originalRStatus() ) {
                this.domain.specificInstructionGridData.set([...this.domain.specificInstructionGridData(), this.specificInstructionRecord]);
            }
            if ( this.domain.currentSpecificInstructionGridResults() && this.domain.currentSpecificInstructionGridResults().length > 0 ) {
                const gridResults = this.domain.currentSpecificInstructionGridResults();
                let rowIndex = gridResults.findIndex(rec => rec.snSpecInstructionsPk == this.domain.currentSelectedSpecificInstructionRecord().snSpecInstructionsPk);
                if ( rowIndex > -1 ) {
                    if ( this.specificInstructionRecord.RStatus == this.originalRStatus() ) {
                        const updatedGridResults = [...gridResults];
                        updatedGridResults[rowIndex] = this.specificInstructionRecord;
                        this.domain.currentSpecificInstructionGridResults.set(updatedGridResults);
                    } else {
                        const updatedGridResults = [...gridResults];
                        updatedGridResults.splice( rowIndex, 1 );
                        this.domain.currentSpecificInstructionGridResults.set(updatedGridResults);
                    }
                } else if ( this.specificInstructionRecord.RStatus == this.originalRStatus() ) {
                    this.domain.currentSpecificInstructionGridResults.set([...gridResults, this.specificInstructionRecord]);
                }
            } else if ( this.domain.currentSpecificInstructionGridResults() && this.specificInstructionRecord.RStatus == this.originalRStatus() ) {
                this.domain.currentSpecificInstructionGridResults.set([...this.domain.currentSpecificInstructionGridResults(), this.specificInstructionRecord]);
            }

            if ( this.specificInstructionRecord.RStatus == 'I' && this.originalRStatus() == 'A') {
                this.domain.currentSelectedSpecificInstructionRecord.set({});
                this.specificInstructionRecord = this.getDefaultEmptySpecificInstructionRecord();
                if (this.isInMfgPlanSpecificInstruction()) {
                    this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionlist'], {});
                } else {
                    this.navigate(['/app/codemaintenance/specificinstruction/specificinstructionlist'], {});
                }
            } else if ( this.specificInstructionRecord.RStatus == 'A' && this.originalRStatus() == 'I') {
                this.domain.currentSelectedSpecificInstructionRecord.set({});
                this.specificInstructionRecord = this.getDefaultEmptySpecificInstructionRecord();
                this.navigate([this.urlNavigateToList], {});
            }
        } else {
            if ( this.specificInstructionRecord.RStatus == this.originalRStatus() ) {
                this.domain.specificInstructionGridData.set([...this.domain.specificInstructionGridData(), this.specificInstructionRecord]);
                this.domain.currentSpecificInstructionGridResults.set([...this.domain.currentSpecificInstructionGridResults(), this.specificInstructionRecord]);
            } else if (!isNullOrEmpty(this.domain.isSpecficInstructionAddToPlan()) && this.domain.isSpecficInstructionAddToPlan() == true) {
                this.domain.specificInstructionGridData.set([...this.domain.specificInstructionGridData(), this.specificInstructionRecord]);
                this.domain.currentSpecificInstructionGridResults.set([...this.domain.currentSpecificInstructionGridResults(), this.specificInstructionRecord]);
            }
        }
    }


    getSnSetUp () {
        if(isObjectNullOrEmpty(this.domain.snSetupObj())) {
             this.specificInstructionDetailsService.getSnSetup().subscribe( data =>{
            if ( data.message ) {
                this.warningMessage.set(data.message);
                showModal("#specificInstructionDetailsWarningModal");
            } else {
                this.domain.snSetupObj.set(data.snSetup);
            }
        } );
        }
    }

    warningModalClickOk () {
        if ( this.domain.isCreatingNewSpecificInstruction() && this.lang().ENTER_OPERATION_CODE == this.warningMessage() ) {
            $( "#operationCodeField" ).focus();
        }
        if (this.domain.isCreatingNewSpecificInstruction() && this.lang().PLEASE_ENTER_A_VALID_ROUTE_CODE_ROUTING_NUMBER_COMBINATION_BEFORE_CONTINUING == this.warningMessage()) {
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
        if (this.segmentRecord()?.assetInputType === 'assetNumber') {
            this.assetTypePromtLabel.set(this.lang().ASSET_NUMBER_TO_CAPTURE);
            this.assetTypePromtHeader.set(this.lang().PLEASE_ENTER_ASSET_NUMBERS_TO_CAPTURE);
        } else if (this.segmentRecord()?.assetInputType === 'assetFamily') {
            this.assetTypePromtLabel.set(this.lang().ASSET_FAMILY_TO_CAPTURE);
            this.assetTypePromtHeader.set(this.lang().PLEASE_ENTER_ASSET_FAMILIES_TO_CAPTURE);
        } else {
            this.assetTypeLabel.set('');
            this.assetTypePromtHeader.set('');
        }
    }

    assetPromptClickOk() {
        if (this.domain.recordAssetGroupsGridData().some(item => isNullOrEmpty(item.assetValue))) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ADD_MISSING_ASSET_INFO"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        hideModal("#assetTypeDataSegmentModal");

        let newElementToAdd = lodash.cloneDeep(this.assetSegmentRecordToAdd());
        newElementToAdd.attributes = JSON.stringify(this.segmentRecord());
        this.prepareElementToDisplay(newElementToAdd);
        this.createHtml(newElementToAdd);

    }

    setAssetRecordTypeElementLabel(elementToView) {
        if (elementToView.elementType === 'recordAsset') {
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
        let newElementToAdd = lodash.cloneDeep( row[0] );
        if (newElementToAdd.elementType === 'recordAsset') {
            this.processRecordAssetGroupInfo(newElementToAdd);
            if (this.segmentRecord() !== undefined) {
                let showAssetTypeDataSegmentModal = this.domain.recordAssetGroupsGridData().some(item => isNullOrEmpty(item.assetValue));
                if (showAssetTypeDataSegmentModal) {
                    this.setAssetSegmentPromptInputLabel();
                    showModal("#assetTypeDataSegmentModal");
                    this.dataModified();
                    return;
                }
            }
        }
        if (newElementToAdd.elementType === 'timeLapseEvent') {
            this.prepareTimeLapseEvent(newElementToAdd, true);
            // For other data segments, this flag is turned on from creatHtml function
            this.isSpecificInstructionCommentUpdated.set(true);
        } else {
            this.prepareElementToDisplay(newElementToAdd);
            self.createHtml(newElementToAdd);
        }
        this.dataModified();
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
        elementToView.isViewOnlyUser = this.domain.screenIsViewOnly();
        elementToView.isRequiredCheckboxDisabled = this.domain.screenIsViewOnly();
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
                    removeDataSegmentElementFromEditor(elementToView.id, this.renderer, this.tinyMceEditor()?.editor);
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
                // html = `<span *ngFor="let element of customDataCaptureView"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" [hidden]="screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" (click)="deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class="row"><span class="col-md-12"><tip-qa-ui [element]="element" [lang]="lang()"></tip-qa-ui>${this.extraElementArguments()}</span></span></span><br>`;
            } else {
                customElements = this.customDataCaptureView.filter(element => element.elementId == elementToView.elementId);
                // html = `<span *ngFor="let element of customDataCaptureView"><span class="row"><span class="col-md-1"></span><span class="col-md-2"><span class="form-control-feedback glyphicon glyphicon-remove pull-left" [hidden]="screenIsViewOnly" style="pointer-events: auto;cursor:pointer;left: calc(100% - 46px)" (click)="deleteElement(element)"></span></span><span class="col-md-9"></span></span><span class="row"><span class="col-md-12"><tip-qa-ui [element]="element" [lang]="lang()"></tip-qa-ui>${this.extraElementArguments()}</span></span></span><br>`;
            }
            addSingleCustomElementToEditor(customElements, elementToView.id, true, this.angularDataService, this.renderer, this, "specificInstructions", this.tinyMceEditor()?.editor);
            this.isSpecificInstructionCommentUpdated.set(true);
        } else {
            this.warningMessage.set(this.lang().DUPLICATE_CUSTOM_ELEMENT_ADDED);
            showModal("#specificInstructionDetailsWarningModal");
        }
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
        this.customDataCalcGridData.set({});
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);

        if(this.domain.currentSelectedSpecificInstructionRecord() && this.domain.currentSelectedSpecificInstructionRecord().length > 0) {
            this.selectOperationStepBasedOnSelectedInstructionRecord();
        }
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer);
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['scrolling'] = {
            "mode": 'virtual',
            "useNative": true,
            "scrollByContent": true,
            "scrollByThumb": true
        };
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
            this.customDataCalcGridInstance.set(e.component);
        };

        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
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
        let originalTimeLapseDataSegment = this.originalTimeLapseEvents().find(x => x.guiElementsPk === timeLapseDataSegmentPK);

        for ( var i = 0;i < this.customDataCaptureView.length;i++ ) {
            if (this.customDataCaptureView[i].guiElementsPk === timeLapseDataSegmentPK) {
                this.customDataCaptureView[i].attributes = lodash.cloneDeep(originalTimeLapseDataSegment.attributes);
                this.customDataCaptureView[i].isDataModified = false;
            }
        }

        var isModified = false;
        this.originalTimeLapseEvents().forEach(event => {
            for ( var i = 0;i < this.customDataCaptureView.length;i++ ) {
                if (this.customDataCaptureView[i].guiElementsPk === event.guiElementsPk && this.customDataCaptureView[i].isDataModified) {
                    isModified = true;
                }
            }
        });

        this.isDataModified.set(isModified || this.isDataModified());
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
                this.warningMessage.set(data.message);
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
                this.warningMessage.set(this.getVariMessage(data.message));
                showModal("#specificInstructionDetailsWarningModal");
            } else {
                temp = data.routingOpList.map(item => {
                    item.operationCodeCollectionPk = item.goperationPk;
                    delete item.goperationPk;
                    return item;
                });
                if (data.specInstOperation) {
                    this.currentInstOperation.set(data.specInstOperation);
                } else {
                    this.currentInstOperation.set(null);
                }
            }
            return temp;
        });
    }

    async prepareTimeLapseEvent (timeLapseEvent, isNew) {
        timeLapseEvent.attributes = JSON.parse(timeLapseEvent.attributes);
        let dataSegments:any[] = [];
        this.timeLapseEventListData.set([]);
        this.operationCodes.set([]);

        let gUiElementsPkList = [];
        if (timeLapseEvent.attributes && timeLapseEvent.attributes.length > 0) {
            gUiElementsPkList = timeLapseEvent.attributes.map(element => element.elementsPk);
        }

        const data = await this.getDataSegments(gUiElementsPkList);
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
            const data = await this.getOperationCodes();
            this.operationCodeCollections.set(data);

            const currentOp = this.currentInstOperation();
            if (currentOp) {
                this.specificInstructionRecord.goperationPk = currentOp.goperationPk;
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
                this.isDataModified.set(true);
                //this.customDataCaptureView.push( timeLapseEvent );

            } else {
                const data = await this.getOperationTimeLapseData(this.specificInstructionRecord.goperationPk, timeLapseEvent.guiElementsPk, this.specificInstructionRecord.snSpecInstructionsPk);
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
            }
        }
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
                this.warningMessage.set(this.getVariMessage(data.message));
                showModal("#generalRoutingOpWarningModal");
            } else {
                return data.timeLapseEventData;
            }
        });
    }

    prepareTimeLapseGridConfig(timeLapseEvent) {
        this.originalTimeLapseEvents.update(events => [...events, lodash.cloneDeep(timeLapseEvent)]);
        timeLapseEvent.timeLapseEventListGridConainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        timeLapseEvent.timeLapseEventListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GENERIC_NAME;
        timeLapseEvent.timeLapseEventListGridConfig = this.getTimeLapseEventListGridConfig(timeLapseEvent);
    }

    getTimeLapseEventListGridConfig(selectedRow) {
        let gridConfig = GridComponent.getGridDefaultConfig(selectedRow.timeLapseEventListGridConainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.specificInstructionDetailsService.getTimeLapseEventListColumns(this.lang(), this.domain.screenIsViewOnly());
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
            this.isDataModified.set(true);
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
                if (this.checkGoingToStateToSaveModifiedData(transitionInfo) && (this.domain.isDataModified() || this.domain.isCreatingNewSpecificInstruction())) {
                    this.warningMessage.set(this.lang().SAVE_DATA_WARNING);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                if(transitionInfo.goingToState != transitionInfo.leavingState && this.specificInstructionRecord?.specInstSn) {
                    this.unsubscribeRecord(this.specificInstructionRecord.specInstSn, this.notificationService, this.domain);
                }
                if(!this.tinyMceLoaded() && this.isInMfgPlanSpecificInstruction()) {
                    this.hideLoadPanel();
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                if(this.specificInstructionRecord?.specInstSn) {
                    if (this.domain.lockedSn > 0) {
                        this.unlockRecord(this.specificInstructionRecord.specInstSn, this.domain);
                    }
                    this.unsubscribeRecord(this.specificInstructionRecord.specInstSn, this.notificationService, this.domain);
                }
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
                "allowEditing": !this.domain.screenIsViewOnly(),
                "caption":      lang["ASSET_NUMBER_TO_CAPTURE"],
                "cellTemplate": () => {
                        if (!this.domain.screenIsViewOnly()) {
                            const record = this.segmentRecord();
                            if (record && record.assetInputType === 'assetNumber') {
                                return 'assetNumberViewTemplate';
                            } else if (record && record.assetInputType === 'assetFamily') {
                                return 'assetFamilyViewTemplate';
                            }
                        }
                    },
                    "editCellTemplate": () => {
                        if (!this.domain.screenIsViewOnly()) {
                            const record = this.segmentRecord();
                            if (record && record.assetInputType === 'assetNumber') {
                              return 'assetNumberEditTemplate';
                            } else if (record && record.assetInputType === 'assetFamily') {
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
        gridConfig.columns = this.getRecordAssetGroupsGridColumns(this.lang());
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
        if (this.segmentRecord()?.assetInputType === 'assetNumber') {
            params.assetNumber = assetValue;
        } else if (this.segmentRecord()?.assetInputType === 'assetFamily') {
            params.assetFamily = assetValue;
        }
        //marker
        this.angularDataService.validateAssetNumberOrFamily(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                this.warningMessage.set(this.getVariMessage(data.message));
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                const gridData = this.domain.recordAssetGroupsGridData();
                const updatedGridData = [...gridData];
                updatedGridData[this.selectedRecordAssetRowIndex()].assetValue = "";
                this.domain.recordAssetGroupsGridData.set(updatedGridData);
            }
        });
    }

    processRecordAssetGroupInfo(newElementToAdd) {
        this.assetSegmentRecordToAdd.set(newElementToAdd);
        this.segmentRecord.set(JSON.parse(newElementToAdd.attributes));
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
        this.domain.recordAssetGroupsGridData.set(this.segmentRecord()?.recordAssetGroupsGrid ? this.segmentRecord()?.recordAssetGroupsGrid : []);
    }

    prepareSubElementsForRecordAsset(elementToView) {
        let subElements:any[] = [];
        if (this.domain.recordAssetGroupsGridData() && this.domain.recordAssetGroupsGridData().length > 0) {
            let groupNames:any[] = [];
            let groupsToShow:any[] = [];
            this.domain.recordAssetGroupsGridData().forEach(record => {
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
        } else if (this.segmentRecord()?.assetInputType == 'undefined') {
            let elem = lodash.cloneDeep(elementToView);
            elem.required = this.segmentRecord()?.required == 'T';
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
        let datagrid = this.recordAssetGroupsGridComponent()?.getGridInstance();
        let currentSelectedRecordInGrid = datagrid.getSelectedRowsData()[0];
        const gridData = this.domain.recordAssetGroupsGridData();
        let actualIndex = gridData.findIndex(item => item.rowId == currentSelectedRecordInGrid.rowId);
        if (actualIndex != -1) {
            const updatedGridData = [...gridData];
            updatedGridData[actualIndex].assetValue = value;
            this.domain.recordAssetGroupsGridData.set(updatedGridData);
            datagrid.selectRowsByIndexes(this.selectedRecordAssetRowIndex());
        }
    }

    deleteElement ( element ) {
        this.messageDialogBoxService.show(this.getVariMessage("CONFIRM_CUSTOM_ELEMENT_DELETE"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let toBeDeletedElems = this.customDataCaptureView.filter(elem => elem.elementId === element.elementId);
                    toBeDeletedElems.forEach(elem => {
                        this.customDataCaptureView.splice(this.customDataCaptureView.indexOf(elem), 1);
                        removeDataSegmentElementFromEditor(elem.id, this.renderer, this.tinyMceEditor()?.editor);
                    });
                    this.originalTimeLapseEvents.update(events =>
                        events.filter(x => x.elementId !== element.elementId)
                    );
                    this.dataModified();
                }
            });
    }

    canEditOrDeleteSpecificInstruction(){
        if(this.domain.screenIsViewOnly() || this.domain.isSpecficInstructionAddToPlan() || this.specificInstructionRecord.businessUnit != this.userData.businessUnit || this.isAuditTrailScreen())
        {
            return false;
        }else{
            return true;
        }
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.specificInstructionAttachment.settings();
        this.specificInstructionAttachmentSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.specificInstructionRecord.attachmentGrp,
            planNumber: this.specificInstructionRecord.planNumber,
            planRevision: this.specificInstructionRecord.planRevision,
            operationCode: this.specificInstructionRecord.operationCode,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.specificInstructionRecord.partNumber,
                null, "Instruction", this.specificInstructionRecord.specInstSn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.specificInstructionAttachmentSettings],
            this.specificInstructionAttachment.attachmentService,
            this.specificInstructionAttachment.lang()
        );
    }

    getInstructionHtmlAfterRemovingSpecInstDataSegmentTag(editorElement) {
        let editorElementCopy = $(editorElement).clone(true);
        if ($(editorElementCopy).find('spec-inst-with-ds-element').length > 0) {
            $(editorElementCopy).find('spec-inst-with-ds-element').remove();
        }
        $(editorElementCopy).removeClass('specInstWithDataSegments');
        return editorElementCopy[0].innerHTML;
    }

    checkForDuplicateCustomElement(elementId) {
        let editorElement = getTinyMCEEditorHtmlElement(this.tinyMceEditor()?.editor)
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

    dataModified(): void {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.cancelChanges();
            this.domain.screenIsViewOnly.set(true);
            this.checkForEditable();
            return;
        }
        this.domain.isDataModified.set(true);
        this.domain.createNewDisable.set(true);
        this.domain.deleteDisable.set(true);
        this.domain.saveDataDisable.set(false);
        // WR-2019-MFG-PLAN-0031.07
        const currentRecord = this.domain.currentSelectedSpecificInstructionRecord();
        if (currentRecord.planNumber && currentRecord.planApprovalStatus == null
                || currentRecord.planApprovalStatus == undefined) {
            const updatedRecord = {...currentRecord, planApprovalStatus: "NEW"};
            this.domain.currentSelectedSpecificInstructionRecord.set(updatedRecord);
        }
        if(this.specificInstructionRecord.specInstSn > 0) {
            this.lockRecord(this.specificInstructionRecord.specInstSn, this.domain);
        }
    }

    getAndInitializeRecord() {
        // specInstSn is unique only within a BU, so re-select by identity, not list[0].
        const selected = this.domain.currentSelectedSpecificInstructionRecord();
        const selectedPk = selected?.snSpecInstructionsPk;
        const selectedBu = selected?.businessUnit;
        const selectedSn = selected?.specInstSn;
        const matches = (rec) =>
            (selectedPk != null && rec.snSpecInstructionsPk === selectedPk)
            || (rec.specInstSn === selectedSn && rec.businessUnit === selectedBu);

        let params = {
            "rStatus":       selected.RStatus,
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.usingChildren(),
            "specInstSn":    selectedSn
        };

        this.angularDataService.getSpecificInstructionQueryResult(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                this.warningMessage.set(data.message);
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage()), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                const refreshed = data.specificInstructionList?.find(matches);
                if (refreshed) {
                    this.domain.currentSelectedSpecificInstructionRecord.set(refreshed);
                }
            }
            this.initializeVariables();
            if (this.specificInstructionRecord?.specInstSn > 0) {
                this.checkAndSubscribeToLock(this.specificInstructionRecord.specInstSn);
            }
        });
    }

    showSegmentLabelEditModal(elementId: number, currentLabel: string): void {
        if (this.domain?.screenIsViewOnly()) return;
        this._segmentLabelEditElementId = elementId;
        this.segmentLabelEditValue = currentLabel || '';
        showModal('#segmentLabelEditModal');
    }

    confirmSegmentLabelEdit(): void {
        hideModal('#segmentLabelEditModal');
        this.updateSegmentLabel(this._segmentLabelEditElementId, this.segmentLabelEditValue);
        this.refreshSegmentLabelInEditor(this._segmentLabelEditElementId, this.segmentLabelEditValue);
        this.updateSpecificInstructionText();
    }

    private refreshSegmentLabelInEditor(elementId: number, newLabel: string): void {
        const editorBody = this.tinyMceEditor()?.editor?.getBody();
        if (!editorBody) return;
        const specInstElements = editorBody.querySelectorAll('spec-inst-with-ds-element');
        Array.from(specInstElements).forEach((el: Element) => {
            const listJson = el.getAttribute('custom-element-list');
            if (!listJson) return;
            try {
                const list = JSON.parse(listJson);
                const item = list.find((i: any) => i.elementId == elementId);
                if (item) {
                    item.segmentLabel = newLabel;
                    el.setAttribute('custom-element-list', JSON.stringify(list));
                }
            } catch (e) {}
        });
    }

}


