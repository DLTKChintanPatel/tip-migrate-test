import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, NgZone, QueryList, ViewChild, ViewChildren, SecurityContext } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { StateParams } from "@uirouter/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { ExtendedNonconform, ExtendedNonconformanceDTO, ExtendedStringCodes, GCauseCodesExtended, GDefectCodesExtended, GDispCodesExtended, NcLineItem, NcTaskPlanExtended, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import NonconformanceService from "../nonconformance.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NcTypeSetupDomain } from "../ncAdministration/ncTypeSetup/ncTypeSetup.domain";
import NonconformanceDomain from "../nonconformance.domain";
import { NcDispositionService } from "./ncDisposition.service";
import { GridComponent, gridDoubleClick } from "../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { RichTextEditorService } from "src/sm_client/app/utils/editor/rich-text-editor.service";
import { EditorUsagePattern } from "src/sm_client/app/utils/editor/rich-text-editor.types";
import { TipAdminUiDrawerComponent } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { DefectCodeResponseDTO } from "src/sm_client/app/common/dataservice/dto/defectCodeResponseDTO.model";
import { DispositionCodeResponseDTO } from "src/sm_client/app/common/dataservice/dto/dispositionCodeResponseDTO.model";
import lodash from "lodash";
import { TipGridColumn, TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import {getAdditionalDmWhereUsedData, sortByLetter} from "src/sm_client/app/utils/tipUtils";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { NcTypeTaskPlanTemplate } from "src/sm_client/app/common/dataservice/domain/ncTypeTaskPlanTemplate.model";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipUiSortableOptions } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import $log from 'hlog';
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { dateToFrmtDate, dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { NclineDListDTO } from "src/sm_client/app/common/dataservice/dto/nclineDListDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { NcTaskPlanTemplateResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateResponseDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { NcTaskPlanTemplateLower } from "src/sm_client/app/common/dataservice/domain/ncTaskPlanTemplateLower.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { from, EMPTY, Observable, Observer, Subscription } from "rxjs";
import { switchMap, catchError, finalize } from "rxjs/operators";
import { ChangeDetectionService } from "src/sm_client/app/utils/performance/change-detection.service";
import { LoggingService } from "src/sm_client/app/utils/performance/logging.service";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { NcTaskPlanUpdateDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanUpdateDTO.model";
import { NcTaskPlanDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanDTO.model";
import { NcTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";
import { TcBOMDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMDrilldownRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { ItemMasterDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { Ncline } from "src/sm_client/app/common/dataservice/domain/ncline.model";
import { NclineC } from "src/sm_client/app/common/dataservice/domain/nclineC.model";
import { StandardDispositionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardDispositionListRequestDTO.model";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { NcLetterAndLineRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncLetterAndLineRequestDTO.model";
import { NcLineDTO } from "src/sm_client/app/common/dataservice/dto/ncLineDTO.model";
import { NclineD } from "src/sm_client/app/common/dataservice/domain/nclineD.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { ValidatePartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { TipQaUiComponent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { SimpleCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/simpleCodeRequestDTO.model";
import { NcDispositionManagerSaveRequestDto } from "src/sm_client/app/common/dataservice/dto/ncDispositionManagerSaveRequestDTO.model";
import { NcSerialMaster } from "src/sm_client/app/common/dataservice/domain/ncSerialMaster.model";
import { NonconformanceDispositionManagerDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceDispositionManagerDTO.model";
import { DispositionManagerRequestDTO } from "src/sm_client/app/common/dataservice/dto/dispositionManagerRequestDTO.model";
import { NcSerialCls } from "src/sm_client/app/common/dataservice/domain/ncSerialCls.model";
import { NcSerialDispListDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialDispListDTO.model";
import { NcSerialDisp } from "src/sm_client/app/common/dataservice/domain/ncSerialDisp.model";
import { NcSerialCreateDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateDTO.model";
import { StandardDispDTO } from "src/sm_client/app/common/dataservice/dto/standardDispDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { UpdateTraceSplitRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateTraceSplitRequestDTO.model";
import { TraceableElementDTO } from "src/sm_client/app/common/dataservice/dto/traceableElementDTO.model";
import { NcTraceableHistoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTraceableHistoryRequestDTO.model";
import { NcTraceableHistObj } from "src/sm_client/app/common/dataservice/dto/ncTraceableHistObj.model";
import { NcClsLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncClsLetterRequestDTO.model";
import { getSnFromNumber } from "src/sm_client/app/utils/stringUtils";
import Query from "devextreme/data/query"
import { NcTypeExtDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ReassigneeFindFormComponent } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { DataSegmentFindFormComponent } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { GRID_CONTAINERS_GENERIC_NAMES, TIP_POPUP_CODE_TYPES, TIP_POPUP_IDS } from "../../common/enums-angular";
import { PopupAdditionalParamsType } from "../../tipBasicComponents/tip-popup/tip-popup.component";
import { NcTypeListModal, NcTypeListParams } from "../../common/ncTypeListModal/ncTypeListModal.component";
import { NcTypeRecResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRecResponseDTO.model";

interface NcSerialDisposition extends NcSerialMaster {
    serialNumber?: string;
    ncLetter?: string;
}

interface ExtendedNcDispositionManager extends NonconformanceDispositionManagerDTO {
    actionCompleteBool?: boolean;
    actionCompleteIsEditable?: boolean;
    actionCompleteOriginal?: string;
    updateDateActionCompleted?: boolean;
    inspectionCompleteBool?: boolean;
    inspectionCompleteIsEditable?: boolean;
    inspectionCompleteOriginal?: string;
    updateDateInspected?: boolean;
}

@Component({
    selector: 'nc-disposition',
    templateUrl: './ncDisposition.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NcDispositionComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    /** Array to track active timers for proper cleanup */
    private cleanupTimers: number[] = [];
    
    // Using standardized SubSink from BaseComponentController
    // The inherited properties 'subSink' and 'componentDestroyed' are used for subscription management

/**
 * Handles operation errors with consistent error handling
 * @param error The error that occurred
 */
private handleOperationError(error: any): void {
    this.cdService.runInsideAngular(() => {
        this.loggingService.error('Operation error:', error);
        const errorMessage = error?.message || this.vari[0].UNEXPECTED_ERROR;
        this.tipSharedService.messageDialogBoxService.show(errorMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        this.detectChanges();
    });
}

/**
 * Creates a managed timeout that is automatically tracked and cleaned up when component is destroyed
 * Uses standardized componentDestroyed flag from BaseComponentController
 * @param callback Function to execute after delay
 * @param delay Delay in milliseconds
 * @param description Optional description for debugging
 * @returns The timer ID, automatically tracked for cleanup
 */
private createManagedTimeout(callback: () => void, delay: number, description?: string): number {
    // Skip if component is already destroyed
    if (this.componentDestroyed) return 0;
    
    const timerId = setTimeout(() => {
        // Check component state before executing callback
        if (this.componentDestroyed) return;
        
        // Execute the callback
        callback();
        
        // Self-cleanup from tracking array when timer completes
        const index = this.cleanupTimers.indexOf(timerId);
        if (index !== -1) {
            this.cleanupTimers.splice(index, 1);
        }
    }, delay);
    
    // Add to tracking array for cleanup during component destruction
    this.cleanupTimers.push(timerId);
    
    if (description) {
        console.debug(`Created managed timeout [${timerId}]: ${description}`);
    }
    
    return timerId;
}

/**
 * Creates a managed subscription that is automatically tracked and cleaned up when component is destroyed
 * Uses standardized SubSink from BaseComponentController
 * @param observable The observable to subscribe to
 * @param observer The observer object with next, error, and complete handlers
 * @param description Optional description for debugging
 * @returns The subscription, automatically tracked for cleanup
 */
private createManagedSubscription<T>(observable: Observable<T>, 
                                    observer: Partial<Observer<T>>, 
                                    description?: string): Subscription {
    // Skip if component is already destroyed
    if (this.componentDestroyed) {
        console.debug('Component already destroyed, skipping subscription');
        return new Subscription(); // Return a dummy subscription
    }
    
    // Create enhanced observer with safety checks
    const safeObserver: Partial<Observer<T>> = {
        next: (value: T) => {
            // Skip if component is destroyed
            if (this.componentDestroyed) return;
            
            // Call original next handler if provided
            if (observer.next) {
                observer.next(value);
            }
        },
        error: (error: any) => {
            // Always log the error, even if component is destroyed
            console.error(`Error in subscription${description ? ' [' + description + ']' : ''}:`, error);
            
            // Call original error handler if provided
            if (observer.error && !this.componentDestroyed) {
                observer.error(error);
            }
        },
        complete: () => {
            // Call original complete handler if provided
            if (observer.complete && !this.componentDestroyed) {
                observer.complete();
            }
        }
    };
    
    // Create subscription
    const subscription = observable.subscribe(safeObserver);
    
    // Add to standardized SubSink for automatic cleanup
    this.subSink.add(subscription);
    
    if (description) {
        console.debug(`Created managed subscription: ${description}`);
    }
    
    return subscription;
}
    
    /**
 * Safely triggers change detection only if the component is not destroyed
 * Uses standardized componentDestroyed flag from BaseComponentController
 * @returns true if change detection was triggered, false if component was destroyed
 */
private detectChanges(): boolean {
    return this.cdService.detectChanges(
        this.cdr, 
        this.componentDestroyed,
        'NcDisposition'
    );
}

    // Removed duplicate implementation of createManagedTimeout
    
    // Removed duplicate implementation of createManagedSubscription
    
    /**
     * Configurable debounce time for editors in milliseconds
     * Used to improve performance by reducing the frequency of updates
     */
    private readonly editorDebounceTime = 300;

    /**
     * Configures an editable HTML editor component with comments-style settings
     * @param editorComponent The HTML editor component to configure
     * @param propertyName Optional property name to update when content changes
     * @param height Optional height for the editor (defaults to 250px)
     */
    /**
     * Configures an editable HTML editor component with comments-style settings
     * Using the standardized editor configuration for consistent behavior
     * @param editorComponent The HTML editor component to configure
     * @param propertyName Property name to update with content changes
     * @param height Optional height for the editor (defaults to 250px)
     */
    private configureEditableCommentsEditor(
        editorComponent: DxHtmlEditorComponent, 
        propertyName?: string,
        height: number = 250
    ): void {
        this.richTextEditorService.initializeWhenDataReady({
            editor: editorComponent,
            options: {
                usagePattern: EditorUsagePattern.COMMENTS,
                height: height,
                debounceTime: this.editorDebounceTime,
                skipSanitizationDuringTyping: true, // Skip sanitization while typing for better performance
                onContentReady: () => {
                    // Mark for change detection only when content is ready
                    if (!this.componentDestroyed) {
                        this.cdr.markForCheck();
                    }
                },
                onContentChanged: (content) => {
                    // Only update if content is valid and component is still alive
                    if (this.componentDestroyed) return;
                    
                    if (content !== null && content !== undefined && propertyName) {
                        // Sanitize HTML content to prevent XSS attacks
                        const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                        if (sanitizedContent || content === '') {
                            this[propertyName] = sanitizedContent;
                            this.dataModified();
                        }
                    }
                },
                initialContent: propertyName && this[propertyName] ? this[propertyName] : ''
            },
            isDataLoaded: true,
            onInitialized: () => {
                if (!this.componentDestroyed) {
                    this.cdr.markForCheck();
                }
            },
            onError: (error) => {
                this.loggingService.error('Error initializing editor', error);
            }
        });
    }

    /**
     * Configures a read-only HTML editor component with standard settings
     * @param editorComponent The HTML editor component to configure
     * @param height Optional height for the editor (defaults to 250px)
     */
    /**
     * Configures a read-only HTML editor component with standard settings
     * Using the standardized editor configuration for consistent behavior
     * @param editorComponent The HTML editor component to configure
     * @param height Optional height for the editor (defaults to 250px)
     */
    private configureReadOnlyEditor(
        editorComponent: DxHtmlEditorComponent,
        height: number = 250
    ): void {
        this.richTextEditorService.initializeWhenDataReady({
            editor: editorComponent,
            options: {
                usagePattern: EditorUsagePattern.READ_ONLY,
                height: height,
                onContentReady: () => {
                    // Mark for change detection only when content is ready
                    if (!this.componentDestroyed) {
                        this.cdr.markForCheck();
                    }
                }
            },
            isDataLoaded: true,
            onInitialized: () => {
                if (!this.componentDestroyed) {
                    this.cdr.markForCheck();
                }
            }
        });
    }

    @ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;
	@ViewChild('serialAssignGrid') serialAssignGrid: GridComponent;
	@ViewChild('dispositionManagerGrid') dispositionManagerGrid: GridComponent;
	@ViewChild('loginIdGrid') loginIdGrid: GridComponent;
	@ViewChild('traceGrid') traceGrid: GridComponent;
	@ViewChild('assignGrid') assignGrid: GridComponent;
	@ViewChild('standardDispoGrid') standardDispoGrid: GridComponent;
	@ViewChild('dispositionManagerAuditGrid') dispositionManagerAuditGrid: GridComponent;
	@ViewChild('llBomListGrid') llBomListGrid: GridComponent;
	@ViewChild('taskPlanTemplateUpperGrid') taskPlanTemplateUpperGrid: GridComponent;
	@ViewChild('taskPlanTemplateLowerGrid') taskPlanTemplateLowerGrid: GridComponent;
	@ViewChild('ncTraceableHistoryGrid') ncTraceableHistoryGrid: GridComponent;
	ncTraceableHistoryGridHelper: GridHelper;
	llBomListGridHelper: GridHelper;

    @ViewChild("ncDescriptionAttachment") ncDescriptionAttachment: TipAttachmentBarComponent;
    @ViewChild("actionNeededAttachment") actionNeededAttachment: TipAttachmentBarComponent;
    @ViewChild("actionTakenAttachment") actionTakenAttachment: TipAttachmentBarComponent;
    @ViewChild("standardDispoAttachment") standardDispoAttachment: TipAttachmentBarComponent;
    @ViewChild("addLetterNcDescriptionAttachment") addLetterNcDescriptionAttachment: TipAttachmentBarComponent;
    @ViewChild("actionNeededAuditAttach") actionNeededAuditAttach: TipAttachmentBarComponent;
    @ViewChild("actionTakenAuditAttachment") actionTakenAuditAttachment: TipAttachmentBarComponent;
    @ViewChild("closureAttachment") closureAttachment: TipAttachmentBarComponent;
    @ViewChild("ncTaskPlanTemplateAttachment") ncTaskPlanTemplateAttachment: TipAttachmentBarComponent;
	dispositionAttachSettings: TipAttachmentSettings;
	standardDispoAttachSettings: TipAttachmentSettings;
	investigationAttachSettings: TipAttachmentSettings;
	ncDescriptionAttachSettings: TipAttachmentSettings;
	actionNeededAttachSettings: TipAttachmentSettings;
	actionTakenAttachSettings: TipAttachmentSettings;
	addLetterNcDescriptionAttachSettings: TipAttachmentSettings;
	actionNeededAuditAttachSettings: TipAttachmentSettings;
	actionTakenAuditAttachSettings: TipAttachmentSettings;
	closureAttachmentSettings: TipAttachmentSettings;
	ncTaskTemplateCodeAttachSettings: TipAttachmentSettings;
    ncDescAttachmentSettings: TipAttachmentSettings;

    @ViewChild("ncDescriptionComments") ncDescriptionComments: DxHtmlEditorComponent;
    @ViewChild("actionNeededComments") actionNeededComments: DxHtmlEditorComponent;
    @ViewChild("actionTakenComments") actionTakenComments: DxHtmlEditorComponent;
    @ViewChild("standardDispoComments") standardDispoComments: DxHtmlEditorComponent;
    @ViewChild("addLetterNcDescriptionComments") addLetterNcDescriptionComments: DxHtmlEditorComponent;
    @ViewChild("actionNeededAuditComments") actionNeededAuditComments: DxHtmlEditorComponent;
    @ViewChild("actionTakenAuditComments") actionTakenAuditComments: DxHtmlEditorComponent;
    @ViewChild("closureComments") closureComments: DxHtmlEditorComponent;
    @ViewChild("ncTaskTemplateComments") ncTaskTemplateComments: DxHtmlEditorComponent;

    @ViewChild(TipAdminUiDrawerComponent) adminUiDrawer: TipAdminUiDrawerComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    addedNewLine: boolean;
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element)
    }
    
	
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
	@ViewChild("partNumberFindFormDisp") set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }

    ncTypeListModal = new LazyLoadedChildHelper<NcTypeListModal>();
    @ViewChild("ncTypeListModal") set ncTypeListModalInit(element: NcTypeListModal) {
        this.ncTypeListModal.componentSetter(element);
    }

    sortableOptionsGeneralView: TipUiSortableOptions;
    sortableOptionsSubAssyView: TipUiSortableOptions;
    sortableOptionsPopupView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    sortableOptionsChildView: TipUiSortableOptions;
	generalView: TipQaUiElement[] = [];
	standardView: TipQaUiElement[] = [];
	subAssyView: TipQaUiElement[] = [];
	childView: TipQaUiElement[] = [];

	stateName: string;
	processClick: boolean = false;
	isCreateApprovalGroup: boolean = false;
	llBomListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
	llBomListGenericName: string;
	standardDispoGridContainer: string = 'standardDispoGridContainer';
	serialAssignGridContainer: string = 'serialAssignGridContainer';
	traceGridContainer: string = 'traceGridContainer';
	assignGridContainer: string = 'assignGridContainer';
	loginIdContainer: string = 'loginIdContainer';
	dispositionManagerGridContainer: string = 'dispositionManagerGridContainer';
	dispositionManagerAuditGridContainer: string = 'dispositionManagerAuditGridContainer';
	internalUser: boolean;
	screenPerm: boolean;
	serialAssignGridData: NcSerialDisposition[] = [];
	traceGridData: NcSerialDisposition[] = [];
	assignGridData: NcSerialDisposition[] = [];
	serialAssignGridConfig: TipGridConfig<NcSerialDisposition>;
	traceGridConfig: TipGridConfig<NcSerialDisposition>;
	assignGridConfig: TipGridConfig<NcSerialDisposition>;
	userClickedOkayForNcInvestWarning: number[] = [];
	currentLetterScope: {currentNumber?: number; letterHighest?: string; highestLine?: string; lineNumber?: number } = {"currentNumber": 0, "letterHighest": ""};
	ncLineItem: NcLineItem = {};
	isFirstLoad: boolean = false;
	taskPlanEnable: boolean = false;
	isStandardTextUsed: boolean = false;
    detailTaskPlanReqChanged = false;
	hasDependency: boolean = true;
	dispositionManagerIsIncomplete: boolean = true;
	ncDescriptionMemoIsReadOnly: boolean = true;
	actionNeededMemoIsReadOnly: boolean = true;
	actionTakenMemoIsReadOnly: boolean = true;
	cannotDelete: boolean = true;
	useDispositionManager: boolean = false;
	usePreviousDispositionRecord: boolean = false;
	isMutipleReceiverAttachedWithNC: boolean = false;
	textLoadedSet: Set<number> = new Set();
	investTextLoadedSet: Set<number> = new Set();
	stateParams: StateParams;
	fromWOStatus: boolean;
	ipStateData: any
	currentNumber: number;
	ncsn: number;
	previousDisposition: string = "";
	previousActionNeededMemo: string = "";
	previousActionTakenMemo: string = "";
	previousOriginalActionNeededMemo: string = "";
	previousOriginalActionTakenMemo: string = "";
	taskCodeMessage: string;
	isMultipleWorkOrderAttachedWithNC: boolean = false;
	isMultiWorkWithZeroSplit: boolean = false;
	isQtyReadOnly: boolean = false;
	isPrefillComment: boolean = false;
	taskTemplateModalOpened: boolean = false;
	acceptedWarning: boolean = false;
	finishedLoadingDefDispDesc: boolean = true;
	defectCodes: DefectCodeResponseDTO[] = [{"defectCode": '', "defLongDesc": ''}];
	defectCode: DefectCodeResponseDTO = {};
	dispositionCodes: DispositionCodeResponseDTO[] = [];
	ncTraceableHistoryGridContainer: string;
	ncTraceableHistoryGenericName: string;
	dataLoading: boolean;
	ncTypeTaskPlanTemplates: NcTypeTaskPlanTemplate[];
	serialNumber: string;
	ncStdDisElement: TipQaUiElement;
	addApprovalGrp: boolean;
	letterList: string[];
	navigateBtnClick: boolean;
	checkForTaskPlan: boolean;
    ncDomainData: ExtendedNonconformanceDTO;
    canEditThisStatus: boolean;
    canEditWithoutReverse: boolean;
    isNcNonTraceable: boolean;
    originalActionNeededMemo: string;
    originalActionTakenMemo: string;
    actionNeededMemo: string;
    actionTakenMemo: string;
    currentLineIndex: number;
    onProcess: boolean;
    origIdx: number;
    forceProcessChildNc: boolean;
    showOverWriteTaskPlan: boolean;
    forceNavigate: boolean;
    taskPlanTemplates: NcTaskPlanTemplateResponseDTO[];
    taskPlanTemplateUpperGridConfig: TipGridConfig<NcTaskPlanTemplateResponseDTO>;
    taskPlanTemplateLowerGridConfig: TipGridConfig<NcTaskPlanTemplateLower>;
    taskPlanTemplateLower: NcTaskPlanTemplateLower[];
    taskPlanTemplateUpperGridContainer: string;
    taskPlanTemplateLowerGridContainer: string;
    ncTaskTemplateCodeText: string;
    ncTaskPlanGridData: NcTaskPlanDTO[];
    llBomListGridData: SnBomLower[];
    llBomListGridConfig: TipGridConfig<SnBomLower>;
    selectLlBomResolve: (value: SnBomLower[] | PromiseLike<SnBomLower[]>) => void
    llBomModalOkEnabled: boolean;
    originalNcDescriptionMemo: string;
    ncDescription: string;
    originalncDescriptionMemo: string;
    nextStatusAssignee: string;
    loginIdGridData: GApprGroupsToLoginRel[];
    loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    doValidateDispositionCodes: boolean;
    assignToTemp: string;
    selectedLetter: string;
    isStatusViewOnly: boolean;
    autoAssignSerial: boolean;
    canDelete: boolean;
    saveCancelQtyDisable: boolean;
    isSplitDisabled: boolean;
    ncDispositionManagerData: ExtendedNcDispositionManager[];
    dispositionManagerGridConfig: TipGridConfig<ExtendedNcDispositionManager>;
    dispositionManagerAuditGridConfig: TipGridConfig<ExtendedNcDispositionManager>;
    selectedDisposition: ExtendedNcDispositionManager;
    dispositionCode: string;
    previousNcDescriptionAttachmentGrp: number;
    previousActionNeededAttachmentGrp: number;
    previousActionTakenAttachmentGrp: number;
    disableDisposition: boolean;
    currentRowIsReadOnly: boolean;
    actionNeededMemoTextAudit: string;
    actionTakenMemoTextAudit: string;
    defectQty: number;
    addLetterNcDescription: string;
    letterHighest: string;
    tempHighestLetter: string;
    ncLetters: NcLineDTO[];
    ncLetter: string;
    taskCode: string;
    ncLetterLine: number;
    ncDispositionData: NcDispositionManagerSaveRequestDto;
    descriptionMtsn: number;
    descriptionAttachGrp: number;
    ncDispositionManagerAuditData: NonconformanceDispositionManagerDTO[];
    moveData: NcSerialDisposition[];
    ncSerialMasterListBasedOnLetterForAssign: NcSerialMaster[];
    ncSerialMasterListBasedOnLetterForTrace: NcSerialMaster[];
    ncSerialClsList: NcSerialCls[];
    moveDataTransSn: number[];
    originalSerialAssignGridData: NcSerialDisposition[];
    standardDispoGridData: StandardDispDTO[];
    standardDispoGridConfig: TipGridConfig<StandardDispDTO>;
    standardDispoModalValue: string;
	standardDispAttachTemplate: number;
    continueWithoutSaving: boolean;
    zoomElement: TipQaUiElement;
    splitQty: number;
    ncTraceableHistoryFilterPart: boolean;
    ncTraceableHistoryFilterDisp: boolean;
    ncTraceableHistoryData: NcTraceableHistObj[];
    ncTraceableHistoryGridConfig: TipGridConfig<NcTraceableHistObj>;
    closureCommentsModel: string;
    thisContext: any;
    readOnlyForSupplierRestrictedUser: boolean;
    dispositionManagerIndex: number;
    splittedWarningMsgs: string[];
    prevClsAttachGrp: number;
    ncLineItemCauseCodesList: GCauseCodesExtended[];
    isNcNewLineAdded: boolean; 
    processChildNcPending: boolean = false;
    
	// Using the inherited componentDestroyed flag from BaseComponentController

	constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public ncTypeSetupDomain: NcTypeSetupDomain,
        public nonconformanceService: NonconformanceService, 
        private ncDispositionService: NcDispositionService,
        private cdr: ChangeDetectorRef,
        private cdService: ChangeDetectionService,
        private loggingService: LoggingService,
        private richTextEditorService: RichTextEditorService,
        private sanitizer: DomSanitizer) {
		super('ncDisposition', domain, tipSharedService, notificationService, nonconformanceService);
		
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.screenPerm = this.userData.menuAccessMap.NCtsDisposition349 && this.userData.menuAccessMap.NCtsDisposition349.accessType == 'E';
        this.isFromNcUIConfig = false;
        this.domain.defaultContacts = [];
        this.textLoadedSet = new Set();
        this.investTextLoadedSet = new Set();

        this.domain.isNcUpdating = false;
        this.domain.dispositionManagerDispositionChanged = false;

        this.taskCodeMessage = this.vari[0].SELECTION_SETS_FLAGS_ON_GRID;
        this.ncRecord = {};
        this.ncType = {};
        this.ncPwAdmin = {};
        this.domain.updateNcType = this.updateNcType.bind(this);
        this.thisContext = this;
        this.llBomListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LL_BOM_DISP_LIST_GRID_CONTAINER;
        this.taskPlanTemplateUpperGridContainer = 'taskPlanTemplateUpperGridContainer';
        this.taskPlanTemplateLowerGridContainer = 'taskPlanTemplateLowerGridContainer';
        this.ncTraceableHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.NC_TRACEABLE_HISTORY_GRID_CONTAINER;
        this.ncTraceableHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.NC_TRACEABLE_HISTORY_GRID_GENERIC_NAME;
	}

	ngOnInit(): void {
		super.onInit();
        this.siState = this.domain.getSiStateData();
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
		this.stateParams = this.tipSharedService.uiRouter.globals.params;
        this.fromWOStatus = this.stateParams.linkFromWO;
        this.ipStateData = this.stateParams.ipStateData;
        this.currentNumber = this.stateParams.currentNumber;
        this.ncsn = this.stateParams.ncsn;
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.stateParams.stateToReturn;

        if (this.stateName.includes('nctypesetupuiconfig')) {
            this.isFromNcUIConfig = true;
            this.domain.clear();
            this.domain.setNcType(this.ncTypeSetupDomain.ncType);
            this.domain.ncTypeObject = this.ncTypeSetupDomain.ncType;
        }
		
        this.getDefectCodes().then(data => {
            if (data && data.length) {
                for (let i = 0; i < data.length; i++) {
                    this.defectCodes.push(data[i]);
                }
            }
            this.defectCode = lodash.cloneDeep(this.defectCodes[0]);
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly(true);
        });
		
		this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });
		
		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "RECORD_CHANGED", () => {
            //Called from UI config tab of NC Type Setup
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });
		
		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });
		
		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });
		
		this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
            if (!this.useDispositionManager) {
                this.saveData(false, true, false, true).catch(() => {
                });
            } else {
                this.saveDataForDispositionManager();
            }
        });
		
		this.subscribeToEventQueueService(this.domain, "NC_RECORD_PROCESS", () => {
            this.process();
        });
		
		this.subscribeToEventQueueService(this.domain, "NC_MODIFY_KEY_DATA_UPDATED", () => {
            this.getAllocatedBasedOnLetter();
        });

		this.subscribeToEventQueueService(this.ncTypeSetupDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

		this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

		this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'ESCAPE_PRESSED_MODAL_CLOSED', () => {
            if (this.taskTemplateModalOpened) {
                this.taskTemplateModalOpened = false;
                this.moveToTaskPlan();
            }
        });

        this.subscribeToEventQueueService(this.domain, "POP_UP_DATA_OK_CLICKED", () => {
            this.popupDataOkclicked();
        });

        this.subscribeToEventQueueService(this.domain, "POP_UP_DATA_CANCEL_CLICKED", () => {
            this.popupDataCancelclicked();
        });
		
        if (this.stateParams.reverse) {
            this.handleReverse();
        }

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });
	}

	/**
     * Safely triggers change detection only if the component is not destroyed
     * @returns true if change detection was triggered, false if component was destroyed
     */
    // Removed duplicate implementation of detectChanges()

	ngOnDestroy(): void {
		try {
            // Clean up any pending timers
            if (this.cleanupTimers.length > 0) {
                console.debug(`Cleaning up ${this.cleanupTimers.length} timers on component destruction`);
                this.cleanupTimers.forEach(timerId => {
                    clearTimeout(timerId);
                });
                this.cleanupTimers = [];
            }
            
            // Clean up service subscriptions using the new cleanup method
            if (this.ncDispositionService && typeof this.ncDispositionService.cleanup === 'function') {
                this.ncDispositionService.cleanup();
            }
        } catch (err) {
            console.error('Error during component cleanup:', err);
        } finally {
            // Call parent onDestroy which handles SubSink cleanup and sets componentDestroyed flag
            super.onDestroy();
        }
	}

	ngAfterViewInit(): void {
		this.llBomListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.llBomListGridContainer, this.llBomListGenericName, this.llBomListGrid.getGridInstance());
		this.ncTraceableHistoryGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ncTraceableHistoryGridContainer, this.ncTraceableHistoryGenericName, this.ncTraceableHistoryGrid.getGridInstance());
        this.setEditorConfigForTemplateSelect();
        this.setEditorConfigForStandardDisp();
        this.setEditorConfigForAddLetterNcDescription();
        this.setEditorConfigForActionNeededMemoAudit();
        this.setEditorConfigForActionTakenMemoAudit();
        this.setEditorConfig();
        if (this.stateName.includes('nctypesetupuiconfig')) {
            this.setLanguageFromUiConfiguration();
        }
        
        if (this.isFromNcUIConfig && this.userData.isWebAdmin) {
            this.adminUiDrawer.handleAdminUIPaneOpenClose("NCDispositionId", false);
        }
		
        this.setIsStatusViewOnly(false);
        this.loadData();

        this.updateProcessEnabled();

        if (this.vari) {
            this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        }
	}
	
	setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "ncTypeSetupDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }

        GridHelper.updateGridColumns(this.serialAssignGrid, this.ncDispositionService.getSerialAssignGridColumns(this.vari[0]));
    }

    updateProcessEnabled(): void {
        this.domain.setProcessEnabled(!this.dispositionManagerIsIncomplete && this.domain.userHasEditAccess
                && this.ncRecord.ncStatus == 'WD' && this.screenPerm && this.ncPwAdmin.allowProcDis == 'T' && this.domain.relatedNcTypeAllowsEdit);
    }

    updateNcLineItem(): void {
        let currentNumber = (this.currentNumber && this.currentNumber > -1) ? 
            this.currentNumber : 
            (this.domain.currentSelectedLetter) ? 
                this.getCurrentSelectedLetterIndex() : 0;
        this.ncLineItem = this.getNCLineDisposition(currentNumber);
        this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
        this.populateCodes();
    }

    loadData(): void {
        let isFromChildNc: boolean = !objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData) &&
                this.domain.getNcData().ncRecord.ncsn == this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncsn;
        if (this.ncsn && !isFromChildNc) {
            let request: NonconformanceGetRequestDTO = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           this.ncsn,
                "isNcViewOnly":   false,
                "securityGroups": this.userData.securityGroups,
            };
            this.nonconformanceService.getNcRecord(request)
                .subscribe(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data);
                        this.ncData = this.domain.getNcData();
                        this.ncDataCopy = lodash.cloneDeep(this.ncData);
                        this.ncData.nclines = sortByLetter(this.ncData.nclines, item => item.ncLetter);
                        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
                        this.domain.setNcType(this.ncType);
                        this.domain.ncTypeObject = this.ncType;
                        this.ncRecord = this.ncData.ncRecord;
                        this.updateNcLineItem();
                        this.updateWithNcRecord(this.ncRecord); // TESTING THIS
                    }
                });
        }

        // No need to check where it came from, ncList always loads current record
        this.dataLoading = true;
        this.ncData = this.domain.getNcData();
        this.ncDataCopy = lodash.cloneDeep(this.ncData);
        this.ncRecord = this.ncData.ncRecord;
        this.getNcTypeTaskPlanTemplates().then(ncTypeTaskPlanTemplates => {
            this.ncTypeTaskPlanTemplates = ncTypeTaskPlanTemplates;
        });
        // }
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        this.ncPwAdmin = this.domain.getPwAdmin();
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }
        if(isFromChildNc) {
            this.handleChildNcCreation();
        }
        if (this.ncRecord) {
            this.useDispositionManager = this.ncType.activateDispositionManager === 'T' && this.ncRecord.ncSerials !== 'F' && this.ncRecord.ncQtyNc === 1;

            if(!isFromChildNc) {
                this.updateNcLineItem();
            }

            // BEGIN FROM DISPOSITION MANAGER
            if (this.useDispositionManager) {
                this.serialNumber = this.ncData.serialMaster[0].serialNumber;
                let nonconformanceGetRequestDto: NonconformanceGetRequestDTO = {};
                nonconformanceGetRequestDto.businessUnit = this.userData.businessUnit;
                nonconformanceGetRequestDto.loginId = this.userData.loginId;
                nonconformanceGetRequestDto.ncsn = this.ncRecord.ncsn;
                this.getDispositionManagerData(nonconformanceGetRequestDto);
                this.getDispositionCodes(this.ncData.ncTypeObject.useDisToTypRel).then(data => {
                    if (data && data.length) {
                        for (let i = 0; i < data.length; i++) {
                            this.dispositionCodes.push(data[i]);
                        }
                    }
                });
                // Using the change detection service for optimized zone handling
                this.cdService.runOutsideAngular(() => {
                    /**
                     * Using dual cleanup pattern for timers:
                     * 1. Self-removal from tracking array when complete
                     * 2. Component destruction cleanup via ngOnDestroy
                     */
                    const timerId = setTimeout(() => {
                        // Skip processing if component already destroyed
                        if (this.componentDestroyed) return;
                        
                        this.setEditorConfigForNcDesc();
                        this.setEditorConfigForActionNeededMemo();
                        this.setEditorConfigForActionTakenMemo();
                        
                        // Part 1 of dual cleanup: Self-removal from tracking array
                        const index = this.cleanupTimers.indexOf(timerId);
                        if (index !== -1) {
                            this.cleanupTimers.splice(index, 1);
                        }
                    }, 0);
                    
                    // Part 2 of dual cleanup: Add to tracking array for ngOnDestroy cleanup
                    this.cleanupTimers.push(timerId);
                });
            } else {
                this.dispositionManagerIsIncomplete = false;
            }
            // END FROM DISPOSITION MANAGER;

            this.updateWithNcRecord(this.ncRecord);
        }

        if ((this.ncRecord && this.ncRecord.ncsn) || this.isFromNcUIConfig) {
            this.activate();
        }

        if (this.ncRecord && this.ncRecord.ncsn > 0) {
            let multipleReceiversParams = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit
            };
            // Execute this operation outside Angular's zone for better performance
            this.cdService.runOutsideAngular(() => {
                this.createManagedSubscription(
                    this.ncDispositionService.getNcMutipleReceivers(multipleReceiversParams),
                    {
                        next: (data) => {
                            // Skip if component is destroyed
                            if (this.componentDestroyed) return;
                            
                            // Return to Angular's zone to update UI
                            this.cdService.runInsideAngular(() => {
                                if (data.message) {
                                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.isMutipleReceiverAttachedWithNC = !listNullOrEmpty(data.ncMutipleReceiversList);
                                    this.detectChanges(); // Trigger change detection for UI updates
                                }
                            });
                        },
                        error: (err) => {
                            console.error('Error getting multiple receivers:', err);
                            // Return to Angular's zone to show error message
                            this.cdService.runInsideAngular(() => {
                                this.tipSharedService.messageDialogBoxService.show(
                                    'Error retrieving multiple receivers. Please try again.',
                                    this.enums.MESSAGE_DIALOG_BOX.OK
                                );
                            });
                        }
                    },
                    'Get multiple receivers for NC'
                );
            });

            let associatedWorkOrdersParams = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit
            };

            this.ncDispositionService.getAssociatedWorkOrders(associatedWorkOrdersParams).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else {
                    if (!listNullOrEmpty(data.workOrderList)) {
                        this.isMultipleWorkOrderAttachedWithNC = true;
                    } else {
                        this.isMultipleWorkOrderAttachedWithNC = false;
                    }
                }
            });
        }

        if (this.ncLineItem.lineNumber > 0) {
            this.isPrefillComment = true;
        }

        this.ncStdDisElement = {
            "id":         "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardDispoModalValue"
        };
        // Using the change detection service for optimized zone handling
        this.cdService.runOutsideAngular(() => {
            const timerId = setTimeout(() => {
                // Skip processing if component already destroyed
                if (this.componentDestroyed) return;
                
                // Process child NC data and update loading state
                if(isFromChildNc) {
                    this.domain.childNcNotSaved = false;
                    this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = lodash.cloneDeep(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.parentNcData);
                }
                
                this.cdService.runInsideAngular(() => {
                    this.dataLoading = false;
                    this.detectChanges(); // Trigger change detection
                });
                
                // Part 1 of dual cleanup: Self-removal from tracking array
                const index = this.cleanupTimers.indexOf(timerId);
                if (index !== -1) {
                    this.cleanupTimers.splice(index, 1);
                }
            }, 250);
            
            // Part 2 of dual cleanup: Add to tracking array for ngOnDestroy cleanup
            this.cleanupTimers.push(timerId);
        });
    }

    activate(): void {
        super.activate();
        this.generateLetterList();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNCDispositionData();
        this.addApprovalGrp = false;
    }

    handleChildNcCreation(): void {
        this.ncLineItem = lodash.cloneDeep(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItem);
        this.ncLineItemOrig = lodash.cloneDeep(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLineItemOrig);
        this.domain.currentSelectedLetter = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.ncLetter;
        this.domain.currentSelectedLine = this.tipSharedService.angularDataService.nonconformSavedData.tempNcData.lineNumber;
        if(this.domain.childNcNotSaved) {
            let message = this.vari[0]["FAILURE_CHAIN_REQUIRED"];
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.domain.isNcUpdating = true;
        } else {
            this.saveDispositionData(false).then(() => {
                this.checkAutoDisplayPopup();
            });
        }
        this.currentNumber = this.ncData.nclinesD.findIndex(line => line.ncLetter == this.ncLineItem.ncLetter && line.lineNumber === this.ncLineItem.lineNumber);
        this.currentLetterScope.currentNumber = this.currentNumber;
        this.currentLetterScope.highestLine = this.ncLineItem.letterAndLine;
        this.currentLetterScope.letterHighest = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].ncLetter;
        this.currentLetterScope.lineNumber = this.domain.currentSelectedLine;
        this.updateNcLineItem();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
        this.sortableOptionsNCDrawer = {
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                this.updateNcType();
            },
            "update": () => {
                uiLayoutUtils.checkValidationType(this.NCDrawerView, this.receiving, this.updateNcType.bind(this));
            }
        };
		this.sortableOptionsGeneralView = this.getSortableOptionsProperties(this.generalView, this.updateNcType.bind(this));
        this.sortableOptionsSubAssyView = this.getSortableOptionsProperties(this.subAssyView, this.updateNcType.bind(this));
        this.sortableOptionsStandardView = this.getSortableOptionsProperties(this.standardView, this.updateNcType.bind(this));
        this.sortableOptionsChildView = this.getSortableOptionsProperties(this.childView, this.updateNcType.bind(this));
        this.sortableOptionsPopupView = this.getSortableOptionsProperties(this.popupView, this.updateNcType.bind(this));

        if (!this.userData.isWebAdmin || !this.isFromNcUIConfig || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            this.sortableOptionsNCDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsSubAssyView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
            this.sortableOptionsChildView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars(): void {
        this.dispositionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.standardDispoAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.investigationAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.ncDescAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        // BEGIN FROM DISPOSITION MANAGER
        this.ncDescriptionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.actionNeededAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.actionTakenAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.addLetterNcDescriptionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.actionNeededAuditAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.actionTakenAuditAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.closureAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.ncTaskTemplateCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        // END FROM DISPOSITION MANAGER

        this.setupAttachBars(this.dispositionAttachSettings);
        this.setupAttachBars(this.standardDispoAttachSettings);
        this.setupAttachBars(this.investigationAttachSettings);
        this.setupAttachBars(this.ncDescAttachmentSettings);

        // BEGIN FROM DISPOSITION MANAGER
        this.setupAttachBars(this.ncDescriptionAttachSettings);
        this.setupAttachBars(this.actionNeededAttachSettings);
        this.setupAttachBars(this.actionTakenAttachSettings);
        this.setupAttachBars(this.addLetterNcDescriptionAttachSettings);
        this.setupAttachBars(this.actionNeededAuditAttachSettings);
        this.setupAttachBars(this.actionTakenAuditAttachSettings);
        this.setupAttachBars(this.closureAttachmentSettings);
        this.setupAttachBars(this.ncTaskTemplateCodeAttachSettings);
        // END FROM DISPOSITION MANAGER
    }

    generateLetterList(): void {
        if (!this.isFromNcUIConfig && this.ncRecord) {
            this.letterList = sortByLetter(this.ncData.nclines, item => item.ncLetter).map(item => item.ncLetter);
        }
    }

    setEmptyDataSourceIfNullAndDefaultValues(generalView: TipQaUiElement[], subAssyView: TipQaUiElement[],  standardView: TipQaUiElement[], 
            NCDrawerView: TipQaUiElement[], childView: TipQaUiElement[], popupView: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(generalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(subAssyView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(standardView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(NCDrawerView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(childView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(popupView);
    }


    enableDisableTaskPlanButton(): void {
        if (!super.objectIsEmpty(this.ncLineItem) && this.ncLineItem.detailTaskPlanReq == 'T' && !(this.ncType.applyTaskPlanToEntireNc == 'T' && this.ncLineItem.letterAndLine !== "A1")) {
            this.taskPlanEnable = true;
            this.ncLineItem.deleteTaskPlans = false;
            this.dataModified();
        } else {
            if (this.ncLineItem.detailTaskPlanReq == 'F' && this.ncLineItemOrig.detailTaskPlanReq == 'T') {
                let warningMessage = this.vari[0].WARN_CLEAR_TASK_PLANS;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.taskPlanEnable = false;
                            this.ncLineItem.deleteTaskPlans = true;
                            this.dataModified();
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.ncLineItem.detailTaskPlanReq = "T";
                        }
                    });
            } else {
                if(this.ncType.applyTaskPlanToEntireNc == 'T' && this.ncLineItem.letterAndLine !== "A1") {
                    this.ncLineItem.detailTaskPlanReq = "F";
                }
                this.taskPlanEnable = false;
                this.dataModified();
            }
        }
    }

    dataModified(): void {
        if (this.ncRecord.ncsn && !this.dataLoading && !this.navigateBtnClick) {
            this.domain.isNcUpdating = true;
            this.lockNcRecord(this.ncRecord.ncsn);
        }
        this.createManagedTimeout(() => {
            this.navigateBtnClick = false;
            this.detectChanges();
        }, 200, 'Reset navigateBtnClick flag');
    }

    changeDisposition() {
        if (this.ncType.ncShowDisDesc == 'T' && this.ncLineItem.disposition != '') {
            this.getDispCodeDesc();
        }
        this.checkForTaskPlan = true;
        this.dataModified();
        if (this.ncLineItem.detailTaskPlanReq == 'F' || this.isNCDescriptionTaskPlanTextRequired(this.ncLineItem.detailTaskPlanReq, this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates) ) {
            if (this.checkDispositionCodeTaskPlanRelExists(this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates) == 'T') {
                this.ncLineItem.detailTaskPlanReq = 'T';
                this.enableDisableTaskPlanButton();
                this.ncLineItem.dispDescription = this.getNcDescText();
                this.ncLineItem.isTextRevised = 'T';
                this.detailTaskPlanReqChanged = true;
            }
        } else if (this.detailTaskPlanReqChanged) {
            this.ncLineItem.detailTaskPlanReq = 'F';
            this.enableDisableTaskPlanButton();
            if (this.ncLineItem.dispDescription && (this.ncLineItem.dispDescription.includes(this.vari[0].NC_DESCRIPTION_TASK_PLAN))) {
                let formattedTaskPlanText = '<p>' + this.vari[0].NC_DESCRIPTION_TASK_PLAN + '</p>';
                if (this.ncLineItem.dispDescription.includes(formattedTaskPlanText)) {
                    this.ncLineItem.dispDescription = this.ncLineItem.dispDescription.replace(formattedTaskPlanText, '');
                } else {
                    this.ncLineItem.dispDescription = this.ncLineItem.dispDescription.replace(this.vari[0].NC_DESCRIPTION_TASK_PLAN, '');
                }
                this.ncLineItem.dispDescription = this.ncLineItem.dispDescription.replace('<p><br></p>', '');
                this.ncLineItem.isTextRevised = 'T';
            }
            this.detailTaskPlanReqChanged = false;
        }
    }

	drilldownRevisedBy(): void {
        this.showInfoDrillDown(this.vari[0].REVISED_BY, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue: this.ncLineItem.loginid,
                businessUnit: this.ncRecord.businessUnit
            });
    }

    defaultUiFields(): void {
        this.NCDrawerView = [
            {
                "id":                      "ncDesc",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "NC_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncDesc",
                "attachmentSettings":      this.ncDescAttachmentSettings,
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoFormDisposition.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NC_DESC",
                "width":                   "col-xs-12 col-sm-6 col-md-6 col-lg-6",
                "stylingMode":             "filled"
            }
        ];
        this.popupView = [

        ];
        this.generalView = [
            {
                "id":             "letterAndLine",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":     this.ncLineItem,
                "dataSourceName": "ncLineItem",
                "bindValue":      "letterAndLine",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":     this.currentLetterScope,
                "dataSourceName": "currentLetterScope",
                "bindValue":      "highestLine",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "loginId",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "loginid",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "ndate",
                "elementType":    "datetime",
                "showSeconds":    true,
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":     this.ncLineItem,
                "dataSourceName": "ncLineItem",
                "bindValue":      "ndate",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                "lineQty",
                "elementType":       "number",
                "displayLabelID":    "QUANTITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSource":        this.ncLineItem,
                "dataSourceName":    "ncLineItem",
                "bindValue":         "lineQty",
                "drawRedBorder":     false,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "QUANTITY"
            },
            {
                "id":                      "costOfQuality",
                "elementType":             "number",
                "displayLabelID":          "COST_OF_QUALITY",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "costOfQuality",
                "drawRedBorder":           false,
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   this.ncType.activateDispositionManager === 'F',
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "numMaxValue":             99999999,
                "numMinValue":             0,
                "maxlength":               8,
                "helpdoc_key":             "COST_OF_QUALITY"
            },
            {
                "id":                      "subtierSupplier",
                "elementType":             "dropdown",
                "displayLabelID":          "SUBTIER_SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "subtierSupplier",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "subtierSupplierList",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       true,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUB_TIER_SUPPLIER"
            },
            {
                "id":                      "disposition",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "DISPOSITION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "dispositions",
                "bindValue":               "disposition",
                "codePropertyName":        "disCode",
                "descriptionPropertyName": "disLongDesc",
                "ngChangeEvent":           this.changeDisposition.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "DISPOSITION_CODE"
            },
            {
                "id":                      "causeCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "dropdownselection":       "ncCauseCodes",
                "bindValue":               "causeCode",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                "detailTaskPlanReq",
                "elementType":       "checkbox",
                "displayLabelID":    "TASK_PLAN_REQUIRED",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-12 col-sm-6 col-md-6',
                "dataSource":        this.ncLineItem,
                "dataSourceName":    "ncLineItem",
                "ngChangeEvent":     this.enableDisableTaskPlanButton.bind(this),
                "bindValue":         "detailTaskPlanReq",
                "helpdoc_key":       "DETAIL_TASK_PLANNING_REQUIRED_FOR_THIS_LINE_ITEM"
            },
            {
                "id":                "customerReportable",
                "elementType":       "checkbox",
                "displayLabelID":    "CUSTOMER_REPORTABLE",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSource":        this.ncLineItem,
                "dataSourceName":    "ncLineItem",
                "ngChangeEvent":     this.dataModified.bind(this),
                "bindValue":         "customerReportable",
                "helpdoc_key":       "CUSTOMER_REPORTABLE"
            }

        ];

        this.subAssyView = [
            {
                "id":                      "dispPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "ngBlurEvent":             this.validatePartNum.bind(this),
                "bindValue":               "dispPn",
                "ngClickEvent":            this.insertPartNumber.bind(this),
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngEnterEvent":            this.handleNcLineItemPartNumberBarcode.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                "dispPnSn",
                "elementType":       "input",
                "displayLabelID":    "SERIAL_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSource":        this.ncLineItem,
                "dataSourceName":    "ncLineItem",
                "bindValue":         "dispPnSn",
                "ngChangeEvent":     this.dataModified.bind(this),
                "ngEnterEvent":      this.handleNcLineItemSerialNumberBarcode.bind(this),
                "isLockIconVisible": true,
                "helpdoc_key":       "SERIAL_NUMBERS_NC"
            },
            {
                "id":                    "referenceDesignator",
                "elementType":           "input",
                "displayLabelID":        "REFERENCE_NUMBER",
                "isVisible":             true,
                "isReadOnly":            false,
                "dataSource":            this.ncLineItem,
                "dataSourceName":        "ncLineItem",
                "cssClass":              'uppercase',
                "bindValue":             "referenceDesignator",
                "ngChangeEvent":         this.dataModified.bind(this),
                "isRequiredIconVisible": this.ncType.activateDispositionManager === 'F',
                "helpdoc_key":           "REFERENCE_DESIGNATOR"
            },
        ];

        this.standardView = [
            {
                "id":                      "dispDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "INSTRUCTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "dispDescription",
                "attachmentSettings":      this.dispositionAttachSettings,
                "attachmentSaveEvent":     this.saveDispositionAttachments.bind(this),
                "ngChangeEvent":           this.updateDispositionText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoFormDisposition.bind(this),
                "helpdoc_key":             "INSTRUCTIONS"
            },
            {
                "id":                      "ncInvestigation",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "INVESTIGATION",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSource":              this.ncLineItem,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "ncInvestigation",
                "attachmentSettings":      this.investigationAttachSettings,
                "attachmentSaveEvent":     this.saveInvestigationAttachments.bind(this),
                "ngChangeEvent":           this.updateInvestigationText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoFormDisposition.bind(this),
                "helpdoc_key":             "INVESTIGATION"
            },
        ];

        this.childView = [
            {
                "id":             "childNcStatus",
                "elementType":    "input",
                "displayLabelID": "STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSource":     this.ncLineItem.childNc,
                "dataSourceName": "ncLineItem.childNc",
                "bindValue":      "ncStatus",
                "helpdoc_key":    "NC_STATUS"
            },
            {
                "id":             "ncWhoResp",
                "elementType":    "input",
                "displayLabelID": "ASSIGNED_TO",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSource":     this.ncLineItem.childNc,
                "dataSourceName": "ncLineItem.childNc",
                "bindValue":      "ncWhoResp",
                "helpdoc_key":    "ASSIGNED_TO"
            },
            {
                "id":                    "childNcsn",
                "elementType":           "input",
                "displayLabelID":        "CHILD_NC",
                "isVisible":             true,
                "isReadOnly":            true,
                "isRequired":            false,
                "dataSource":            this.ncLineItem,
                "dataSourceName":        "ncLineItem",
                "bindValue":             "childDocNcsn",
                "externalLinkEvent":     this.navigateToChildNc.bind(this, [this.stateName]),
                "helpdoc_key":           "NC_CHILD_NUMBER"
            },
            {
                "id":             "splitToNcnumber",
                "elementType":    "input",
                "displayLabelID": "SPLIT_TO_NCNUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "dataSource":     this.ncLineItem,
                "dataSourceName": "ncLineItem",
                "bindValue":      "splitToNcnumber",
                "helpdoc_key":    "SPLIT_FROM_NC_NUMBER"

            },
        ];

        if (this.isFromNcUIConfig && this.ncTypeSetupDomain) {
            [ ...this.generalView,
                ...this.subAssyView,
                ...this.standardView,
                ...this.childView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.ncTypeSetupDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadNCDispositionData(): void {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the Nc Dispsotion information to the UI: Fields, grids and the Nc Dispsotion Objective attachment bar. */
    bindDataToScreen(): void {
        if (!this.isFromNcUIConfig) {
            if (this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T') {
                this.loadSerialAssignGridWithData();
            }
            this.updateWithNcRecord(this.ncRecord);
            this.sortLines();
            if (!listNullOrEmpty(this.ncData.nclinesD)) {
                this.currentLetterScope.highestLine = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].letterAndLine;
                this.currentLetterScope.lineNumber = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].lineNumber;
                if(objectIsEmpty(this.tipSharedService.angularDataService.nonconformSavedData.tempNcData)) {
                    let currentNumber = 0;
                    if (this.currentNumber && this.currentNumber > -1) {
                        this.ncLineItem = this.getNCLineDisposition(this.currentNumber);
                    } else {
                        if (this.domain.currentSelectedLetter) {
                            currentNumber = this.getCurrentSelectedLetterIndex();
                        }
                        this.ncLineItem = this.getNCLineDisposition(currentNumber);
                    }
                    this.ncLineItemOrig = lodash.cloneDeep(this.ncLineItem);
                    this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                }
                this.checkModifyNclineD();
                this.getAllocatedBasedOnLetter();
                this.getChildNc();
            } else {
                this.ncLineItem = {};
                this.currentLetterScope.highestLine = '';
                this.currentLetterScope.lineNumber = 0;
            }
            this.populateCodes();
        }
        this.loadUILayoutDisposition();
    }

    getCurrentSelectedLetterIndex(): number {
        let index = 0;
        let letterLineList = this.ncData.nclinesD.map(elem => elem.letterAndLine);
        if (!this.domain.currentSelectedLine || this.domain.currentSelectedLine < 0) {
            this.domain.currentSelectedLine = 1;
        }
        index = letterLineList.indexOf(this.domain.currentSelectedLetter + this.domain.currentSelectedLine.toString());
        return index;
    }

    populateCodes(): void {
        this.ncDomainData = this.domain.getNcData();
        if (!super.objectIsEmpty(this.ncLineItem)) {
            this.ncLineItem.ncCauseCodes = [];
            if (this.ncData.ncCauseCodes) {
                let causeCodeData = this.ncData.ncCauseCodes.filter(row => row.ncTrace === "T");
                this.ncLineItem.ncCauseCodes  = lodash.cloneDeep(causeCodeData);
                this.ncLineItem.ncCauseCodes.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
                this.ncLineItem.ncCauseCodes.unshift({"causeCode": ""});
            }

            this.addDeletedItemToListIfSelected(this.ncLineItem, 'ncCauseCodes', 'causeCode', ['causeCode']);
            let selectedCauseCode: GCauseCodesExtended = this.ncLineItem.ncCauseCodes.find(x => x.causeCode == this.ncLineItem.causeCode);
            if (selectedCauseCode && isNullOrUndefined(selectedCauseCode.causeLongDesc)) {
                selectedCauseCode.causeLongDesc = this.ncData.allNcCauseCodes?.find(x => x.causeCode == this.ncLineItem.causeCode)?.causeLongDesc;
            }
            this.ncLineItemCauseCodesList = this.ncLineItem.ncCauseCodes;

            this.ncLineItem.dispositions = [];
            if (this.ncData.ncPreDispCodes) {
                this.ncLineItem.dispositions = lodash.cloneDeep(this.ncData.ncPreDispCodes);
                this.ncLineItem.dispositions.sort((a, b) => (a.disCode > b.disCode) ? 1 : -1);
                this.ncLineItem.dispositions.unshift({"disCode": ""});
            }

            this.addDeletedItemToListIfSelected(this.ncLineItem, 'dispositions', 'disposition', ['disCode']);
            let selectedDispCode: GDispCodesExtended = this.ncLineItem.dispositions.find(x => x.disCode == this.ncLineItem.disposition);
            if (selectedDispCode && isNullOrUndefined(selectedDispCode.disLongDesc)) {
                selectedDispCode.disLongDesc = this.ncData.allNcDispCodes?.find(x => x.disCode == this.ncLineItem.disposition)?.disLongDesc;
            }

            this.ncLineItem.subtierSupplierList = [];
            if (this.ncDomainData && this.ncDomainData.subtierSuppliers) {
                let subtierSupplierData : ExtendedStringCodes[] = [];
                let obj : ExtendedStringCodes = {};
                obj.id = obj.name = "";
                subtierSupplierData.push(obj);
                for (let i = 0; i < this.ncDomainData.subtierSuppliers.length; i++) {
                    obj.id = obj.name = this.ncDomainData.subtierSuppliers[i];
                    subtierSupplierData.push(obj);
                }
                this.ncLineItem.subtierSupplierList = lodash.cloneDeep(subtierSupplierData);
                this.ncLineItem.subtierSupplierList.sort((a, b) => (a.name > b.name) ? 1 : -1);
            }

            this.addDeletedItemToListIfSelected(this.ncLineItem, 'subtierSupplierList', 'subtierSupplier', ['name', 'id'])
        }
    }

    setElementState(element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string): void {
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse));
        }
        if(this.lookUpUIElementById.get(element).attachmentSettings){
            this.lookUpUIElementById.get(element).attachmentSettings.isViewOnly = this.lookUpUIElementById.get(element).isReadOnly;
        }
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessNcType;
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).validationType = validateValue;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.NCDrawerView.length; i++) {
                let hiddenElement = this.NCDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById.get(element).isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = uiLayoutUtils.getClonedElementWithoutComponents(this.lookUpUIElementById.get(element));
                this.lookUpUIElementById.delete(element);
                elmentToMove.isVisible = true;
                this.generalView = this.generalView.filter((el) => {
                    return el.id != element;
                });
                this.subAssyView = this.subAssyView.filter((el) => {
                    return el.id != element;
                });
                this.standardView = this.standardView.filter((el) => {
                    return el.id != element;
                });
                this.childView = this.childView.filter((el) => {
                    return el.id != element;
                });
                this.popupView = this.popupView.filter((el) => {
                    return el.id != element;
                });
                this.NCDrawerView.push(elmentToMove);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    enableDisableFields(): void {
        if (this.lookUpUIElementById) {
            this.setElementState("costOfQuality", "F", "O", this.ncType.forceCostOfQuality);
            this.setElementState("disposition", "F", "O", this.ncType.fillDisWd, this.ncType.editDispOnDispTab);
            this.setElementState("causeCode", "F", "O", this.ncType.fillCcWd, this.ncType.editCauseOnDispTab);
            this.setElementState("subtierSupplier", "F", this.ncType.subtierSupplierValidate, "F");
            this.setElementState("dispDescription", "F", "O", "F", this.ncType.editDispInstOnDispTab);
            this.setElementState("dispPn", this.ncType.lockDispPnFld, this.ncType.dispPnValidate, "F");
            this.setElementState("dispPnSn", this.ncType.lockDispSnFld, this.ncType.dispSnValidate, "F");
            this.setElementState("referenceDesignator", "F", this.ncType.dispRefDesigValidate, this.ncType.forceReferenceDesig);
            this.setElementState("customerReportable", "F", "O", "F", this.ncType.editReportableOnDispTab);
            if (this.ncRecord) {
                this.isNcNonTraceable = (this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F');
                if (!this.isMultiWorkWithZeroSplit) {
                    this.setElementState("lineQty", !this.isNcNonTraceable ? 'T' : 'F', "O", "F");
                }
            }

            let validate = "O";
            validate = (this.ncType.activateDis == 'T' || this.ncType.activateDispositionManager == 'T') ? "O" : (this.isFromNcUIConfig ? "O" : "D");
            this.setElementState("detailTaskPlanReq", (this.ncPwAdmin.allowEditTaskPlanReq == 'F') || (this.ncType.applyTaskPlanToEntireNc == 'T' && this.ncLineItem.letterAndLine !== "A1")? "T" : "F", validate, "F");
            let readOnly = (this.ncPwAdmin.allowEditInvestigation == "1") ? "T" : "F";
            validate = (this.ncPwAdmin.allowEditInvestigation == "1" || this.ncPwAdmin.allowEditInvestigation == "2") ? "O" : "D";
            this.setElementState("ncInvestigation", readOnly, validate, (this.ncType.mustEnterInvestigation == "P") ? "T" : "F", this.ncType.editInvestOnDispTab);
            this.investigationAttachSettings.isViewOnly = readOnly === 'T' || this.ncData?.nclinesD?.length == 0;
            for (let i = 0; i < this.NCDrawerView.length; i++) {
                //this flag is needed to skip the validation of those which are moved to drawer
                this.lookUpUIElementById.get(this.NCDrawerView[i].id).isHidden = true;
            }
        } else {
            setTimeout(() => this.enableDisableFields(), 0);
        }

        if (this.ncRecord) {
            this.updateProcessEnabled();
        } else {
            this.domain.setProcessEnabled(false);
        }
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateNcType(): void {
        this.updateCustomElementValidations();
        this.ncType.forceCostOfQuality = this.lookUpUIElementById.get("costOfQuality").forceRequired ? "T" : "F";
        this.ncType.subtierSupplierValidate = this.lookUpUIElementById.get("subtierSupplier").validationType;
        this.ncType.dispPnValidate = this.lookUpUIElementById.get("dispPn").validationType;
        this.ncType.lockDispPnFld = this.lookUpUIElementById.get("dispPn").isLocked ? "T" : "F";
        this.ncType.dispSnValidate = this.lookUpUIElementById.get("dispPnSn").validationType;
        this.ncType.lockDispSnFld = this.lookUpUIElementById.get("dispPnSn").isLocked ? "T" : "F";
        this.ncType.dispRefDesigValidate = this.lookUpUIElementById.get("referenceDesignator").validationType;
        this.ncType.forceReferenceDesig = this.lookUpUIElementById.get("referenceDesignator").forceRequired ? "T" : "F";
        this.ncTypeSetupDomain.createNewDisable = true;
        this.ncTypeSetupDomain.deleteDisable = true;
        this.ncTypeSetupDomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        this.combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView ];
        uiLayoutUtils.activateTypeCodeSetup(this.combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        this.combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView ];
        uiLayoutUtils.assignTypeCodeChangeEvent(this.combinedArrayOfAllSection, this.updateNcType.bind(this));
    }

    openTaskPlanning(): void {
        if(this.domain.isNcUpdating) {
            this.saveData().then(() => {
                if (!this.taskTemplateModalOpened) {
                    this.moveToTaskPlan();
                }
            }).catch(() => {});
        } else {
            if (!this.taskTemplateModalOpened) {
                this.moveToTaskPlan();
            }
        }
    }

    moveToTaskPlan(): void {
        let params = {
            "currentLetter":    this.ncLineItem.ncLetter,
            "fromState":        this.stateName,
            "recordIsViewOnly": !(this.domain.userHasEditAccess && this.screenPerm && this.domain.relatedNcTypeAllowsEdit) || this.domain.lockedByOther,
            "lineNumber":       this.ncLineItem.lineNumber,
            "currentNumber":    this.currentLetterScope.currentNumber,
            "currentDisp":      this.ncLineItem.disposition
        };
        super.navigateToPage('nctaskplan', params);
    }

    /**
     * Process the current nonconformance to the next status
     * Using cdService for optimized change detection and proper zone handling
     * Implementing state capture pattern to prevent race conditions
     */
    process(): void {
        // Run this operation optimally using the change detection service
        this.cdService.optimizedOperation(this.cdr, () => {
            // Validate popup completion before proceeding
            if(!this.isPopupComplete(this.ncType.frcCmpltDisPop, this.ncDomainData.nclinesD, 
                this.ncType.typeDisPopup == TIP_POPUP_IDS.NC_DISP_POPUP_7 ? 
                this.getVariMessage('REQUIRED_FIELDS_NOT_POPULATED_FOR_POPUP') : null, 
                this.ncType.typeDisPopup)) {
                return;
            }
            
            // Skip if component is already destroyed
            if (this.componentDestroyed) return;
            
            // Set processing state
            this.processClick = true;
            
            // Capture all required state at the beginning to prevent race conditions
            const capturedState = {
                // Component instance for referencing methods that won't change
                component: this,
                // UI state flags
                processClick: true,
                // Any other state needed for validation
                ncLineItem: lodash.cloneDeep(this.ncLineItem),
                useDispositionManager: this.useDispositionManager,
                isNcUpdating: this.domain.isNcUpdating,
                originalActionNeededMemo: this.originalActionNeededMemo,
                actionNeededMemo: this.actionNeededMemo,
                originalActionTakenMemo: this.originalActionTakenMemo,
                actionTakenMemo: this.actionTakenMemo
            };
            
            // Execute the validation and process flow outside Angular's zone
            this.cdService.runOutsideAngular(() => {
                // Use different process flows based on disposition manager setting
                if (!capturedState.useDispositionManager) {
                    // Use from() to convert promises to observables for better flow control
                    from(this.validateNclinesData(true)).pipe(
                        // Use switchMap for sequential promise execution
                        switchMap(() => from(this.saveData())),
                        // Handle any errors in the entire flow
                        catchError(error => {
                            this.handleOperationError(error);
                            return EMPTY;
                        }),
                        // Always execute this code regardless of success/failure
                        finalize(() => {
                            // Ensure we always reset processing state
                            if (!this.componentDestroyed) {
                                this.cdService.runInsideAngular(() => {
                                    // Use class property for consistency
                                    this.processClick = false;
                                    this.detectChanges();
                                });
                            }
                        })
                    ).subscribe({
                        next: () => {
                            // Skip if component is destroyed
                            if (this.componentDestroyed) return;
                            
                            this.cdService.runInsideAngular(() => {
                                if (this.validateQty()) {
                                    this.processToNextNcStatus();
                                }
                                this.detectChanges();
                            });
                        },
                        error: (err) => {
                            // Already handled in catchError, but log for debugging
                            console.error('Process operation failed:', err);
                        }
                    });
                } else {
                    // Handle disposition manager flow
                    if (capturedState.isNcUpdating || 
                        capturedState.originalActionNeededMemo !== capturedState.actionNeededMemo || 
                        capturedState.originalActionTakenMemo !== capturedState.actionTakenMemo) {
                        
                        // Using observables for better control flow
                        from(this.saveDispositionManager(
                            this.dispositionManagerAuditGrid.getGridInstance().getSelectedRowsData()[0]
                        )).pipe(
                            catchError(error => {
                                this.handleOperationError(error);
                                return EMPTY;
                            }),
                            finalize(() => {
                                // Ensure we always reset processing state
                                if (!this.componentDestroyed) {
                                    this.cdService.runInsideAngular(() => {
                                        this.processClick = false;
                                        this.detectChanges();
                                    });
                                }
                            })
                        ).subscribe({
                            next: () => {
                                // Skip if component is destroyed
                                if (this.componentDestroyed) return;
                                
                                this.cdService.runInsideAngular(() => {
                                    this.processToNextNcStatus();
                                    this.detectChanges();
                                });
                            },
                            error: (err) => {
                                // Already handled in catchError, but log for debugging
                                console.error('Process operation failed:', err);
                            }
                        });
                    } else {
                        const docRevision = this.getDocRevision(capturedState.ncLineItem, this.ncData.nclinesD);
                        
                        // Using observables for better control flow
                        from(this.saveCustomElementsData(
                            capturedState.ncLineItem.ncLetter, 
                            capturedState.ncLineItem.lineNumber, 
                            null, 
                            docRevision
                        )).pipe(
                            catchError(error => {
                                this.handleOperationError(error);
                                return EMPTY;
                            }),
                            finalize(() => {
                                // Ensure we always reset processing state
                                if (!this.componentDestroyed) {
                                    this.cdService.runInsideAngular(() => {
                                        this.processClick = false;
                                        this.detectChanges();
                                    });
                                }
                            })
                        ).subscribe({
                            next: () => {
                                // Skip if component is destroyed
                                if (this.componentDestroyed) return;
                                
                                this.cdService.runInsideAngular(() => {
                                    this.processToNextNcStatus();
                                    this.detectChanges();
                                });
                            },
                            error: (err) => {
                                // Already handled in catchError, but log for debugging
                                console.error('Process operation failed:', err);
                            }
                        });
                    }
                }
            });
        });
    }

    clickWarningYes(): void {
        if (this.focusId == "ncInvestigation") {
            this.userClickedOkayForNcInvestWarning.push(this.currentLineIndex);
            this.lookUpUIElementById.get("ncInvestigation").drawRedBorder = false;
        }
        this.focusId = '';
        this.validateNclinesDataWithoutMemos(this.onProcess).then(() => {
            this.saveData().then(() => {
                //Process => Do not forget to process when there are M validations
                if (this.onProcess) {
                    if (this.validateQty()) {
                        this.processToNextNcStatus();
                    }
                }
            }).catch(() => {
            });
        }, () => {
        });
    }

    clickWarningNo(): void {
        if (this.focusId == "ncInvestigation") {
            let index = this.userClickedOkayForNcInvestWarning.indexOf(this.currentLineIndex);
            if (index > -1) {
                this.userClickedOkayForNcInvestWarning.splice(index, 1);
            }
        }
        this.doFocus();
    }

    doFocus(): void {
        if (this.focusId) { //set focus for validation.
            super.doFocus(this.focusId);
        }
    }

    isRequired(element: TipQaUiElementId, value: any, message: string): boolean {
        if (this.lookUpUIElementById.get(element).isRequired && isNullOrEmpty(value)) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            this.warningMessage = message + ": " + this.ncLineItem.ncLetter + this.ncLineItem.lineNumber;
            this.focusId = element.toString();
            this.displayErrorMessage(this.warningMessage);
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate(): void {
        if (this.currentLetterScope.currentNumber != this.origIdx) {
            this.updateViews();
        }
    }

    // Need memos loaded so we can do validation correctly
    preloadAllMemos(): Promise<void> {
        var promiseList = [];
        if (this.ncData.nclinesD) {
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                let promise = this.loadMemosForLine(i);
                promiseList.push(promise);
            }

            return Promise.all(promiseList).then(() => {});
        } else {
            return Promise.resolve();
        }
    }

    validateNclinesData(onProcess: boolean): Promise<void> {
        this.origIdx = this.currentLetterScope.currentNumber;
        let promise1 = this.preloadAllMemos();
        let promise2 = this.loadCustomElementsDataForValidation(this.ncData.nclinesD);
        return Promise.all([ promise1, promise2 ]).then(() => {
            return this.validateNclinesRequired(0, onProcess).then(() => {});
        }, () => {
            return Promise.reject("nclines not valid");
        });
    }

    validateNclinesDataWithoutMemos(onProcess: boolean): Promise<void> {
        this.origIdx = this.currentLetterScope.currentNumber;
        return this.validateNclinesRequired(0, onProcess).then(() => {});
    }

    validateNclinesRequired(index: number, onProcess: boolean): Promise<void> {
        if (index < this.ncData.nclinesD.length) {
            this.currentLetterScope.currentNumber = index;
            this.ncLineItem = this.getNCLineDisposition(index);
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
            this.populateCodes();

            if (this.isRequired("causeCode", this.ncLineItem.causeCode, this.vari[0].CAUSE_CODE_REQUIRED)) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.ncLineItem.causeCode && this.ncType.srCauseCodeUsedFromTab == 'D' && this.checkIfSupplierNeeded(this.ncLineItem, this.ncData.ncCauseCodes, "causeCode")) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.isRequired("disposition", this.ncLineItem.disposition, this.vari[0].DISPOSITION_REQUIRED)) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.isRequired("costOfQuality", this.ncLineItem.costOfQuality, this.vari[0].COST_OF_QUALITY_REQUIRED)) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.isRequired("referenceDesignator", this.ncLineItem.referenceDesignator, this.vari[0].REFERENCE_DESIGNATOR_REQUIRED)) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.isRequired("dispDescription", this.ncLineItem.ncDesc, this.vari[0].NC_DISP_DESC_REQ)) {
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }
            if (this.ncType.frcCmpltDisPop == 'T' && this.ncLineItem.popupComplete == 'F' && this.ncType.typeDisPopup !== 84 && this.ncType.typeDisPopup !== TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
                this.warningMessage = this.getVariMessage("POPUP_IS_INCOMPLETE");
                this.displayErrorMessage(this.warningMessage);
                this.checkModifyNclineD();
                return Promise.reject('nclines not valid');
            }

            if(!this.validateNCLineCauseCode(this.ncLineItem.causeCode, this.ncLineItemCauseCodesList)) {
                let warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_CAUSE_CODE_FOR_LINE + " " + this.ncLineItem.letterAndLine;
                this.focusId = "causeCode";
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus();
                });
                this.checkModifyNclineD();
                this.checkViewUpdate();
                return Promise.reject("nclines validation failed");
            }

            if ((this.ncType.allowZeroSplit == 'F' && isNullOrEmpty(this.ncData.nclinesD[index].lineQty))) {
                this.lookUpUIElementById.get("lineQty").drawRedBorder = true;
                this.warningMessage = this.vari[0].LINE_QTY_MUSTBE_GREATER_THAN_ZERO + ": " + this.ncData.nclinesD[index].letterAndLine;
                this.displayErrorMessage(this.warningMessage);
                this.checkModifyNclineD();
                this.checkViewUpdate();
                return Promise.reject('nclines not valid');
            }

            if (this.lookUpUIElementById.get("ncInvestigation").isVisible && !this.lookUpUIElementById.get("ncInvestigation").isHidden) {
                if (this.isRequired("ncInvestigation", this.ncLineItem.ncInvestigation, this.vari[0].NC_INVEST_REQUIRED)) {
                    this.checkModifyNclineD();
                    return Promise.reject('nclines not valid');
                } else if (this.ncType.mustEnterInvestigation == "M" && isNullOrEmpty(this.ncLineItem.ncInvestigation)) {
                    if (!this.userClickedOkayForNcInvestWarning.includes(index)) {
                        this.lookUpUIElementById.get("ncInvestigation").drawRedBorder = true;
                        this.warningMessage = this.getVariMessage("NC_INVEST_NOT_ENTERED").replace("%1%", this.ncLineItem.letterAndLine);
                        this.currentLineIndex = index;
                        this.focusId = "ncInvestigation";
                        this.onProcess = onProcess;
                        this.showWarningMessageYesNo();
                        this.checkModifyNclineD();
                        this.checkViewUpdate();
                        return Promise.reject('nclines not valid');
                    }
                }
            }

            
            this.validData = true;
            this.focusId = "";
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView.forEach((element) => {
                this.isCustomElementValid(element);
            });
            this.subAssyView.forEach((element) => {
                this.isCustomElementValid(element);
            });
            this.standardView.forEach((element) => {
                this.isCustomElementValid(element);
            });
            this.childView.forEach((element) => {
                this.isCustomElementValid(element);
            });
            this.popupView.forEach((element) => {
                this.isCustomElementValid(element);
            });
            /* Custom Element validation ends */
            if (!this.validData) {
                this.displayErrorMessage();
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                this.checkModifyNclineD();
                this.checkViewUpdate();
                return Promise.reject('nclines not valid');
            } else {
                return this.validateNclinesRequired(index + 1, onProcess);
            }
        } else {
            this.currentLetterScope.currentNumber = this.origIdx;
            this.ncLineItem = this.getNCLineDisposition(this.currentLetterScope.currentNumber);
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
            this.populateCodes();
            this.checkModifyNclineD();
            this.updateViews();
            this.getChildNc();
            return Promise.resolve();
        }
    }

    validateBOM(): Promise<void> {
        if ((this.ncRecord.workOrder || this.ncRecord.ncPn) && this.domain.getNcData().ncTypeObject && this.domain.getNcData().ncTypeObject.useRefdesigCompFromBom === 'T' && (this.ncLineItem.dispPn || this.ncLineItem.referenceDesignator)) {
            let params: TcBOMDrilldownRequestDTO = {
                "workOrder":           this.ncRecord.workOrder,
                "partNumber":          this.ncRecord.ncPn,
                "partRev":             this.ncRecord.ncPnRev,
                "compPartNumber":      this.ncLineItem.dispPn,
                "referenceDesignator": this.ncLineItem.referenceDesignator,
                "businessUnit":        this.ncRecord.businessUnit
            };
            return firstValueFrom(this.ncDispositionService.getTraceableBOMDrilldown(params)).then(result => {
                let data = result;
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.focusId = null;
                    return Promise.reject('component part number/reference designator validation failed');
                } else if ((params.compPartNumber || params.referenceDesignator) && data.snBOMLowerList.length == 0) {
                    let message = this.vari[0].COMPONENT_PART_NUMBER_REFERENCE_DESIGNATOR_SELECTED_DOES_NOT_APPEAR_IN_THE_LOWER_BOM_HIERARCHY;
                    if (params.compPartNumber && !params.referenceDesignator) {
                        message = message.replace('%1%', params.compPartNumber);
                    } else if (params.referenceDesignator && !params.compPartNumber) {
                        message = message.replace('%1%', params.referenceDesignator);
                    } else {
                        message = message.replace('%1%', params.compPartNumber + ' / ' + params.referenceDesignator);
                    }
                    this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return Promise.reject('component part number/reference designator validation failed');
                } else {
                    if (data.snBOMLowerList.length > 1) {
                        this.openLlBomModal(data.snBOMLowerList).then((rowsData) => {
                            if (!listNullOrEmpty(rowsData)) {
                                this.ncLineItem.dispPn = rowsData[0].llPartNumber;
                                this.ncLineItem.referenceDesignator = rowsData[0].llRefDesignator;
                            }
                        });
                    } else {
                        this.ncLineItem.dispPn = data.snBOMLowerList[0].llPartNumber;
                        this.ncLineItem.referenceDesignator = data.snBOMLowerList[0].llRefDesignator;
                    }
                }
            });
        } else {
            return Promise.resolve();
        }
    }

    validateQty(): boolean {
        for (let i = 0; i < this.ncData.nclines.length; i++) {
            let nclinesDQtyTotal = 0;
            for (let j = 0; j < this.ncData.nclinesD.length; j++) {
                if (this.ncData.nclinesD[j].ncLetter == this.ncData.nclines[i].ncLetter) {
                    nclinesDQtyTotal = nclinesDQtyTotal + this.ncData.nclinesD[j].lineQty;
                }
            }

            if (!this.compareDecimalEqual(nclinesDQtyTotal, this.ncData.nclines[i].lineQty)) {
                this.warningMessage = this.vari[0].QTY_NOT_VALID_FOR_DIS + ' ' + this.ncData.nclines[i].ncLetter;
                this.displayErrorMessage(this.warningMessage);
                return false;
            }
        }
        return true;
    }

    getDefaultContacts(): void {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.ncDispositionService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    this.domain.defaultContacts = [];
                    if (!listNullOrEmpty(data.contactList)) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    saveDispositionData(autoDisplayPopup: boolean): Promise<void> {
        this.domain.saveDispositionCalled = true;
        let ncLineList = lodash.cloneDeep(this.ncData.nclinesD);
        for (var i = 0; i < ncLineList.length; i++) {
            ncLineList[i].ndate = dateToFrmtDateDetailed(ncLineList[i].ndate);

            if (this.domain.isNcUpdating && this.ncLineItem.ncLetter == ncLineList[i].ncLetter && this.ncLineItem.lineNumber == ncLineList[i].lineNumber) {
                ncLineList[i].isLetterUpdating = "T";
            }
        }
        let params: NclineDListDTO = {
            "ncLineDList":       ncLineList,
            "ncsn":              this.ncRecord.ncsn,
            "businessUnit":      this.userData.businessUnit,
            "loginId":           this.userData.loginId,
            "overWriteTaskPlan": this.domain.savedOvrWriteTaskPlan
        };
        let currentLineD = lodash.cloneDeep(this.ncLineItem);
        this.updateMemosTextForLetter();
        return firstValueFrom(this.ncDispositionService.saveNcDisposition(params)).then(data => {
            let message = data.message;
            this.domain.saveDispositionCalled = false;
            if (message && message != "FORCE_TO_CREATE_CHILD_NC") {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.displayErrorMessage(this.warningMessage);
                }
            } else {
                this.updateDmWhereUsedListForNonDispositionManager();
                if (data.ncLineCls) {
                    this.ncData.nclinesCls = data.ncLineCls;
                    this.domain.lineItemUpdated = true;
                }

                if (autoDisplayPopup) {
                    this.openPopup67();
                }

                let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyDisPop == 'T' && this.ncType.typeDisPopup == 84) : false;
                if (this.addedNewLine && isAutoDisplayPopup84) {
                    this.openPopup84(false, this.ncRecord, (this.ncType.frcCmpltDisPop === 'T') ? true : false, this.ncLineItem.ncLetter);
                }
                this.addedNewLine = false;

                if(data.viewLetterList) {
                    this.domain.ncData.viewLetterList = data.viewLetterList;
                }

                this.setCustomElementsReadOnlyLogic(!data.ncLineDList || data.ncLineDList.length == 0);
                let docRevision = this.getDocRevision(this.ncLineItem, data.ncLineDList);

                return this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber, null, docRevision).then(() => {
                    this.ncData.nclinesD = data.ncLineDList;
                    this.resetMemoTextFlags();
                    super.ncDataWasSaved();
                    this.dataLoading = true;
                    if ((this.currentLetterScope.currentNumber && this.currentLetterScope.currentNumber != -1) || this.currentLetterScope.currentNumber == 0) {
                        this.ncLineItem = this.getNCLineDisposition(this.currentLetterScope.currentNumber);
                        this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                    }
                    this.populateCodes();
                    this.domain.setNcData(this.ncData);
                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                    this.updateWithNcRecord(this.ncData.ncRecord);
                    if (!this.processClick) {
                        this.checkFromState();
                    }
                    this.textLoadedSet.clear();
                    this.investTextLoadedSet.clear();
                    this.forceProcessChildNc = false;
                    if (message == "FORCE_TO_CREATE_CHILD_NC") {
                        this.forceProcessChildNc = true;
                    } else {
                        this.updateDataAfterSaving();
                    }
                    if (currentLineD && !isNullOrEmpty(currentLineD.disposition) && this.checkForTaskPlan) {
                        this.checkAddTaskTemplate();
                    }
                    this.detailTaskPlanReqChanged = false;
                });
            }
        });
    }

    checkAutoDisplayPopup(): void {
        let isAutoDisplayPopup = (this.ncType && this.ncType.frcDsplyDisPop == 'T') ? true : false;
        if (isAutoDisplayPopup) {
            this.openPopup(this.ncType.typeDisPopup);
        } else {
            this.forceProcessingPendingChildNc();
        }
    }

    saveData(cleanup: boolean = false, doValidateBOM: boolean = true, autoDisplayPopup: boolean = false, shouldCheckAutoDisplay: boolean = false): Promise<void> {
        let promise1;
        let promise;
        if (!cleanup && doValidateBOM) {
            promise = this.validateBOM();
        } else {
            promise = Promise.resolve();
        }
        let overWriteTaskPlan = false;
        this.showOverWriteTaskPlan = false;
        return this.isSameDispositionCodeTaskPlanTemplates().then(()=>{
            promise1 = new Promise<void>((resolve, reject) => {
                if (this.showOverWriteTaskPlan) {
                    let warningMessage = this.vari[0].NC_DISP_TASK_PLAN_OVERWRITE;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                overWriteTaskPlan = true;
                                resolve();
                            } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                                this.checkForTaskPlan = false;
                                resolve();
                            }
                        });
                } else {
                    resolve();
                }
            });
            let promise2 = (!cleanup) ? this.saveConfigFromNcDisposition() : Promise.resolve();
            return Promise.all([ promise, promise1, promise2 ]).then(() => {
                let ncLineList = lodash.cloneDeep(this.ncData.nclinesD);
                for (var i = 0; i < ncLineList.length; i++) {
                    ncLineList[i].ndate = dateToFrmtDateDetailed(ncLineList[i].ndate);
                }
                let params = {
                    "ncLineDList":       ncLineList,
                    "ncsn":              this.ncRecord.ncsn,
                    "businessUnit":      this.userData.businessUnit,
                    "loginId":           this.userData.loginId,
                    "overWriteTaskPlan": overWriteTaskPlan
                };
                let currentLineD = lodash.cloneDeep(this.ncLineItem);
                if (cleanup) {
                    super.saveAndCleanup(params, cleanup);
                } else {
                    this.domain.savedOvrWriteTaskPlan = overWriteTaskPlan;
                    let tempLineD = currentLineD;
                    tempLineD.ndate = dateToFrmtDateDetailed(tempLineD.ndate);
                    let currentLineDList = [];
                    currentLineDList.push(tempLineD);
                    let paramsForChildNc = {
                        "ncLineDList":       currentLineDList,
                        "ncsn":              this.ncRecord.ncsn,
                        "businessUnit":      this.userData.businessUnit,
                        "loginId":           this.userData.loginId,
                        "overWriteTaskPlan": overWriteTaskPlan
                    };
                    return firstValueFrom(this.ncDispositionService.getConfirmationChildNcSaving(paramsForChildNc))
                        .then(data => {
                            
                            if (data.message == "FORCE_TO_CREATE_CHILD_NC") {
                                    this.forceNavigate = true;
                                    this.processChildNcPending = true;
                                    if (shouldCheckAutoDisplay) {
                                        this.checkAutoDisplayPopup();
                                    } else {
                                        this.forceProcessingPendingChildNc();
                                    }
                               
                            } else {
                                if (!this.domain.saveDispositionCalled) {
                                    return this.saveDispositionData(autoDisplayPopup).then(() => {
                                        if (shouldCheckAutoDisplay) {
                                            this.checkAutoDisplayPopup();
                                        }
                                    });
                                }
                            }
                        });
                }
            }).catch(() => {
                return Promise.reject();
            });
        });
    }

    isSameDispositionCodeTaskPlanTemplates(): Promise<void> {
        let sameDispositionCodeTaskPlanTemplatePromise = Promise.resolve();
        if (this.shouldCheckDispositionTaskPlanTemplates()) {
            let oldDispTaskPlansPromise = this.getTaskPlanTemplates(this.ncLineItemOrig.disposition);
            let currDispTaskPlansPromise = this.getTaskPlanTemplates(this.ncLineItem.disposition);

            sameDispositionCodeTaskPlanTemplatePromise = Promise.all([ oldDispTaskPlansPromise, currDispTaskPlansPromise ])
                .then(([ oldDispTaskPlans, currDispTaskPlans ]) => {
                    if (this.shouldCompareTaskPlanTemplates(oldDispTaskPlans, currDispTaskPlans)) {
                        let taskPlanMatchFound = true;
                        oldDispTaskPlans.forEach(oldtaskPlanTemplates => {
                            taskPlanMatchFound = taskPlanMatchFound
                                && currDispTaskPlans.some((currTaskPlanTemplates) => {
                                    return this.compareTaskPlanTemplates(oldtaskPlanTemplates, currTaskPlanTemplates);
                                });
                        });
                        this.showOverWriteTaskPlan = !taskPlanMatchFound;
                    }
                });
        }
        return sameDispositionCodeTaskPlanTemplatePromise;
    }

    shouldCheckDispositionTaskPlanTemplates(): boolean {
        return this.ncLineItemOrig &&  !isNullOrEmpty(this.ncLineItemOrig.disposition)
        && this.ncLineItem && !isNullOrEmpty(this.ncLineItem.disposition)
        && this.ncLineItemOrig.disposition != this.ncLineItem.disposition;
    }

    shouldCompareTaskPlanTemplates(oldDispTaskPlans: NcTaskPlanTemplateResponseDTO[], currDispTaskPlans: NcTaskPlanTemplateResponseDTO[]): boolean {
        return !listNullOrEmpty(oldDispTaskPlans) && !listNullOrEmpty(currDispTaskPlans);
    }

    compareTaskPlanTemplates(oldtaskPlanTemplates: NcTaskPlanTemplateResponseDTO, currTaskPlanTemplates: NcTaskPlanTemplateResponseDTO): boolean {
        return lodash.isEqual(oldtaskPlanTemplates, currTaskPlanTemplates);
    }

    checkAddTaskTemplate(): void {
        this.taskPlanTemplates = [];
        this.taskPlanTemplateLower = [];
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request: NcBaseDTO = {
            "ncType":       this.ncRecord.ncType,
            "disposition":  this.ncLineItem.disposition,
            "businessUnit": this.userData.businessUnit
        };
        this.ncDispositionService.getTaskPlanTemplate(request)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    //check greater then 1, if one it auto assigns.
                    if (data.taskPlanTemplates && data.taskPlanTemplates.length > 1 && data.typeTemplateRel && this.ncLineItem.disposition && this.ncLineItem.disposition != null && this.ncLineItem.detailTaskPlanReq == 'T' && data.typeTemplateRel == true) {
                        this.taskPlanTemplates = data.taskPlanTemplates;
                        this.taskTemplateModalOpened = true;
                        showModal('#taskPlanTemplateSelect');
                    }
                    this.checkForTaskPlan = false;
                }
            });
    }

    getTaskPlanTemplateUpperGridConfig(): TipGridConfig<NcTaskPlanTemplateResponseDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateUpperGridContainer);
        gridConfig.columns = this.ncDispositionService.getTaskPlanGridTemplateUpperColumns(this.vari[0]);
        gridConfig.height = 250;
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rows = e.component.getSelectedRowsData();
                this.taskPlanTemplateLower = rows[0].ncTaskPlanTemplateLower;
            }
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig(): TipGridConfig<NcTaskPlanTemplateLower> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateLowerGridContainer);
        gridConfig.columns = this.ncDispositionService.getTaskPlanGridTemplateLowerColumns(this.vari[0]);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let ncTaskCodeRowData = e.component.getSelectedRowsData()[0];
                if (ncTaskCodeRowData) {
                    this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let ncTaskCodeRowData = e.data;
                this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.loadNcTaskTemplateCodeMemoText(e.currentSelectedRowKeys);
        };

        return gridConfig;
    }

    setEditorConfigForTemplateSelect(): void {
        // Configure the task template comments editor as read-only
        if (this.ncTaskTemplateComments) {
            this.configureReadOnlyEditor(this.ncTaskTemplateComments);
        }
    }

    loadNcTaskTemplateCodeMemoText(rows: NcTaskPlanTemplateLower[]): void {
        rows.forEach((rowData) => {
            let ncTaskTemplateCodeTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (ncTaskTemplateCodeTextReqDto.mtsn != null && ncTaskTemplateCodeTextReqDto.mtsn != 0) {
                this.ncDispositionService.getMemoText(ncTaskTemplateCodeTextReqDto)
                    .subscribe(data => {
                        rowData.ncTaskCodeText = data.text;
                        this.ncTaskTemplateCodeText = data.text;
                    });
            } else {
                this.ncTaskTemplateCodeText = '';
                rowData.ncTaskCodeText = '';
            }
        });
    }

    insertTasksUsingTemplate(): void {
        hideModal('#taskPlanTemplateSelect');
        let lastSequence = 0;
        let selectedRowsCopy = lodash.cloneDeep(this.taskPlanTemplateLower);
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
        this.taskTemplateModalOpened = false;
    }

    updateAttachmentAndMemoText(selectedRows: NcTaskPlanTemplateLower[], lastSequence: number): void {
        var promiseList = [];
        
        selectedRows.forEach((rowData) => {
            if (rowData.attachGrpTaskPlan) {
                var copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO))
                    .then(result => {
                        rowData.attachGrpTaskPlan = result;
                    });
                promiseList.push(promise);
            }
        });
        selectedRows.forEach((rowData) => {
            if (rowData.taskPlanMtsn) {
                let ncTaskCodeTextReqDto: MemoRequestDTO = {
                    "moduleType":   "NC",
                    "rStatus":      "A",
                    "mtsn":         rowData.taskPlanMtsn,
                    "businessUnit": rowData.businessUnit
                };
                if (ncTaskCodeTextReqDto.mtsn != null && ncTaskCodeTextReqDto.mtsn != 0) {
                    let promise = firstValueFrom(this.ncDispositionService.getMemoText(ncTaskCodeTextReqDto))
                        .then(data => {
                            rowData.ncTaskCodeText = data.text;
                        });
                    promiseList.push(promise);
                } else {
                    rowData.ncTaskCodeText = '';
                }
            }
        });
        Promise.all(promiseList).then(() => {
            this.insertTask(selectedRows, lastSequence);
        });
    }

    insertTask(selectedRows: NcTaskPlanTemplateLower[], lastSequence: number): void {
        this.ncTaskPlanGridData = [];
        if (!selectedRows) {
            return;
        }

        for (var i = 0; i < selectedRows.length; i++) {
            let taskObject = {
                "index":                   0,
                "assignTo":                selectedRows[i].assignTo ? selectedRows[i].assignTo : null,
                "attachGrpTaskPlan":       selectedRows[i].attachGrpTaskPlan,
                "attachGrpResult":         0,
                "businessUnit":            this.userData.businessUnit,
                "completedBy":             null,
                "dateActionDue":           null,
                "dateCompleted":           null,
                "dateExtended":            null,
                "dateInspected":           null,
                "dateModified":            null,
                "escsn":                   null,
                "extendedBy":              null,
                "inspectedBy":             null,
                "inspectComplete":         "F",
                "inspectCompleteBool":     false,
                "isResultTextRevised":     "F",
                "isTaskPlanTextRevised":   selectedRows[i].ncTaskCodeText ? "T" : "F",
                "lastEscLoginid":          null,
                "lineNumber":              this.ncLineItem.lineNumber ? this.ncLineItem.lineNumber : 1,
                "ncsn":                    this.ncRecord.ncsn,
                "ncLetter":                this.ncLineItem.ncLetter ? this.ncLineItem.ncLetter : 'A',
                "ncLetterOrd":             0,
                "nextEscDate":             null,
                "parentTpsn":              0,
                "predecessorId":           0,
                "resultMtsn":              0,
                "revision":                1,
                "skillLevel":              selectedRows[i].skillLevel,
                "taskCode":                selectedRows[i].taskCode,
                "taskComplete":            "F",
                "taskCompleteBool":        false,
                "taskDesc":                selectedRows[i].taskDesc,
                "taskId":                  1,
                "taskPlanMtsn":            0,
                "taskSequence":            ++lastSequence,
                "tpsn":                    0,
                "whoModified":             this.userData.loginId,
                "resultsText":             '',
                "taskPlanText":            selectedRows[i].ncTaskCodeText,
                "taskPlanType":            selectedRows[i].taskPlanType,
                "isEditable":              true,
                "preventPriorTaskEditSeq": selectedRows[i].preventPriorTaskEditSeq
            };
            this.ncTaskPlanGridData.push(taskObject);
        }
        this.saveTaskPlans();
    }

    saveTaskPlans(): Promise<void> {
        let ncLettersList = [ this.ncLineItem.ncLetter ];
        let lineNumbers = [ this.ncLineItem.lineNumber ];
        let request: NcTaskPlanUpdateDTO = {
            "businessUnit": this.userData.businessUnit,
            "ncsn":         this.ncRecord.ncsn,
            "loginId":      this.userData.loginId,
            "ncTaskPlans":  this.ncTaskPlanGridData,
            "letters":      ncLettersList,
            "lineNumbers":  lineNumbers
        };

        return firstValueFrom(this.ncDispositionService.saveNcTaskPlans(request))
            .then(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    this.displayErrorMessage();
                } else {
                    this.updateDmWhereUsedListForTaskPlans(data.ncTaskPlans);
                    for (let i = 0; i < data.ncTaskPlans.length; i++) {
                        let taskPlan: NcTaskPlanExtended =  data.ncTaskPlans[i];
                        //Database handles taskComplete and inspectComplete as strings, but we want grid functionality of a boolean cell, so mapping strings to boolean values.
                        taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType);
                        taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType);
                    }
                    this.ncData.ncRecord = data.ncRecord;
                    this.domain.setNcData(this.ncData);
                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                    this.updateNcLineItem();
                    this.updateWithNcRecord(this.ncData.ncRecord);
                    if (this.forceProcessChildNc) {
                        this.processChildNc();
                    } else {
                        this.moveToTaskPlan();
                    }
                }
            });
    }

    isInspectionCompleteEditable(taskCode: string): boolean {
        if (taskCode != null) {
            switch (taskCode.toLowerCase()) {
                case 'a':
                    return false;
                case 'i':
                    return true;
                case 'b':
                    return true;
                default:
                    $log.error('isInspectionCompleteEditable - invalid case: ', taskCode);
                    return false;
            }
        } else {
            return false;
        }
    }
    
    isTaskCompleteEditable(taskPlanType: string): boolean {
        if ((this.ncRecord.ncStatus.toLowerCase() == 'wpd' || this.ncRecord.ncStatus.toLowerCase() == 'wd' || this.ncRecord.ncStatus.toLowerCase() == 'wca' 
            || this.ncRecord.ncStatus.toLowerCase() == 'wcl')) {
            switch (taskPlanType.toLowerCase()) {
                case 't':
                    return true;
                case 'i':
                    return false;
                case 'b':
                    return true;
                default:
                    $log.error('isTaskCompleteEditable - invalid case: ', taskPlanType);
                    return false;
            }
        } else {
            return false;
        }
    }

    cancelTasksUsingTemplate(): void {
        this.taskTemplateModalOpened = false;
        if (this.forceProcessChildNc) {
            this.processChildNc();
        }
    }

    processChildNc(): void {
        hideModal("#allocateDeallocate");
        this.domain.previousStateToReturn = this.domain.stateToReturn;
       
        setTimeout(() => {
            if (this.ncType.childDocType != null && this.ncType.childDocType != "") {
                let params: NcTypeRequestDTO = {
                    "typeCode":     this.ncType.childDocType,
                    "businessUnit": this.userData.businessUnit,
                    "typeRev":      0
                };
                this.ncDispositionService.nonconformanceGetNcType(params)
                    .subscribe(data => {
                        if (data.message) {
                            this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.initiateChildNcCreation(data.ncType);
                        }
                    });
            } else {
                this.openNcTypeModal();
            }
        });
    }

    getLlBomGridConfig(): TipGridConfig<SnBomLower> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.llBomListGridContainer);
        gridConfig.columns = this.ncDispositionService.getLlBomGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                hideModal('#LlBomList');
                this.selectLlBomResolve(e.component.getSelectedRowKeys());
            }
        };
        gridConfig.onCellClick = (e) => {
            e.component.selectRows(e.key, false);
        };
        gridConfig.onSelectionChanged = (e) => {
            this.llBomModalOkEnabled = !listNullOrEmpty(e.selectedRowKeys);
        };
        gridConfig.stateStoring = this.llBomListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.llBomListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    openLlBomModal(llBoms: SnBomLower[]): Promise<SnBomLower[]> {
        this.llBomModalOkEnabled = false;
        if (!this.llBomListGridConfig) {
            this.llBomListGridConfig = this.getLlBomGridConfig();
        }
        this.llBomListGridData = lodash.cloneDeep(llBoms);
        showModal('#LlBomList');
        return new Promise<SnBomLower[]>(resolve => this.selectLlBomResolve = resolve);
    }

    selectLlBom() {
        this.selectLlBomResolve(this.llBomListGrid.getGridInstance().getSelectedRowKeys());
    }

    openNcTypeModal() {
        this.ncTypeListModal.loadComponent().then((element) => {
            let ncTypeListModalParams: NcTypeListParams = {
                "modLinkFrom": "NC",
                "typeSrClass": this.domain.isShopFloorNc ? "P" : "",
                "modalTitle": "PLEASE_ENTER_NC_TYPE",
                "filterCurrentNcType": false,
                "isAppliedToShopFloor": false
            }
            element.showModal(ncTypeListModalParams);
        });
    }

    createChildNc(selectedRows: NcTypeRecResponseDTO[]): void {
        $log.info('Submit NC type');
        let pass = true;

        if (!listNullOrEmpty(selectedRows)) {
            let ncType: NcTypeExtDTO = selectedRows[0];
            this.domain.setSelectedListRow(null);
            let ncResults = this.domain.getNcList();
            let currentGridResults = this.domain.getCurrentGridResults();
            let isNcCreateInit = this.domain.isNcCreateInit;
            this.domain.clear();
            this.domain.setNcList(ncResults);
            this.domain.setCurrentGridResults(currentGridResults);
            this.domain.isNcCreateInit = isNcCreateInit;

            // WR-II-35481-0174.04, WR-II-35481-0174.05
            if (this.domain.isShopFloorNc) {
                if (ncType.forceSerialUse == 'T' && ncType.invokeTraceControl != 'N' && this.domain.sfeWorkOrder.traceBySerialNumber == 'T' && this.domain.sfeWorkOrder.woSerialCount == 0) {
                    pass = false;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("NC_REQUIRES_SERIAL_NUMBERS"), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
            if (pass) {
                this.initiateChildNcCreation(ncType);
            }
        }
    }

    saveDataForDispositionManager(): void {
        if ((this.domain.isNcUpdating)
            || (this.originalActionNeededMemo !== this.actionNeededMemo)
            || (this.originalActionTakenMemo !== this.actionTakenMemo)
            || (this.originalncDescriptionMemo !== this.ncDescription)) {
            let rows = this.dispositionManagerGrid.getGridInstance().getSelectedRowsData();
            if (!listNullOrEmpty(rows)) {
                if (rows[0].ncLine.length == 1) {
                    this.saveNcLine(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0]).then(data => {
                        super.unlockNc(this.ncRecord.ncsn);
                    });
                } else {
                    this.dispositionManagerIndex = this.dispositionManagerGrid.getGridInstance().getRowIndexByKey(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0]);
                    this.saveDispositionManager(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0]).then(data => {
                        this.ncDispositionManagerData = data;
                        super.unlockNc(this.ncRecord.ncsn);
                    });
                }
            }
        } else {
            super.unlockNc(this.ncRecord.ncsn);
        }
    }

    checkFromState(): void {
        if (this.siState == "app.sourceinspection.sourcenccriteriaselect") {
            this.tipSharedService.uiRouter.stateService.go('app.sourceinspection.sourceresults');
        }
    }

    processToNextNcStatus(): void  {
        this.nextStatusAssignee = null;
        
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.ncDispositionService.getNextStatusAssignTo(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (!isNullOrEmptyString(data.approvalGroup)) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if (this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase()) {
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                        this.validateDispositionCodes();
                    } else {
                        let params: ApprovalGroupRequestDTO = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.ncDispositionService.getApprovalData(params)
                            .subscribe(appData =>  {
                                if (appData.message) {
                                    this.warningMessage = this.getVariMessage(appData.message);
                                    this.displayErrorMessage(this.warningMessage);
                                } else {
                                    this.loginIdGridData = appData.loginIdList;
                                    if (!listNullOrEmpty(this.loginIdGridData)) {
                                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                                        this.doValidateDispositionCodes = true;
                                        showModal('#loginIdModal');
                                    } else {
                                        this.ncRecord.ncWhoResp = appData.approvalGroup;
                                        this.nextStatusAssignee = null;
                                        this.validateDispositionCodes();
                                    }
                                }
                            });
                    }
                } else {
                    this.validateDispositionCodes();
                }
            }
        });
    }

    handleReverse(): void {
        let nextStatusAssignee = this.ncRecord.ncWhoResp;
        if (nextStatusAssignee === nextStatusAssignee.toLowerCase()) {
            this.ncRecord.ncWhoResp = nextStatusAssignee;
        } else {
            let params: ApprovalGroupRequestDTO = {
                "businessUnit":  this.userData.businessUnit,
                "approvalGroup": nextStatusAssignee
            };
            this.ncDispositionService.getApprovalData(params)
                .subscribe(appData => {
                    if (appData.message) {
                        this.warningMessage = this.getVariMessage(appData.message);
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.loginIdGridData = appData.loginIdList;
                        if (!listNullOrEmpty(this.loginIdGridData)) {
                            this.loginIdGridConfig = this.getLoginIdGridConfig();
                            this.doValidateDispositionCodes = false;
                            showModal('#loginIdModal');
                        } else {
                            this.ncRecord.ncWhoResp = appData.approvalGroup;
                            super.setHeaderInfo(this.ncRecord);
                            this.domain.isNcUpdating = true;
                            super.saveNcData(this.ncRecord);
                        }
                    }
                });
        }
    }

    loginIdModalClickOk(): void {
        let dataGrid = this.loginIdGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            this.ncRecord.ncWhoResp = selectedRows[0].loginid;
            hideModal('#loginIdModal');
            if (this.doValidateDispositionCodes) {
                this.validateDispositionCodes();
            } else {
                super.setHeaderInfo(this.ncRecord);
                this.domain.isNcUpdating = true;
                super.saveNcData(this.ncRecord);
            }
        }
    }

    validateDispositionCodes(): void {
        let params: NonconformanceGetRequestDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "ncnumber":     this.ncRecord.ncnumber,
        };
        this.ncDispositionService.getNcValidateDispositionCodes(params)
            .subscribe(data =>  {
                if (data.message) {
                    if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WD") {
                        let warningMessage = this.vari[0].DISPOSITION_PREVENT_CLOSURE_ON_WD;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.acceptedWarning = true;
                                    this.processToNextStatus();
                                }
                            });
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                        this.displayErrorMessage(this.warningMessage);
                    }
                } else {
                    this.processToNextStatus();
                }
            });
    }

    loginIdModalClickCancel(): void {
        this.assignToTemp = null;
        hideModal('#loginIdModal');
    }

    processToNextStatus(): void {
        
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "ncType":                     this.ncType.typeCode,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isInternalUser":             this.internalUser,
            "ncWhoResp":                  this.ncRecord.ncWhoResp,
            "userAcceptedAllWarnings":    this.acceptedWarning,
            "alreadyCheckedPopupData":    this.ncType.typeDisPopup != TIP_POPUP_IDS.NC_5_WHY_POPUP
        };
        this.ncDispositionService.processToNextNcStatus(params)
            .subscribe(data => {
                if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    this.warningMessage = this.getVariMessage(data.message);
                    if (!this.warningMessage) {
                        this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    }
                    this.displayErrorMessage(this.warningMessage);
                } else if (data.message && data.message.includes(this.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                    this.warningMessage = data.message;
                    this.displayErrorMessage(this.warningMessage);
                } else if (data.message && data.message == "SUBASSY_COMPONENT_PART_NUMBER_INVALID") {
                    this.warningMessage = this.vari[0].SUBASSY_COMPONENT_PART_NUMBER_INVALID;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            $("#dispPn").trigger("focus");
                        }
                    });
                } else if (data.message && data.messageType == "WARNING") {
                    this.splittedWarningMsgs = data.message.split("%split%");
                    this.showNextSplittedWarningMessage();
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.displayErrorMessage(data.message);
                    }
                    if (data.isCreateApprovalGroup) {
                        this.isCreateApprovalGroup = true;
                        const supplierRestObj = this.getRestrictSupplierParamInfoObj(this.ncRecord.ncSupplier, this.ncRecord.siteCode, 
                            this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                        this.reassignFindFormSettings = {
                            fromModule: "NC_APPROVALS",
                            approvalOnly: false,
                            selectionModeMultiple: false,
                            supplierRestObj: supplierRestObj
                        }
                        this.reassignFindForm.loadComponent().then(element => {
                            element.showPersonApprovalFindForm(false);
                        });
                    } else {
                        let reqParams: NonconformanceGetRequestDTO = {
                            "ncnumber":       data.ncRecord.ncnumber,
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "ncsn":           data.ncRecord.ncsn,
                            "siteCode":       data.ncRecord.siteCode,
                            "supplierNumber": data.ncRecord.ncSupplier,
                            "securityGroups": this.userData.securityGroups
                        };
                        this.nonconformanceService.getNcRecord(reqParams)
                            .subscribe(ncData => {
                                if (ncData.message) {
                                    this.warningMessage = ncData.message;
                                    this.displayErrorMessage(this.warningMessage);
                                } else {
                                    this.domain.setNcData(ncData);
                                    this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                                    this.ncRecord = ncData.ncRecord;
                                    this.updateNcLineItem();
                                    this.updateWithNcRecord(this.ncRecord);
                                    if (this.userData.restrictSupplier) {
                                        this.getDefaultContacts();
                                    }
                                    this.changeState();
                                }
                            });
                    }
                }
            });
    }

    createNCApprovalGroup(newWhoResp: string, approvalGroup: string): void {
        if (newWhoResp) {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":                       this.ncRecord.ncsn,
                "ncType":                     this.ncType.typeCode,
                "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.ncRecord.ncLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,
                "ncWhoResp":                  newWhoResp,
                "userAcceptedAllWarnings":    this.acceptedWarning,
                "alreadyCheckedPopupData":    this.ncType.typeCaPopup != TIP_POPUP_IDS.NC_5_WHY_POPUP
            };
            this.ncDispositionService.processToNextNcStatus(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    hideModal('#findAssigneeModel');
                    this.ncData.ncRecord = data.ncRecord;
                    this.ncRecord = data.ncRecord;
                    super.setHeaderInfo(this.ncRecord);
                    super.navigateToPage('ncapprovals', {}, true);
                }
            });
        }
    }

    changeState(): void {
        this.clearSelectedLetterAndLine();
        if (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyClsPop == 'T'  && this.ncType.typeClsPopup == 84 && this.ncRecord.ncStatus == 'WCL') : false;
            super.navigateToPage( 'ncclosure' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        } else if (this.ncRecord.ncStatus == 'WA') {
            super.navigateToPage('ncapprovals');
        } else if (this.ncRecord.ncStatus == 'WCA') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyCaPop == 'T' && this.ncType.typeCaPopup == 84) : false;
            super.navigateToPage( 'nccausecorrectiveaction' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        }
    }

    getLineQtyForInsertingLine(letter: string): number {
        let lineQtyTemp = 0;
        let nclineQty = 0;
        for (let i = 0; i < this.ncData.nclinesD.length; i++) {
            if (this.ncData.nclinesD[i].ncLetter == letter) {
                lineQtyTemp = lineQtyTemp + this.ncData.nclinesD[i].lineQty;
            }
        }
        for (let i = 0; i < this.ncData.nclines.length; i++) {
            if (this.ncData.nclines[i].ncLetter == letter) {
                nclineQty = this.ncData.nclines[i].lineQty;
                break;
            }
        }
        let lineQty = nclineQty - lineQtyTemp;
        return ((lineQty >= 0) ? lineQty : 0);
    }

    getNcLineForInsertingLine(letter: string): Ncline {
        for (let i = 0; i < this.ncData.nclines.length; i++) {
            if (this.ncData.nclines[i].ncLetter == letter) {
                return this.ncData.nclines[i];
            }
        }
        return {};
    }

    getNcLineCaCoForInsertingLine(letter: string): NclineC {
        if (this.ncData.nclinesCaCo) {
            let caCoLine = this.ncData.nclinesCaCo.filter(row => row.ncLetter == letter);
            return !listNullOrEmpty(caCoLine) ? caCoLine[0] : {};
        }
        return {};
    }

    getCauseCodeForInsertingLine(letter: string): string {
        let causeCode = null;
        if (this.ncData.nclinesCaCo) {
            for (let i = 0; i < this.ncData.nclinesCaCo.length; i++) {
                if (this.ncData.nclinesCaCo[i].ncLetter == letter) {
                    causeCode = this.ncData.nclinesCaCo[i].caCode;
                    break;
                }
            }
        }
        if (!causeCode) {
            for (let i = 0; i < this.ncData.nclines.length; i++) {
                if (this.ncData.nclines[i].ncLetter == letter) {
                    causeCode = this.ncData.nclines[i].causeCode;
                    break;
                }
            }
        }

        return causeCode;
    }

    getNextLineNumber(letter: string): number {
        if (isNullOrEmpty(this.ncData.nclinesD)) {
            return 1;
        } else {
            let lineNumber = 0;
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                if (this.ncData.nclinesD[i].ncLetter == letter) {
                    if (lineNumber < this.ncData.nclinesD[i].lineNumber) {
                        lineNumber = this.ncData.nclinesD[i].lineNumber;
                    }
                }
            }
            return ++lineNumber;
        }
    }

    getInsertIndex(): number {
        if (isNullOrEmpty(this.ncData.nclinesD)) {
            return 0;
        } else {
            let index = this.ncData.nclinesD.length - 1;
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                if (this.ncData.nclinesD[i].ncLetter == this.selectedLetter) {
                    index = i;
                }
            }
            return ++index;
        }
    }

    getLetterLineIndex(letterAndLine: string): number {
        let index = 0;
        for (let i = 0; i < this.ncData.nclinesD.length; i++) {
            if (this.ncData.nclinesD[i].letterAndLine == letterAndLine) {
                index = i;
            }
        }
        return index;
    }

    getHighestLine(): string {
        if (isNullOrEmpty(this.ncData.nclinesD)) {
            return '';
        } else {
            let highestLine = this.ncData.nclinesD[this.ncData.nclinesD.length - 1].letterAndLine;
            return highestLine;
        }
    }

    setActiveRecord(index: number, autoDisplayPopup: boolean = false): void {
        this.userClickedOkayForNcInvestWarning = [];
        if (!isNullOrEmpty(this.ncData.nclinesD) && index != this.currentLetterScope.currentNumber && index >= 0 && index < this.ncData.nclinesD.length) {
            // No need to hit the server if we can't edit the data
            if (this.isStatusViewOnly || this.isNcNewLineAdded) {
                this.isNcNewLineAdded = false;
                this.setupActiveRecord(index);
                this.setCustomElementsReadOnlyLogic(this.isStatusViewOnly);
            } else {
                this.saveData(false, true, autoDisplayPopup).then(() => {
                    this.setupActiveRecord(index);
                }).catch(() => {
                });
            }
        }
    }

    setupActiveRecord(index: number): void {
        this.ncLineItem = this.getNCLineDisposition(index);
        this.populateCodes();
        this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
        this.checkModifyNclineD();
        this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
        this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
        this.getAllocatedBasedOnLetter();
        this.getChildNc();
        this.updateViews();
        this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
    }

    clickPrevious(): void {
        this.navigateBtnClick = true;
        this.setActiveRecord(this.currentLetterScope.currentNumber - 1);
    }

    clickNext(): void {
        this.navigateBtnClick = true;
        this.setActiveRecord(this.currentLetterScope.currentNumber + 1);
    }

    clickFirst(): void {
        this.navigateBtnClick = true;
        this.setActiveRecord(0);
    }

    clickLast(): void {
        this.navigateBtnClick = true;
        this.setActiveRecord(this.ncData.nclinesD.length - 1);
    }

    clickAdd(): void {
        this.isNcNewLineAdded = true;
        if (this.letterList.length > 1) {
            showModal('#letterSelect');
        } else {
            this.selectedLetter  = this.letterList[0];
            if (!listNullOrEmpty(this.ncData.nclinesD)) {
                this.addedNewLine = false;
                this.saveData().then(() => {
                    this.dataLoading = false;
                    this.addLetter();
                }).catch(() => {
                });
            } else {
                this.addLetter();
            }
        }
    }

    clickAddLetter(): void {
        hideModal('#letterSelect');
        
        if (!listNullOrEmpty(this.ncData.nclinesD)) {
            this.saveData().then(() => {
                this.dataLoading = false;
                this.addLetter();
            }).catch(() => {
            });
        } else {
            this.addLetter();
        }
    }

    handleDefaultDispositionDesc(dispositionDesc: string): Promise<void> {
        let params: StandardDispositionListRequestDTO = {
            "shortDesc":    dispositionDesc,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.ncDispositionService.getStandardDispositionList(params)).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.displayErrorMessage();
            } else {
                let dispositionDataListGridData = data.dispositionRecordList;
                return this.getStandardDispoMemoText(dispositionDataListGridData[0]).then(()=>{
                    this.actuallyAppendStandardDispo('R').then(()=>{
                        this.isStandardTextUsed = true;
                        this.ncLineItem.dispMtsn = dispositionDataListGridData[0].standDispMtsn || 0;
                        this.handleNcLineLoad();
                        if (!this.autoAssignSerial && !listNullOrEmpty(this.serialAssignGridData)) {
                            this.updateQuantityBasedOnGrid();
                        }
                        this.finishedLoadingDefDispDesc = true;
                    });
                });
            }
        });
    }

    addLetter(): void {
        this.finishedLoadingDefDispDesc = false;
        let lineNum = this.getNextLineNumber(this.selectedLetter);
        if (this.isMultipleWorkOrderAttachedWithNC && lineNum > 1) {
            if (this.domain.ncType.allowZeroSplit != 'T') {
                this.warningMessage = this.vari[0].NC_LETTER_CANNOT_BE_SPLIT_WHEN_MULTIPLE_WORK_ORDER;
                this.displayErrorMessage(this.warningMessage);
                return;
            } else {
                this.isMultiWorkWithZeroSplit = true;
                this.setElementState("lineQty", 'T', "O", "F");
            }
        } else {
            this.isMultiWorkWithZeroSplit = false;
            this.setElementState("lineQty", !this.isNcNonTraceable ? 'T' : 'F', "O", "F");
        }
        let lineQty = this.getLineQtyForInsertingLine(this.selectedLetter);
        if (lineQty == 0 && this.domain.ncType.allowZeroSplit != 'T') {
            this.warningMessage = this.vari[0].LINE_QTY_MUSTBE_GREATER_THAN_ZERO + ": " + this.selectedLetter + lineNum.toString();
            this.displayErrorMessage(this.warningMessage);
            return;
        }
        let causeCodeToFill = this.getCauseCodeForInsertingLine(this.selectedLetter);
        let ncLineForInsertingLetter = this.getNcLineForInsertingLine(this.selectedLetter);
        let disposition = ncLineForInsertingLetter.disposition;
        let dispPn = ncLineForInsertingLetter.dispPn;
        let dispPnSn = ncLineForInsertingLetter.dispPnSn;
        let referenceDesignator = ncLineForInsertingLetter.referenceDesignator;
        this.checkForTaskPlan = true;
        this.ncLineItem =
            {
                "attachmentGrp":              0,
                "attachmentGrpInvestigation": 0,
                "businessUnit":               this.userData.businessUnit,
                "causeCode":                  causeCodeToFill,
                "childDocNcsn":               0,
                "costOfQuality":              0,
                "detailTaskPlanReq":          this.detailTaskPlanReqValue(disposition),
                "disposition":                disposition,
                "dispMtsn":                   0,
                "dispPn":                     dispPn,
                "dispPnSn":                   dispPnSn,
                "dresp":                      null,
                "investigationMtsn":          0,
                "isAttachmentRevised":        'F',
                "isInvestAttachmentRevised":  'F',
                "isInvestTextRevised":        'F',
                "isLetterDeleted":            'F',
                "isPopupRevised":             'F',
                "isTextRevised":              'F',
                "lineNumber":                 lineNum,
                "lineQty":                    (this.ncRecord.ncSerials != 'T' && this.ncRecord.ncLotControlled != 'T') ? lineQty : 0,
                "loginid":                    null,
                "ncsn":                       this.ncRecord.ncsn,
                "ncLetter":                   this.selectedLetter,
                "ncDesc":                     this.getNcDescription(this.selectedLetter),
                "ncLetterOrd":                0,
                "ndate":                      null,
                "popupComplete":              'F',
                "referenceDesignator":        referenceDesignator,
                "revision":                   1,
                "routeCode":                  null,
                "subtierSupplier":            null,
                "letterAndLine":              this.selectedLetter + lineNum.toString(),
                "dispDescription":            '',
                "ncInvestigation":            '',
                "customerReportable":         this.domain.ncType.dfltCustomerReportableVal,
            };
        this.addedNewLine = true;
        this.getAllocatedBasedOnLetter().then(() => {
            this.populateCodes();
            this.setNcLineItemFieldsIncaseLost(causeCodeToFill, disposition, dispPn, dispPnSn, referenceDesignator, null);
            if (this.shouldLoadDefaultDispositionText()) {
                this.handleDefaultDispositionDesc(this.ncType.dispositionDesc);
            } else {
                let isAutoDisplayPopup67 = this.ncType ? (this.ncType.frcDsplyDisPop == 'T' && this.ncRecord.ncStatus == 'WD' && this.ncType.typeDisPopup == 67) : false;
                this.handleNcLineLoad(isAutoDisplayPopup67);
                this.finishedLoadingDefDispDesc = true;
            }
            if (this.isNCDescriptionTaskPlanTextRequired(this.ncLineItem.detailTaskPlanReq, this.ncLineItem.disposition, this.ncTypeTaskPlanTemplates)) {
                this.ncLineItem.dispDescription = this.getNcDescText();
                this.ncLineItem.isTextRevised = 'T';
            }
        });
    }

    shouldLoadDefaultDispositionText(): boolean {
        return this.ncType && !isNullOrEmpty(this.ncType.dispositionDesc);
    }

    handleNcLineLoad(autoDisplayPopup: boolean = false): void {
        if (this.ncData.nclinesD && this.ncData.nclinesD.length == 0) {
            this.ncData.nclinesD.push(this.ncLineItem);
        } else {
            this.ncData.nclinesD.splice(this.getInsertIndex(), 0, this.ncLineItem);
        }

        this.sortLines();
        this.customElementData = {};
        if (this.ncType.ncShowDisDesc == 'T' && this.ncLineItem.disposition != '') {
            this.getDispCodeDesc();
        }
        // this.ncData.nclinesD.push(this.ncLineItem);
        // this.currentLetterScope.letterHighest = this.ncLineItem.ncLetter;
        this.currentLetterScope.highestLine = this.getHighestLine();
        let index = this.getLetterLineIndex(this.ncLineItem.letterAndLine);
        this.setActiveRecord(index, autoDisplayPopup);

        if (this.ncLineItem.lineNumber > 0) {
            this.isPrefillComment = true;
        }

        if (this.isFirstLoad) {
            this.determineCanEditThisStatus();
            this.enableDisableFields();
            this.isFirstLoad = false;
        }
        this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
        this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
    }

    setNcLineItemFieldsIncaseLost(causeCodeToFill: string, disposition: string, dispPn: string, dispPnSn: string, referenceDesignator: string, subtierSupplier: string): void {
        this.ncLineItem.causeCode = causeCodeToFill;
        this.ncLineItem.disposition = disposition;
        this.ncLineItem.dispPn = dispPn;
        this.ncLineItem.dispPnSn = dispPnSn;
        this.ncLineItem.referenceDesignator = referenceDesignator;
        this.ncLineItem.subtierSupplier = subtierSupplier;
    }

    getDispCodeDesc(): void {
        for (var i = 0; i < this.ncData.ncPreDispCodes.length; i++) {
            if (this.ncData.ncPreDispCodes[i].disCode == this.ncLineItem.disposition) {
                this.ncLineItem.dispDescription = (this.ncLineItem.dispDescription || '') + '\n' + (this.ncData.ncPreDispCodes[i].disLongDesc || '');
            }
        }
        this.ncLineItem.isTextRevised = 'T';
    }

    clickDelete(): void {
        if (this.getCannotDelete(this.currentLetterScope.currentNumber)) {
            this.tipSharedService.messageDialogBoxService.show("LETTER_DELETE_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (!this.canDelete) {
            this.warningMessage = this.vari[0].CAN_NOT_DELETE_NC_LETTER;
            this.displayErrorMessage();
        } else {
            this.showDeleteWarningMessageYesNo();
        }
    }

    clickWarningYesDelete(): void {
        if (this.currentLetterScope.currentNumber > -1) {
            let index = this.currentLetterScope.currentNumber;
            this.ncData.nclinesD.splice(index, 1);
            index = index - 1;
            this.currentLetterScope.highestLine = this.getHighestLine();
            this.ncLineItem = this.getNCLineDisposition(index);
            this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
            this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
            this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
            this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
            this.checkModifyNclineD();
            this.getAllocatedBasedOnLetter();
            this.getChildNc();
            this.updateViews();
            this.saveData(false, false);
            this.enableDisableFields();
            this.populateCodes();
            if (this.ncLineItem.lineNumber > 0) {
                this.isPrefillComment = true;
            } else {
                this.isPrefillComment = false;
            }
        }
    }

    clickCancel(): void {
        this.ncLineItem = this.ncData.nclinesD[this.currentLetterScope.currentNumber] = lodash.cloneDeep(this.ncLineItemOrig);
        this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
        this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
        this.checkModifyNclineD();
        this.getChildNc();
        this.updateViews();
        this.populateCodes();
        this.addedNewLine = false;
        this.detailTaskPlanReqChanged = false;
    }

    checkModifyNclineD(): void {
        if (this.ncLineItem) {
            this.hasDependency = true;
            this.enableDisableFields();
            let params: NcLetterAndLineRequestDTO = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter,
                "lineNumber":   this.ncLineItem.lineNumber
            };
            this.ncDispositionService.checkModifyNclineD(params).subscribe(data => {
                this.hasDependency = !data.modifiable;
                this.canDelete = data.allowDelete;
                this.enableDisableFields();
            });
        }
    }

    sortLines(): void {
        if (!isNullOrEmpty(this.ncData.nclinesD)) {
            this.ncData.nclinesD.splice(0, this.ncData.nclinesD.length, ...sortByLetter(this.ncData.nclinesD, item => item.letterAndLine));
        }
    }

    getNCLineDisposition(index: number): NclineD {
        if (index > -1) {
            if (!listNullOrEmpty(this.ncData.nclinesD)) {
                this.currentLetterScope.currentNumber = index;
                this.cannotDelete = false;
                return this.ncData.nclinesD[index];
            }
        }
        this.cannotDelete = true;
        this.currentLetterScope.currentNumber = -1;
        return {};
    }

    getCannotDelete(index: number): boolean {
        let higherExists = false;
        let ncLetter = this.ncData.nclinesD[index].ncLetter;
        let lineNumber = this.ncData.nclinesD[index].lineNumber;
        for (let i = index; i < this.ncData.nclinesD.length; i++) {
            if (this.ncData.nclinesD[i].ncLetter > ncLetter || (this.ncData.nclinesD[i].ncLetter == ncLetter && this.ncData.nclinesD[i].lineNumber > lineNumber)) {
                higherExists = true;
                break;
            }
        }

        return this.isStatusViewOnly || higherExists;
    }

    getLetterFromNumber(currentNumber: number): string {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    // BEGIN FROM DISPOSITION MANAGER
    getNumberFromLetter(letter: string): number {
        if (!letter) {
            return -1;
        }
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getLetterOrd(letter: string): number {
        if (!letter) {
            return -1;
        }
        if (letter.length > 1) {
            return (letter.charCodeAt(0) * 100) + letter.charCodeAt(1);
        } else {
            return letter.charCodeAt(0);
        }
    }

    getHighestNCLineFromDM(): NcLineDTO {
        if (!listNullOrEmpty(this.ncData.ncline)) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < this.ncData.ncline.length; i++) {
                if (this.getNumberFromLetter(this.ncData.ncline[i].ncLetter) > this.getNumberFromLetter(this.ncData.ncline[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return lodash.cloneDeep(this.ncData.ncline[largestNCLineIndex]);
        }
        return {};
    }
    // END FROM DISPOSITION MANAGER

    getHighestNCLine(): NclineD {
        if (!listNullOrEmpty(this.ncData.nclinesD)) {
            return this.ncData.nclinesD[this.ncData.nclinesD.length - 1];
        }
        return {};
    }

    updateViews(): void {
        this.ncLineItemOrig = lodash.cloneDeep(this.ncLineItem);
        this.enableDisableTaskPlanButton();
        this.populateCodes();
        this.getAllAttachments();
        let promise1 = this.loadMemosForLine(this.currentLetterScope.currentNumber);
        promise1.then(() => {
            this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView);
            this.combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView ];
            this.updateUiElementDataSource();
        });
    }

    updateMemosTextForLetter(): void {
        if (this.ncLineItem.isTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.dispMtsn, this.ncLineItem.dispDescription);
        }
        if (this.ncLineItem.isInvestTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.investigationMtsn, this.ncLineItem.ncInvestigation);
        }
    }

    loadMemosForLine(lineIndex: number): Promise<void> {
        if (lineIndex > -1 && this.ncData.nclinesD.length > lineIndex) {
            let promise1 = this.loadMemoTextForLetter(lineIndex);
            let promise2 = this.loadInvestMemoTextForLetter(lineIndex);
            return Promise.all([ promise1, promise2 ]).then(() => {});
        } else {
            return Promise.resolve();
        }
    }

    loadMemoTextForLetter(lineIndex: number): Promise<void> {
        if (!this.textLoadedSet.has(lineIndex)) {
            this.textLoadedSet.add(lineIndex);
            
            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         this.ncData.nclinesD[lineIndex].dispMtsn,
                "businessUnit": this.userData.businessUnit
            };

            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);
                if (memoText != null) {
                    this.ncData.nclinesD[lineIndex].dispDescription = memoText;
                    return Promise.resolve();
                } else {
                    return firstValueFrom(this.ncDispositionService.getMemoText(memoTextReqDto))
                        .then(data => {
                            if (data && data.text !== null && data.text !== "") {
                                this.ncData.nclinesD[lineIndex].dispDescription = data.text;
                                this.domain.setMemoText(memoTextReqDto.mtsn, data.text);
                            }
                        });
                }
            } else {
                this.ncData.nclinesD[lineIndex].dispDescription = '';
                return Promise.resolve();
            }
        } else {
            return Promise.resolve();
        }
    }

    loadInvestMemoTextForLetter(lineIndex: number): Promise<void> {
        if (!this.investTextLoadedSet.has(lineIndex)) {
            this.investTextLoadedSet.add(lineIndex);
            
            // Investigation Description
            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         this.ncData.nclinesD[lineIndex].investigationMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);

                if (memoText != null) {
                    if (memoText !== "") {
                        this.ncData.nclinesD[lineIndex].ncInvestigation = memoText;
                    }
                    return Promise.resolve();
                } else {
                    return firstValueFrom(this.ncDispositionService.getMemoText(memoTextReqDto))
                        .then(data => {
                            if (data && data.text !== null && data.text !== "") {
                                this.ncData.nclinesD[lineIndex].ncInvestigation = data.text;
                                this.domain.setMemoText(memoTextReqDto.mtsn, data.text);
                            }
                        });
                }
            } else {
                this.ncData.nclinesD[lineIndex].ncInvestigation = '';
                return Promise.resolve();
            }
        } else {
            return Promise.resolve();
        }
    }

    saveDispositionAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    saveInvestigationAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.ncLineItem.attachmentGrpInvestigation = attachmentGrp;
        this.ncLineItem.isInvestAttachmentRevised = 'T';
        this.dataModified();
    }

    updateDispositionText(): void {
        this.ncLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    updateInvestigationText(): void {
        this.ncLineItem.isInvestTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags(): void {
        if (this.ncData.nclinesD) {
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                this.ncData.nclinesD[i].isTextRevised = 'F';
                this.ncData.nclinesD[i].isAttachmentRevised = 'F';
                this.ncData.nclinesD[i].isInvestTextRevised = 'F';
                this.ncData.nclinesD[i].isInvestAttachmentRevised = 'F';
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus: boolean): void {
        this.setIsStatusViewOnly(true, canEditThisStatus);
        this.dispositionAttachSettings.isViewOnly = true;
        this.standardDispoAttachSettings.isViewOnly = true;
        this.investigationAttachSettings.isViewOnly = true;
        this.combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView ];
        uiLayoutUtils.setScreenViewOnly(this.combinedArrayOfAllSection);
        this.isQtyReadOnly = true;
    }

    setIsStatusViewOnly(disabled: boolean, canEditThisStatus: boolean = false): void {
        this.domain.setProcessEnabled(!disabled);
        if (!canEditThisStatus) {
            this.isStatusViewOnly = disabled;
        }
        if (this.isStatusViewOnly) {
            if (this.ncRecord && this.ncRecord.ncsn > 0 && !this.domain.lockedByOther) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly || super.objectIsEmpty(this.ncLineItem);
    }

    // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutDisposition(): void {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements(!this.ncData.nclinesD || this.ncData.nclinesD.length == 0);
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let ncType = this.ncType.typeCode;
            let typeRev = this.ncType.typeRev;
            
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     ncType,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.subAssyView, uiLayoutObj.standardView, uiLayoutObj.NCDrawerView, uiLayoutObj.childView, uiLayoutObj.popupView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.subAssyView) {
                            this.subAssyView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.subAssyView, this.subAssyView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.NCDrawerView) {
                            this.NCDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.NCDrawerView, this.NCDrawerView, allSavedElements, allDefaultElements);
                            this.originalNCDrawerView = [];
                            this.NCDrawerView.forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if (uiLayoutObj.childView) {
                            this.childView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.childView, this.childView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements);
                        }
                    }
                }
                this.setEmptyDataSourceIfNullAndDefaultValues(this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView);
                this.combinedArrayOfAllSection = [ this.generalView, this.subAssyView, this.standardView, this.NCDrawerView, this.childView, this.popupView ];
                this.disableIconsForViewOnlyUsers(this.combinedArrayOfAllSection);
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.combinedArrayOfAllSection);
                this.resetMemoTextFlags();
                this.determineCanEditThisStatus();
                if (isNullOrEmpty(this.ncData.nclinesD)) {
                    this.isFirstLoad = true;
                }
                this.enableDisableFields();

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly(false);
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then(data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                this.displayErrorMessage();
                            } else if (data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(false);
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = generateRecordLockInfoMessage(this.vari, data);
                                    this.displayErrorMessage();
                                }
                            } else {
                                this.manageSubscription("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                            }
                        }
                    });
                }
                if (this.isFromNcUIConfig) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                    this.setScreenViewOnly(true);
                } else {
                    if (this.stateParams.autoDisplayPopup84 && !isNullOrEmpty(this.ncLineItem.ncLetter)) {
                        this.openPopup84(this.isQtyReadOnly, this.ncRecord, (this.ncType.frcCmpltPrePop === 'T') ? true : false, this.ncLineItem.ncLetter);
                    }
                }
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
                this.expendOrHideSubAssyPanel();
            });
        });
    }

    determineCanEditThisStatus(): void {
        super.setHeaderInfo(this.ncRecord);
        if (this.isFromNcUIConfig) {
            this.setIsStatusViewOnly(true);
            this.isFromNcUIConfig = true;
            this.currentLetterScope.highestLine = '';
        } else {
            let userCanEdit = (this.domain.userHasEditAccess && this.ncRecord && this.ncRecord.ncStatus
                                && !this.ncData.recordAlreadyLocked && this.screenPerm && this.domain.relatedNcTypeAllowsEdit);
            this.canEditWithoutReverse = false;
            this.canEditThisStatus = false;
            if (userCanEdit) {
                this.canEditThisStatus = (this.ncRecord.ncStatus == "WD");
                if (!this.canEditThisStatus) {
                    switch (this.ncRecord.ncStatus) {
                        case "VD":
                            this.canEditWithoutReverse = false;
                            break;
                        case "CLS":
                            this.canEditWithoutReverse = (this.ncPwAdmin.alwEditWoRevCls == 'T') ? true : false;
                            break;
                        default:
                            this.canEditWithoutReverse = (this.ncPwAdmin.alwEditWoRev == 'T') ? true : false;
                    }
                }
            }
            let canEditThisStatus = (this.screenPerm && this.canEditWithoutReverse);
            if (!userCanEdit || !this.canEditThisStatus || (this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC)) || (this.domain.isNCOnHold())) {
                this.setScreenViewOnly(canEditThisStatus);
            } else {
                this.setIsStatusViewOnly(false);
            }
        }
    }

    validatePartNum(): void {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if (ncType.dispPnValidate == "V") {
            let params: ValidatePartNumberRequestDTO = {
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber":         this.ncLineItem.dispPn
            };
            this.ncDispositionService.validatePartNum(params)
                .subscribe(data =>{
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message];
                        this.lookUpUIElementById.get("dispPn").drawRedBorder = true;
                        this.displayErrorMessage();
                    }
                });
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        this.domain.setNcType(this.ncTypeSetupDomain.ncType);
        this.domain.ncTypeObject = this.ncTypeSetupDomain.ncType;
        this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
        this.updateRecordsToElementsRelation();
        let ncType = this.ncType.typeCode;
        let typeRev = this.ncType.typeRev;
        let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView, true);
        let subAssyView = uiLayoutUtils.getViewWithoutDataSources(this.subAssyView, true);
        let standardView = uiLayoutUtils.getViewWithoutDataSources(this.standardView, true);
        let NCDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.NCDrawerView, true);
        let childView = uiLayoutUtils.getViewWithoutDataSources(this.childView, true);
        let popupView = uiLayoutUtils.getViewWithoutDataSources(this.popupView, true);

        let uiLayout = { "generalView": generalView, "subAssyView": subAssyView, "standardView": standardView, "NCDrawerView": NCDrawerView, "childView": childView, "popupView": popupView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     ncType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                this.displayErrorMessage(this.warningMessage);
            }
        });
    }

    allocatedDeallocate(): void {
        showModal("#allocateDeallocate");
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignGridConfig();
        this.resetSplitFlags();
    }

    closeAllocateDeallocate(): void {
        this.saveData(false, false);
    }

    getSerialAssignGridConfig(): TipGridConfig<NcSerialDisposition> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.serialAssignGridContainer);
        gridConfig.columns = this.ncDispositionService.getSerialAssignGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    loadSerialAssignGridWithData(): void {
        this.saveCancelQtyDisable = true;
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData = [];
    }

    /* Trace grid */
    getTraceGridConfig(): TipGridConfig<NcSerialDisposition> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceGridContainer);
        gridConfig.columns = this.ncDispositionService.getTraceGridColumns(this.vari[0]);
        gridConfig.height = 400;
        gridConfig.selection = {
            "mode": 'multiple',
            "showCheckBoxesMode": 'always'
        };

        let dataGrid = this.traceGrid.getGridInstance();
        dataGrid.refresh();

        gridConfig.onContentReady = (e) => {
            var keys = e.component.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                this.enableDisableSplitButton(keys[0]);
            } else {
                this.isSplitDisabled = true;
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar(e.component.getSelectedRowsData());
                var keys = e.component.getSelectedRowKeys();
                if (!listNullOrEmpty(keys)) {
                    this.enableDisableSplitButton(keys[0]);
                } else {
                    this.isSplitDisabled = true;
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.setDataToGlobalVar(e.component.getSelectedRowsData());
            var keys = e.component.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                this.enableDisableSplitButton(keys[0]);
            } else {
                this.isSplitDisabled = true;
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "enabled": false
        };
        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig(): TipGridConfig<NcSerialDisposition> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.assignGridContainer);
        gridConfig.columns = this.ncDispositionService.getAssignGridColumns(this.vari[0]);
        gridConfig.height = 400;
        gridConfig.selection = {
            "mode": 'multiple',
            "showCheckBoxesMode": 'always'
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar(e.component.getSelectedRowsData());
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.setDataToGlobalVar(e.component.getSelectedRowsData());
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "enabled": false
        };
        return gridConfig;
    }

    // BEGIN FROM DISPOSITION MANAGER
    getDispositionManagerGridConfig(): TipGridConfig<ExtendedNcDispositionManager> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dispositionManagerGridContainer);
        gridConfig.columns = this.ncDispositionService.getNcDispositionManagerColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 350;
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedDisposition = e.selectedRowsData[0];

            e.component.saveEditData();
            let deslectedRowCnt = e.currentDeselectedRowKeys.length;
            if (deslectedRowCnt > 0 && this.domain.isNcUpdating == true) {
                const deselectedRow = e.currentDeselectedRowKeys[0];
                if (deselectedRow.ncLine.length == 1) {
                    this.saveNcLine(deselectedRow);
                } else {
                    this.usePreviousDispositionRecord = true;
                    this.saveDispositionManagerData(deselectedRow);
                }
            }
            const data = this.selectedDisposition;
            if (data) {
                if (!(this.domain.isNcUpdating && deslectedRowCnt == 0)) {
                    this.previousDisposition = this.dispositionCode;
                    this.previousActionNeededMemo = this.actionNeededMemo;
                    this.previousActionTakenMemo = this.actionTakenMemo;
                    this.previousOriginalActionNeededMemo = this.originalActionNeededMemo;
                    this.previousOriginalActionTakenMemo = this.originalActionTakenMemo;
                    this.previousActionNeededAttachmentGrp = this.actionNeededAttachSettings.attachmentGrp;
                    this.previousActionTakenAttachmentGrp = this.actionTakenAttachSettings.attachmentGrp;
                    this.updateMemoFields(data);
                }
                this.dispositionCode = data.disposition;
                this.disableDisposition = ((data.ncLine.length == 1) ||
                    (data.taskCode == "A" && data.actionCompleteBool) ||
                    (data.taskCode == "I" && data.inspectionCompleteBool) ||
                    (data.taskCode == "B" && data.actionCompleteBool && data.inspectionCompleteBool) ||
                    this.ncRecord.ncStatus != 'WD' ||
                    !this.domain.userHasEditAccess ||
                    !this.domain.relatedNcTypeAllowsEdit);
            }
            if(deslectedRowCnt > 0) {
                this.domain.isNcUpdating = false;
            }
        };
        gridConfig.onEditingStart = (e) => {
            e.cancel = true;
            if (this.currentRowIsReadOnly) {
                e.cancel = true;
            } else {
                if (this.ncRecord.ncStatus == 'WD' && this.domain.userHasEditAccess && this.domain.relatedNcTypeAllowsEdit) {
                    if (e.column.dataField === 'inspectionCompleteBool' && (e.data.taskCode === 'B' || e.data.taskCode === 'I') && this.ncPwAdmin.allowMarkDispInspectComp == 'T') {
                        e.cancel = false;
                    }
                    if (e.column.dataField === 'actionCompleteBool' && (e.data.taskCode === 'B' || e.data.taskCode === 'A') && this.ncPwAdmin.allowMarkDispActionComp == 'T') {
                        e.cancel = false;
                    }
                }
            }
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data") {
                if (e.column.dataField === 'inspectionCompleteBool') {
                    if (e.data.taskCode === 'B' || e.data.taskCode === 'I') {
                        e.cellElement.classList.add('ge-blue-background');
                    } else {
                        e.cellElement.innerHTML = '';
                    }
                }
                if (e.column.dataField === 'actionCompleteBool') {
                    if (e.data.taskCode === 'B' || e.data.taskCode === 'A') {
                        e.cellElement.classList.add('ge-blue-background');
                    } else {
                        e.cellElement.innerHTML = '';
                    }
                }
            }
        };
        gridConfig.onRowUpdated = (e) => {
            this.domain.isNcUpdating = true;
        };
        gridConfig.onCellClick = (clickedCell) => {
            if (clickedCell.rowType !== 'data') {
                return;
            }

            var currentRow = clickedCell.component.getSelectedRowKeys()[0];

            const column = clickedCell.column;
            const dataField = column.dataField;
            const data = clickedCell.data;

            if (currentRow && (clickedCell.data.ncLine !== currentRow.ncLine)) {
                if (this.domain.isNcUpdating && (dataField === 'actionCompleteBool' || dataField === 'inspectionCompleteBool')) {
                    this.focusId = null;
                    this.displayErrorMessage(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"));
                    clickedCell.data.inspectionCompleteBool = clickedCell.data.inspectionCompleteOriginal == "T";
                    clickedCell.data.actionCompleteBool = clickedCell.data.actionCompleteOriginal == "T";
                    return;
                }
                clickedCell.component.selectRows([clickedCell.key], false);
            }
            if (dataField !== 'actionCompleteBool' && dataField !== 'inspectionCompleteBool') {
                return;
            }
            if (dataField === 'actionCompleteBool' && (!this.domain.userHasEditAccess || this.currentRowIsReadOnly || !this.domain.relatedNcTypeAllowsEdit)) {
                return;
            }
            if (dataField === 'inspectionCompleteBool' && (!this.domain.userHasEditAccess || this.currentRowIsReadOnly || !this.domain.relatedNcTypeAllowsEdit)) {
                return;
            }

            if (lodash.isEqual(dataField, 'inspectionCompleteBool')) {
                if (data.taskCode === 'B' || data.taskCode === 'I') {
                    if (clickedCell.data.inspectionCompleteBool) {
                        clickedCell.data.inspectionComplete = 'T';
                        if (clickedCell.data.inspectionComplete !== clickedCell.data.inspectionCompleteOriginal) {
                            clickedCell.data.inspectedBy = this.userData.loginId;
                            clickedCell.data.updateDateInspected = true;
                        } else {
                            clickedCell.data.updateDateInspected = false;
                        }
                    } else {
                        clickedCell.data.dateInspected = null;
                        clickedCell.data.inspectedBy = '';
                        clickedCell.data.inspectionComplete = 'F';
                    }
                    this.setProcessButton();
                } else {
                    clickedCell.data.inspectionCompleteBool = false;
                    this.setProcessButton();
                }
            } else if (lodash.isEqual(dataField, 'actionCompleteBool')) {
                if (data.taskCode === 'B' || data.taskCode === 'A') {
                    if (clickedCell.data.actionCompleteBool) {
                        clickedCell.data.actionComplete = 'T';
                        if (clickedCell.data.actionComplete !== clickedCell.data.actionCompleteOriginal) {
                            clickedCell.data.actionCompletedBy = this.userData.loginId;
                            clickedCell.data.updateDateActionCompleted = true;
                        } else {
                            clickedCell.data.updateDateActionCompleted = false;
                        }
                    } else {
                        clickedCell.data.dateActionCompleted = null;
                        clickedCell.data.actionCompletedBy = '';
                        clickedCell.data.actionComplete = 'F';
                    }
                    this.setProcessButton();
                } else {
                    clickedCell.data.actionCompleteBool = false;
                    this.setProcessButton();
                }
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.dispositionManagerIndex && this.dispositionManagerIndex > 0) {
                e.component.selectRowsByIndexes([this.dispositionManagerIndex]);
                this.dispositionManagerIndex = 0;
            }
            const selectedRowKeys = e.component.getSelectedRowKeys();
            if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
                e.component.selectRowsByIndexes([0]);
            }
            const data = e.component.getSelectedRowsData()[0];
            this.loadNonGridFields(data);
        };
        return gridConfig;
    }

    getDispositionManagerAuditGridConfig(): TipGridConfig<ExtendedNcDispositionManager> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dispositionManagerAuditGridContainer);
        gridConfig.columns = this.ncDispositionService.getNcDispositionManagerAuditColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 190;
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedDisposition = e.selectedRowsData[0];

            const data = this.selectedDisposition;
            if (data) {
                this.updateAuditMemoFields(data);
            }
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data") {
                if (e.column.dataField === 'inspectionCompleteBool') {
                    e.cellElement.classList.add('ge-blue-background');
                }
                if (e.column.dataField === 'actionCompleteBool') {
                    e.cellElement.classList.add('ge-blue-background');
                }
            }
        };
        gridConfig.onContentReady = (e) => {
            const selectedRowKeys = e.component.getSelectedRowKeys();
            if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
                e.component.selectRowsByIndexes([0]);
            }
            const data = e.component.getSelectedRowsData()[0];
            if (data) {
                this.updateAuditMemoFields(data);
            }
        };
        return gridConfig;
    }

    updateAuditMemoFields(data: ExtendedNcDispositionManager): void {
        //Action Needed Memo
        let actionNeededMemoRequest: MemoRequestDTO = {};
        actionNeededMemoRequest.mtsn = data.actionNeededMtsn || 0;
        actionNeededMemoRequest.moduleType = 'NC';
        actionNeededMemoRequest.businessUnit = this.userData.businessUnit;

        this.ncDispositionService.getMemoAudit(actionNeededMemoRequest)
            .subscribe(result => {
                this.actionNeededMemoTextAudit = result.text;
            });
        this.actionNeededAttachSettings.attachmentGrp = data.attachmentGrpActionNeeded;

        //Action Taken Memo
        let actionTakenMemoRequest: MemoRequestDTO = {};
        actionTakenMemoRequest.mtsn = data.actionTakenMtsn || 0;
        actionTakenMemoRequest.moduleType = 'NC';
        actionTakenMemoRequest.businessUnit = this.userData.businessUnit;

        this.ncDispositionService.getMemoAudit(actionTakenMemoRequest)
            .subscribe(result => {
                this.actionTakenMemoTextAudit = result.text;
            });
        this.actionTakenAttachSettings.attachmentGrp = data.attachmentGrpActionTaken;
    }

    setProcessButton(): void {
        this.dispositionManagerIsIncomplete = false;
        this.ncDispositionManagerData.forEach(c => {
            if (c.ncLine) {
                if ((c.ncLine.length == 1) ||
                    (c.taskCode == "A" && !c.actionCompleteBool) ||
                    (c.taskCode == "I" && !c.inspectionCompleteBool) ||
                    (c.taskCode == "B" && !(c.actionCompleteBool && c.inspectionCompleteBool))) {
                    this.dispositionManagerIsIncomplete = true;
                }
            }
        });
        this.updateProcessEnabled();
    }

    getDefectCodes(): Promise<DefectCodeResponseDTO[]> {
        const ncRequestDTO: SimpleCodeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginid":      this.userData.loginId
        };
        return firstValueFrom(this.ncDispositionService.getDefectCodes(ncRequestDTO)).then(result => result);
    }

    getDispositionManagerData(nonconformanceGetRequestDto: NonconformanceGetRequestDTO): void {
        this.ncDispositionService.getDispositionManagerData(nonconformanceGetRequestDto).subscribe(result => {
            if (result && result.length > 0 &&  result[0].message) {
                this.tipSharedService.messageDialogBoxService.show(result[0].message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            } else if (result && result.length > 0) {
                for (let i = 0; i < result.length; i++) {
                    let dispositionManager: ExtendedNcDispositionManager = result[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
    
                this.ncDispositionManagerData = result;
                this.setProcessButton();
    
                this.dispositionManagerGridConfig = this.getDispositionManagerGridConfig();
                this.dispositionManagerAuditGridConfig = this.getDispositionManagerAuditGridConfig();
                this.initAttachmentBars();
            }

            if (!this.domain.userHasEditAccess || !this.domain.relatedNcTypeAllowsEdit) {
                this.ncDescriptionAttachSettings.isViewOnly = true;
                this.actionNeededAttachSettings.isViewOnly = true;
                this.actionTakenAttachSettings.isViewOnly = true;
            }
        });
    }

    isActionCompleteEditable(taskCode: string): boolean {
        if (taskCode != null) {
            switch (taskCode.toLowerCase()) {
                case 'a':
                    return true;
                case 'i':
                    return false;
                case 'b':
                    return true;
                default:
                    $log.error('isActionCompleteEditable - invalid case: ', taskCode);
                    return false;
            }
        } else {
            return false;
        }
    }

    updateDefectCodeFromSelect(): void {
        let defectDesc = "";
        for (let i = 0; i < this.defectCodes.length; i++) {
            if (this.defectCodes[i].defectCode === this.defectCode.defectCode) {
                defectDesc = this.defectCodes[i].defLongDesc;
                break;
            }
        }
        this.defectCode.defLongDesc = defectDesc;
    }

    getDispositionCodes(useDisToTypRel: string): Promise<DispositionCodeResponseDTO[]> {
        const ncRequestDTO: SimpleCodeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginid":      this.userData.loginId,
            "useRelation":  useDisToTypRel,
            "typeCode":     this.ncData.ncType
        };
        return firstValueFrom(this.ncDispositionService.getDispositionCodes(ncRequestDTO)).then(result => result);
    }

    addLetterButtonClick(): void {
        this.addLetterNcDescriptionAttachSettings.attachmentGrp = 0;
        this.defectCode = lodash.cloneDeep(this.defectCodes[0]);
        this.defectQty = 0;
        this.addLetterNcDescription = null;
        this.letterHighest = this.getHighestNCLineFromDM().ncLetter;
        this.currentLetterScope.currentNumber = this.getNumberFromLetter(this.letterHighest) + 1 ;
        this.tempHighestLetter = this.getLetterFromNumber(this.currentLetterScope.currentNumber);
    }

    addLetterOkClick(): void {
        this.ncLineItem =
        {
            "ncsn":                0,
            "ncLetter":            this.tempHighestLetter,
            "revision":            0,
            "businessUnit":        this.userData.businessUnit,
            "defectCode":          this.defectCode.defectCode,
            "loginid":             this.userData.loginId,
            "defectQty":           this.defectQty,
            "description":         this.addLetterNcDescription,
            "nclineMtsn":          0,
            "attachmentGrp":       this.addLetterNcDescriptionAttachSettings.attachmentGrp,
            "dispPn":              null,
            "dispPnSn":            null,
            "modLinkFrom":         '',
            "defectLocation":      '',
            "modLinkSN":           0,
            "referenceDesignator": '',
            "serials":             [],
            "isTextRevised":       'T',
            "lineQty":             1
        };
        this.ncLineItem.serials.push(this.serialNumber);
        this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);

        this.ncData.serialCreate.push({
            "ncsn":         1,
            "ncLetter":     this.tempHighestLetter,
            "ncTransactSn": 0,
            "businessUnit": this.userData.businessUnit,
            "quantity":     1,
            "serialNumber": this.serialNumber
        });

        this.populateCodes();

        this.ncData.ncline.push(lodash.cloneDeep(this.ncLineItem));
        this.letterHighest = this.ncLineItem.ncLetter;
        this.saveExistingNCData(this.ncData, false);

        let dispositionSaveRequest: NcDispositionManagerSaveRequestDto = {};
        dispositionSaveRequest.ncsn = this.ncData.ncsn;
        dispositionSaveRequest.ncLetter = this.tempHighestLetter;
        dispositionSaveRequest.ncLine = this.tempHighestLetter;
        dispositionSaveRequest.businessUnit = this.userData.businessUnit;
        dispositionSaveRequest.actionComplete = "F";
        dispositionSaveRequest.inspectionComplete = "F";
        dispositionSaveRequest.revision = 0;
        dispositionSaveRequest.attachmentGrpActionNeeded = 0;
        dispositionSaveRequest.attachmentGrpActionTaken = 0;
        dispositionSaveRequest.whoModified = this.userData.loginId;
        this.insertDispositionManagerData(dispositionSaveRequest);
    }

    saveExistingNCData(data: ExtendedNonconformanceDTO, cleanup: boolean = false): Promise<void> {
        let dataToSave = lodash.cloneDeep(data);
        if (dataToSave && dataToSave.ncRecord && dataToSave.ncRecord.ncDateCreat) {
            dataToSave.ncRecord.ncDateCreat = dateToFrmtDateDetailed(dataToSave.ncRecord.ncDateCreat);
        }
        if (dataToSave && dataToSave.ncRecord && dataToSave.ncRecord.dateModified) {
            dataToSave.ncRecord.dateModified = dateToFrmtDateDetailed(dataToSave.ncRecord.dateModified);
        }
        if (dataToSave && dataToSave.ncRecord && dataToSave.ncRecord.dueDate) {
            dataToSave.ncRecord.dueDate = dateToFrmtDate(dataToSave.ncRecord.dueDate);
        }
        if (!cleanup) {
            return firstValueFrom(this.ncDispositionService.saveExistingNonConformance(dataToSave, cleanup)).then(data1 => {
                this.updateDmWhereUsedListForNcDescAttach();
                super.ncDataWasSaved();
                let reqParams: NonconformanceGetRequestDTO = {
                    "ncnumber":       this.ncRecord.ncnumber,
                    "loginId":        this.userData.loginId,
                    "businessUnit":   this.userData.businessUnit,
                    "ncsn":           this.ncRecord.ncsn,
                    "siteCode":       this.ncRecord.siteCode,
                    "supplierNumber": this.ncRecord.ncSupplier,
                    "securityGroups": this.userData.securityGroups
                };
                return firstValueFrom(this.nonconformanceService.getNcRecord(reqParams))
                    .then(ncData => {
                        if (ncData.message) {
                            this.warningMessage = ncData.message;
                            this.displayErrorMessage(this.warningMessage);
                        } else {
                            this.domain.setNcData(ncData);
                            this.ncData = ncData;
                            this.ncDataCopy = lodash.cloneDeep(this.domain.getNcData());
                            this.ncRecord = ncData.ncRecord;
                            this.updateWithNcRecord(this.ncRecord);
                            this.determineCanEditThisStatus();
                            this.enableDisableFields();
                            if (this.userData.restrictSupplier) {
                                this.getDefaultContacts();
                            }
                        }
                    });
            });
        } else {
            return firstValueFrom(this.ncDispositionService.saveExistingNonConformance(dataToSave, cleanup)).then(() => {});
        }
    }

    addDispositionButtonClick(): void {
        this.ncLetters = [];
        this.ncData.ncline.forEach(c => {
            this.ncLetters.push(c);
        });
        this.ncLetter = lodash.cloneDeep(this.ncLetters[0]).ncLetter;
        this.updateNcLineFromSelect();
        this.taskCode = "A";
    }

    addDisposition(): void {
        this.ncDispositionData =
        {
            "ncsn":         this.ncData.ncsn,
            "ncLetter":     this.ncLetter,
            "lineNumber":   this.ncLetterLine,
            "businessUnit": this.userData.businessUnit,
            "disposition":  this.ncData.ncTypeObject.dfltDispMngDispCode,
            "ncTransactSn": this.ncData.serialMaster[0].transactSn,
            "whoModified":  this.userData.loginId,
            "ncLetterOrd":  this.getLetterOrd(this.ncLetter)
        };

        this.ncDispositionService.insertDisposition(this.ncDispositionData);

        let dispositionSaveRequest: NcDispositionManagerSaveRequestDto = {};
        dispositionSaveRequest.ncsn = this.ncData.ncsn;
        dispositionSaveRequest.ncLetter = this.ncLetter;
        dispositionSaveRequest.ncLine = this.ncLetter + this.ncLetterLine;
        dispositionSaveRequest.businessUnit = this.userData.businessUnit;
        dispositionSaveRequest.actionComplete = "F";
        dispositionSaveRequest.inspectionComplete = "F";
        dispositionSaveRequest.attachmentGrpActionNeeded = 0;
        dispositionSaveRequest.attachmentGrpActionTaken = 0;
        dispositionSaveRequest.whoModified = this.userData.loginId;
        dispositionSaveRequest.lineNumber = this.ncLetterLine;
        dispositionSaveRequest.taskCode = this.taskCode;
        dispositionSaveRequest.disposition = this.ncData.ncTypeObject.dfltDispMngDispCode;
        if (this.ncLetterLine == 1) {
            dispositionSaveRequest.revision = 1;
            this.updateDispositionLine(dispositionSaveRequest);
        } else {
            dispositionSaveRequest.revision = 0;
            this.insertDispositionManagerData(dispositionSaveRequest);
        }
    }

    updateNcLineFromSelect(): void {
        this.ncLetterLine = 0;
        this.ncDispositionManagerData.forEach(c => {
            if ((c.ncLetter == this.ncLetter) && (c.lineNumber != null) && (c.lineNumber > this.ncLetterLine)) {
                this.ncLetterLine = c.lineNumber;
            }
        });
        this.ncLetterLine = this.ncLetterLine + 1;
    }

    updateDispositionCodeFromSelect(): void {
        this.domain.isNcUpdating = true;
        this.domain.dispositionManagerDispositionChanged = true;
    }

    insertDispositionManagerData(dto: NcDispositionManagerSaveRequestDto): Promise<void> {
        return firstValueFrom(this.ncDispositionService.insertDispositionManagerData(dto))
            .then(result => {
                for (let i = 0; i < result.length; i++) {
                    let dispositionManager: ExtendedNcDispositionManager = result[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
                this.ncDispositionManagerData = result;
                this.setProcessButton();
            });
            
    }

    updateDispositionLine(dto: NcDispositionManagerSaveRequestDto): Promise<void> {
        return firstValueFrom(this.ncDispositionService.updateDispositionLine(dto))
            .then(result => {
                for (let i = 0; i < result.length; i++) {
                    const dispositionManager: ExtendedNcDispositionManager = result[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                }
                this.ncDispositionManagerData = result;
                this.setProcessButton();
            });
    }

    getDescriptionSettings(ncLetter: string): void {
        this.descriptionMtsn = 0;
        this.descriptionAttachGrp = 0;
        this.ncData.ncline.forEach(c =>{
            if (c.ncLetter === ncLetter) {
                this.descriptionMtsn = c.nclineMtsn;
                this.descriptionAttachGrp = c.attachmentGrp;
            }
        });
    }

    loadNonGridFields(data: ExtendedNcDispositionManager): void {
        if (data && !this.domain.isNcUpdating) {
            this.dispositionCode = data.disposition;
            this.updateMemoFields(data);
        }
    }

    updateMemoFields(data: ExtendedNcDispositionManager): void {
        this.ncDescriptionMemoIsReadOnly = data.ncLine.length != 1;
        this.ncDescriptionAttachSettings.isViewOnly = this.ncDescriptionMemoIsReadOnly;
        this.actionNeededMemoIsReadOnly = ((data.ncLine.length == 1) ||
            (data.taskCode == "A" && data.actionCompleteBool) ||
            (data.taskCode == "I" && data.inspectionCompleteBool) ||
            (data.taskCode == "B" && data.actionCompleteBool && data.inspectionCompleteBool));
        this.actionNeededAttachSettings.isViewOnly = this.actionNeededMemoIsReadOnly;
        this.actionTakenMemoIsReadOnly = this.actionNeededMemoIsReadOnly;
        this.actionTakenAttachSettings.isViewOnly = this.actionTakenMemoIsReadOnly;
        //Action Needed Memo
        let actionNeededMemoRequest: MemoRequestDTO = {};
        actionNeededMemoRequest.rStatus = 'A';
        actionNeededMemoRequest.mtsn = data.actionNeededMtsn || 0;
        actionNeededMemoRequest.moduleType = 'NC';
        actionNeededMemoRequest.businessUnit = this.userData.businessUnit;

        this.ncDispositionService.getMemoText(actionNeededMemoRequest)
            .subscribe(result => {
                this.actionNeededMemo = this.originalActionNeededMemo = result.text;
                
                // Refresh editor content if it's initialized
                if (this.actionNeededComments) {
                    this.richTextEditorService.refreshContent(
                        this.actionNeededComments,
                        result.text || '',
                        { 
                            triggerChange: false,
                            componentDestroyed: this.componentDestroyed 
                        }
                    );
                }
            });
        this.actionNeededAttachSettings.attachmentGrp = data.attachmentGrpActionNeeded;

        //Action Taken Memo
        let actionTakenMemoRequest: MemoRequestDTO = {};
        actionTakenMemoRequest.rStatus = 'A';
        actionTakenMemoRequest.mtsn = data.actionTakenMtsn || 0;
        actionTakenMemoRequest.moduleType = 'NC';
        actionTakenMemoRequest.businessUnit = this.userData.businessUnit;

        this.ncDispositionService.getMemoText(actionTakenMemoRequest)
            .subscribe(result => {
                this.actionTakenMemo = this.originalActionTakenMemo = result.text;
                
                // Refresh editor content if it's initialized
                if (this.actionTakenComments) {
                    this.richTextEditorService.refreshContent(
                        this.actionTakenComments,
                        result.text || '',
                        { 
                            triggerChange: false,
                            componentDestroyed: this.componentDestroyed 
                        }
                    );
                }
            });
        this.actionTakenAttachSettings.attachmentGrp = data.attachmentGrpActionTaken;

        //Nc Description Memo
        this.getDescriptionSettings(data.ncLetter);
        let ncDescriptionMemoRequest: MemoRequestDTO = {};
        ncDescriptionMemoRequest.rStatus = 'A';
        ncDescriptionMemoRequest.mtsn = this.descriptionMtsn || 0;
        ncDescriptionMemoRequest.moduleType = 'NC';
        ncDescriptionMemoRequest.businessUnit = this.userData.businessUnit;

        this.ncDispositionService.getMemoText(ncDescriptionMemoRequest)
            .subscribe(result => {
                this.ncDescription = this.originalNcDescriptionMemo = result.text;
                
                // Refresh editor content if it's initialized
                if (this.ncDescriptionComments) {
                    this.richTextEditorService.refreshContent(
                        this.ncDescriptionComments,
                        result.text || '',
                        { 
                            triggerChange: false,
                            componentDestroyed: this.componentDestroyed 
                        }
                    );
                }
            });
        this.ncDescriptionAttachSettings.attachmentGrp = this.descriptionAttachGrp;
        this.previousNcDescriptionAttachmentGrp = this.descriptionAttachGrp;
    }

    saveAndUnlock(cleanup: boolean = false): void {
        if ((this.domain.isNcUpdating)
            || (this.originalActionNeededMemo !== this.actionNeededMemo)
            || (this.originalActionTakenMemo !== this.actionTakenMemo)
            || (this.originalNcDescriptionMemo !== this.ncDescription)) {
            if (this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0].ncLine.length == 1) {
                this.saveNcLine(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0], cleanup);
            } else {
                this.saveDispositionManager(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0], cleanup);
            }
            if (!cleanup) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        } else {
            if (!cleanup) {
                super.unlockNc(this.ncRecord.ncsn);
            } else {
                this.saveDispositionManager(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0], cleanup);
            }
        }
    }

    saveNcLine(data, cleanup: boolean = false) {
        this.ncData.ncline.forEach(c =>{
            if (c.ncLetter === data.ncLetter) {
                c.description = this.ncDescription;
                c.isTextRevised = this.originalNcDescriptionMemo !== this.ncDescription ? 'T' : 'F';
                c.attachmentGrp = this.ncDescriptionAttachSettings.attachmentGrp;
            }
        });
        return this.saveExistingNCData(this.ncData, cleanup).then(() => {
            let docRevision = this.getDocRevision(this.ncLineItem, this.ncData.nclinesD);
            return this.saveCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber, null, docRevision);
        });
    }

    saveDispositionManagerData(rowData) {
        this.saveDispositionManager(rowData).then(data => {
            this.ncDispositionManagerData = data;
        });
    }

    saveDispositionManager(data, cleanup: boolean = false): Promise<ExtendedNcDispositionManager[]> {
        return this.saveNcLine(data, cleanup).then(() => {
            let dispositionCode = this.usePreviousDispositionRecord ? this.previousDisposition : this.dispositionCode;
            let actionNeededMemo = this.usePreviousDispositionRecord ? this.previousActionNeededMemo : this.actionNeededMemo;
            let actionTakenMemo = this.usePreviousDispositionRecord ? this.previousActionTakenMemo : this.actionTakenMemo;
            let originalActionNeededMemo = this.usePreviousDispositionRecord ? this.previousOriginalActionNeededMemo : this.originalActionNeededMemo;
            let originalActionTakenMemo = this.usePreviousDispositionRecord ? this.previousOriginalActionTakenMemo : this.originalActionTakenMemo;
            let actionNeededAttachmentGrp = this.usePreviousDispositionRecord ? this.previousActionNeededAttachmentGrp : this.actionNeededAttachSettings.attachmentGrp;
            let actionTakenAttachmentGrp = this.usePreviousDispositionRecord ? this.previousActionTakenAttachmentGrp : this.actionTakenAttachSettings.attachmentGrp;
            let dispositionChanged = this.domain.dispositionManagerDispositionChanged;
            let dispositionSaveRequest: DispositionManagerRequestDTO = {};
            dispositionSaveRequest.loginId = this.userData.loginId;
            dispositionSaveRequest.ncsn = data.ncsn;
            dispositionSaveRequest.ncLine = data.ncLine;
            dispositionSaveRequest.businessUnit = this.userData.businessUnit;
            dispositionSaveRequest.actionComplete = data.actionComplete;
            dispositionSaveRequest.actionCompletedBy = data.actionCompletedBy;
            dispositionSaveRequest.inspectionComplete = data.inspectionComplete;
            dispositionSaveRequest.inspectedBy = data.inspectedBy;
            dispositionSaveRequest.attachmentGrpActionNeeded = actionNeededAttachmentGrp;
            dispositionSaveRequest.attachmentGrpActionTaken = actionTakenAttachmentGrp;
            dispositionSaveRequest.whoModified = this.userData.loginId;
            dispositionSaveRequest.disposition = dispositionCode;
            dispositionSaveRequest.revision = data.revision + 1;
            dispositionSaveRequest.actionNeededText = actionNeededMemo;
            dispositionSaveRequest.actionTakenText = actionTakenMemo;
            dispositionSaveRequest.actionNeededMtsn = data.actionNeededMtsn;
            dispositionSaveRequest.actionTakenMtsn = data.actionTakenMtsn;
            dispositionSaveRequest.isActionNeededTextRevised = originalActionNeededMemo !== actionNeededMemo ? 'T' : 'F';
            dispositionSaveRequest.isActionTakenTextRevised = originalActionTakenMemo !== actionTakenMemo ? 'T' : 'F';
            dispositionSaveRequest.updateDateActionCompleted = data.updateDateActionCompleted;
            dispositionSaveRequest.updateDateInspected = data.updateDateInspected;
            dispositionSaveRequest.dateActionCompleted = data.dateActionCompleted;
            dispositionSaveRequest.dateInspected = data.dateInspected;
            this.usePreviousDispositionRecord = false;
            this.domain.dispositionManagerDispositionChanged = false;
            return firstValueFrom(this.ncDispositionService.saveDispositionManager(dispositionSaveRequest, cleanup)).then(result => {
                this.updateDmWhereUsedListForDispositionManager();
                let response: ExtendedNcDispositionManager[] = [];
                for (let i = 0; i < result.dispositionManagerList.length; i++) {
                    let dispositionManager: ExtendedNcDispositionManager = result.dispositionManagerList[i];
                    dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                    dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.actionCompleteOriginal = dispositionManager.actionComplete;
                    dispositionManager.updateDateActionCompleted = false;
                    dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                    dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
                    dispositionManager.inspectionCompleteOriginal = dispositionManager.inspectionComplete;
                    dispositionManager.updateDateInspected = false;
                    response.push(dispositionManager);
                }
                let message = result.message;
                if (message && message == "FORCE_TO_CREATE_CHILD_NC" && dispositionChanged) {
                    this.processChildNc();
                }
                return response;
            });
        });
    }

    saveNcDescriptionAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.ncDescriptionAttachSettings.attachmentGrp = attachmentGrp;
        this.saveNcLine(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0]);
    }

    saveActionNeededAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.actionNeededAttachSettings.attachmentGrp = attachmentGrp;
        this.domain.isNcUpdating = true;
        // this.saveData(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0]);
    }

    saveActionTakenAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.actionTakenAttachSettings.attachmentGrp = attachmentGrp;
        this.domain.isNcUpdating = true;
        // this.saveData(this.dispositionManagerGrid.getGridInstance().getSelectedRowsData()[0]);
    }

    letterNcDescriptionAttachmentSaveEvent(attachmentGrp) {
        this.addLetterNcDescriptionAttachSettings.attachmentGrp = attachmentGrp;
    }

    auditTrailButtonClick(): void {
        let nonconformanceGetRequestDto: NonconformanceGetRequestDTO = {};

        nonconformanceGetRequestDto.businessUnit = this.userData.businessUnit;
        nonconformanceGetRequestDto.loginId = this.userData.loginId;
        nonconformanceGetRequestDto.ncsn = this.ncRecord.ncsn;
        this.getAuditTrailData(nonconformanceGetRequestDto);
    }

    getAuditTrailData(nonconformanceGetRequestDto: NonconformanceGetRequestDTO): void {
        this.ncDispositionService.getDispositionManagerAuditData(nonconformanceGetRequestDto).subscribe(result => {
            for (let i = 0; i < result.length; i++) {
                let dispositionManager: ExtendedNcDispositionManager = result[i];
                dispositionManager.actionCompleteBool = (dispositionManager.actionComplete === 'T' ? true : false);
                dispositionManager.actionCompleteIsEditable = this.isActionCompleteEditable(dispositionManager.taskCode);
                dispositionManager.inspectionCompleteBool = (dispositionManager.inspectionComplete === 'T' ? true : false);
                dispositionManager.inspectionCompleteIsEditable = this.isInspectionCompleteEditable(dispositionManager.taskCode);
            }
            if (result[0].message) {
                this.warningMessage = this.vari[0][result[0].message] ? this.vari[0][result[0].message] : result[0].message;
                this.displayErrorMessage(this.warningMessage);
            } else {
                this.ncDispositionManagerAuditData = result;
            }
        });
    }
    // END FROM DISPOSITION MANAGER

    setDataToGlobalVar(data: NcSerialDisposition[]): void {
        this.moveData = data;
    }

    moveTraceToAssign(): void {
        this.insertNcSerialDisp(this.moveData);
    }

    moveAssignToTrace(): void {
        this.getTransSn(this.moveData);
        if (this.ncSerialClsList && this.ncSerialClsList.length > 0 && this.moveData && this.moveData.length > 0) {
            for (let k = 0; k < this.ncSerialClsList.length; k++) {
                if (this.moveDataTransSn.includes(this.ncSerialClsList[k].ncTransactSn)) {
                    this.warningMessage = this.vari[0].TRACEABILITY_ALLOCATED_TO_SERIAL_NC_LETTER_CLOSURE;
                    this.displayErrorMessage(this.warningMessage);
                    return;
                }
            }
        }
        this.deleteNcSerialDisp(this.moveData);
    }

    getTransSn(selectedRowData: NcSerialDisposition[]): void  {
        this.moveDataTransSn = selectedRowData ? selectedRowData.map((snElement) => {
            return snElement.ncTransactSn;
        }) : [];
    }

    loadAllocateDeallocateTrace(ncSerialMasterListBasedOnLetterForTrace: NcSerialMaster[]): void  {
        this.traceGridData = [];
        if (ncSerialMasterListBasedOnLetterForTrace) {
            for (var i = 0; i < ncSerialMasterListBasedOnLetterForTrace.length; i++) {
                let element = {
                    "ncsn":         ncSerialMasterListBasedOnLetterForTrace[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterListBasedOnLetterForTrace[i].sn,
                    "lotCode":      ncSerialMasterListBasedOnLetterForTrace[i].lotCode,
                    "dateCode":     ncSerialMasterListBasedOnLetterForTrace[i].dateCode,
                    "heatCode":     ncSerialMasterListBasedOnLetterForTrace[i].heatCode,
                    "businessUnit": ncSerialMasterListBasedOnLetterForTrace[i].businessUnit,
                    "quantity":     ncSerialMasterListBasedOnLetterForTrace[i].quantity,
                    "ncTransactSn": ncSerialMasterListBasedOnLetterForTrace[i].ncTransactSn
                };
                this.traceGridData.push(element);
            }
        }
    }

    loadAllocateDeallocateAssign(ncSerialMasterListBasedOnLetterForAssign: NcSerialMaster[]): void {
        this.assignGridData = [];
        if (ncSerialMasterListBasedOnLetterForAssign) {
            for (var i = 0; i < ncSerialMasterListBasedOnLetterForAssign.length; i++) {
                let element = {
                    "ncsn":         ncSerialMasterListBasedOnLetterForAssign[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterListBasedOnLetterForAssign[i].sn,
                    "lotCode":      ncSerialMasterListBasedOnLetterForAssign[i].lotCode,
                    "dateCode":     ncSerialMasterListBasedOnLetterForAssign[i].dateCode,
                    "heatCode":     ncSerialMasterListBasedOnLetterForAssign[i].heatCode,
                    "businessUnit": ncSerialMasterListBasedOnLetterForAssign[i].businessUnit,
                    "quantity":     ncSerialMasterListBasedOnLetterForAssign[i].quantity,
                    "ncTransactSn": ncSerialMasterListBasedOnLetterForAssign[i].ncTransactSn
                };
                this.assignGridData.push(element);
            }
        }
        this.serialAssignGridData = this.assignGridData;
        this.originalSerialAssignGridData = lodash.cloneDeep(this.serialAssignGridData);
    }

    getAllocatedBasedOnLetter(notUpdateViews: boolean = false): Promise<void> {
        if (this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T') {
            let params: NcSerialCreateDTO = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "ncLetter":     this.ncLineItem.ncLetter,
                "lineNumber":   this.ncLineItem.lineNumber
            };
            return firstValueFrom(this.ncDispositionService.getAllocatedBasedOnLetter(params))
                .then(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        if (data.ncSerialMasterList || data.ncSerialMasterForUnassigned) {
                            this.ncSerialMasterListBasedOnLetterForAssign = data.ncSerialMasterList;
                            this.ncSerialMasterListBasedOnLetterForTrace = data.ncSerialMasterForUnassigned;
                            this.ncSerialClsList = data.ncSerialClsList;
                            this.autoAssignSerial = false;
                            if (notUpdateViews) {
                                this.ncRecord.notUpdateViews = true;    //Prevent auto assign 1 serial to letter if it's deleted previously in current session
                            }
                            if (this.ncSerialMasterListBasedOnLetterForTrace.length == 1 && this.ncSerialMasterListBasedOnLetterForAssign.length == 0 && !this.ncRecord.notUpdateViews) {
                                this.moveData = this.ncSerialMasterListBasedOnLetterForTrace;
                                this.moveData[0].ncLetter = this.ncLineItem.ncLetter;
                                this.autoAssignSerial = true;
                                this.ncRecord.notUpdateViews = false;
                                this.ncLineItem.lineQty = 1;
                                this.insertNcSerialDisp(this.moveData);
                                this.ncSerialMasterListBasedOnLetterForAssign = this.ncSerialMasterListBasedOnLetterForTrace;
                                this.ncSerialMasterListBasedOnLetterForTrace = [];
                            }
                            this.loadAllocateDeallocateAssign(this.ncSerialMasterListBasedOnLetterForAssign);
                            this.loadAllocateDeallocateTrace(this.ncSerialMasterListBasedOnLetterForTrace);
                        }
                    }
                    if (!this.autoAssignSerial && this.finishedLoadingDefDispDesc) {
                        this.updateQuantityBasedOnGrid();
                    }
                    if (!notUpdateViews) {
                        this.updateViews();
                    } 
                });
        } else {
            this.updateViews();
            return Promise.resolve();
        }
    }

    insertNcSerialDisp(moveData: NcSerialDisposition[]): void {
        let ncSerailDispList = [];
        
        if (moveData) {
            for (var i = 0; i < moveData.length; i++) {
                let element: NcSerialDisp = {
                    "ncsn":         moveData[i].ncsn,
                    "ncLetter":     moveData[i].ncLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "ncTransactSn": moveData[i].ncTransactSn,
                    "quantity":     moveData[i].quantity,
                    "lineNumber":   this.ncLineItem.lineNumber
                };
                ncSerailDispList.push(element);
            }
            let params: NcSerialDispListDTO = {
                "ncSerialDispList": ncSerailDispList
            };
            this.ncDispositionService.saveNcSerialDispPerLetterPerTracebility(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.getAllocatedBasedOnLetter();
                        this.moveData = [];
                    }
                });
        }
    }

    deleteNcSerialDisp(moveData: NcSerialDisposition[]): void {
        let ncSerailDispList = [];
        
        if (moveData) {
            for (var i = 0; i < moveData.length; i++) {
                let element: NcSerialDisp = {
                    "ncsn":         moveData[i].ncsn,
                    "ncLetter":     moveData[i].ncLetter,
                    "businessUnit": moveData[i].businessUnit,
                    "ncTransactSn": moveData[i].ncTransactSn,
                    "quantity":     moveData[i].quantity,
                };
                ncSerailDispList.push(element);
            }
            let params: NcSerialDispListDTO = {
                "ncSerialDispList": ncSerailDispList
            };
            this.ncDispositionService.deleteNcSerialDisp(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.getAllocatedBasedOnLetter(true);
                        this.moveData = [];
                    }
                });
        }
    }

    updateQuantityBasedOnGrid (): void {
        if (this.serialAssignGridData) {
            this.dataLoading = true;
            let quantity = 0;
            for (let i = 0; i < this.serialAssignGridData.length; i++) {
                quantity = quantity + this.serialAssignGridData[i].quantity;
            }
            //Sometime lineqty gets changed by the save response of previous request. Hence make another request to save data with new quantity
            if (this.ncLineItem.lineQty != quantity) {
                this.ncLineItem.lineQty = this.roundDecimal(quantity);
                this.saveData(false, false);
            }
            this.updateViews();
            // Using the change detection service for optimized zone handling
            this.cdService.runOutsideAngular(() => {
                const timerId = setTimeout(() => {
                    // Skip processing if component already destroyed
                    if (this.componentDestroyed) return;
                    
                    this.cdService.runInsideAngular(() => {
                        this.dataLoading = false;
                        this.detectChanges(); // Trigger change detection
                    });
                    
                    // Part 1 of dual cleanup: Self-removal from tracking array
                    const index = this.cleanupTimers.indexOf(timerId);
                    if (index !== -1) {
                        this.cleanupTimers.splice(index, 1);
                    }
                }, 250);
                
                // Part 2 of dual cleanup: Add to tracking array for ngOnDestroy cleanup
                this.cleanupTimers.push(timerId);
            });
        }
    }

    showStandardDispo () {
        this.standardDispoGridConfig = this.getStandardDispoGridConfig();
        // this.tipSharedService.angularDataService.getStandardDispData(false,'')
        let useFactory = (this.ncType.useFctryStdDsp && this.ncType.useFctryStdDsp == 'T') ? true : false;
        
        this.ncDispositionService.getStandardDispData(useFactory, useFactory ? this.ncRecord.ncFactoryCode : '')
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                } else {
                    this.standardDispoGridData = data.standardDisp;
                }
            });
        showModal('#standardDispoSelect');
    }

    getStandardDispoGridConfig(): TipGridConfig<StandardDispDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.standardDispoGridContainer);
        gridConfig.columns = this.ncDispositionService.getStandardDispoGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (!listNullOrEmpty(keys)) {
                this.getStandardDispoMemoText(keys[0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = (e) => {
            if (lodash.isObject(e) && lodash.isObject(e.selectedRowsData[0])) {
                this.getStandardDispoMemoText(e.selectedRowsData[0]);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardDispoMemoText(selectedRowData: StandardDispDTO): Promise<void> {
        
        let standardDispoMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standDispMtsn || selectedRowData.standardDispMtsn,
            "businessUnit": selectedRowData.businessUnit
        };

        let memoTextPromise: Promise<void> = Promise.resolve();
        if (standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0) {
            memoTextPromise = firstValueFrom(this.ncDispositionService.getMemoText(standardDispoMemoReqDto))
                .then(data => {
                    this.standardDispoModalValue = data.text;
                    
                    // Refresh editor content if it's initialized
                    if (this.standardDispoComments) {
                        this.richTextEditorService.refreshContent(
                            this.standardDispoComments,
                            data.text || '',
                            { 
                                triggerChange: false,
                                componentDestroyed: this.componentDestroyed 
                            }
                        );
                    }
                });
        } else {
            this.standardDispoModalValue = '';
        }
        this.standardDispoAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardDispoAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
		this.standardDispAttachTemplate = selectedRowData.attachmentGrpTemplate;
        return memoTextPromise;
    }

    appendStandardDispo(): void {
        let currentText = lodash.cloneDeep(this.ncLineItem.dispDescription || "");
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardDispoModalValue) {
            showModal("#appendReplaceModal");
        } else if (!this.standardDispoModalValue) {
            this.actuallyAppendStandardDispo('C');
        } else {
            this.actuallyAppendStandardDispo('R');
        }
    }

    actuallyAppendStandardDispo(appendOrReplace: string): Promise<void> {
        let responsePromise = Promise.resolve();
        if (this.standardDispoAttachSettings.attachmentGrp || this.standardDispAttachTemplate) {
            
            let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardDispoAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardDispoAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardDispoAttachSettings.attachmentGrp;
			copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrpTemplate = this.standardDispAttachTemplate;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.dispositionAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.dispositionAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.dispositionAttachSettings.attachmentGrp;

            responsePromise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO))
                .then(result => {
                    this.ncLineItem.attachmentGrp = this.dispositionAttachSettings.attachmentGrp = result;
                    this.ncLineItem.isAttachmentRevised = 'T';
                });
        }
        switch (appendOrReplace) {
            case "A":
                this.ncLineItem.dispDescription = (this.ncLineItem.dispDescription  || '') + '\n' + (this.standardDispoModalValue || '');
                break;
            case "R":
                this.ncLineItem.dispDescription =  (this.standardDispoModalValue || '');
                break;
            default:
                break;
        }
        this.updateDispositionText();
        return responsePromise;
    }

    getLoginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdContainer);
        gridConfig.columns = this.ncDispositionService.getLoginIdGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.loginIdGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.setData(e.component.getSelectedRowsData()[0]);
            } else {
                this.setData(e.component.getSelectedRowsData()[0]);
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData(e.data);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData(data: GApprGroupsToLoginRel) {
        if (data) {
            this.assignToTemp = data.loginid;
        }
    }

    navBack(): void {
        if (this.fromWOStatus && this.stateName.indexOf('app.nonconformance') == -1) {
            this.tipSharedService.uiRouter.stateService.go('app.shopfloorexecution.sfeorderstatus', {});
        } else {
            this.navigateToPage('nclist');
        }
    }

    contWithoutSave(): void {
        this.continueWithoutSaving = true;
        if (this.goingToStateWithoutSaving) {
            TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                this.domain.isNcUpdating = false;
                this.domain.isNcCreating = false;
                this.domain.isNcCreateInit = false;
                this.ncLineItem = this.ncData.nclinesD[this.currentLetterScope.currentNumber] = lodash.cloneDeep(this.ncLineItemOrig);
                this.ncLineItem.ncDesc = this.getNcDescription(this.ncLineItem.ncLetter);
                this.populateCodes();
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                setTimeout(() => {
                    this.tipSharedService.uiRouter.stateService.go(this.goingToStateWithoutSaving, {});
                }, 100);
            });
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        if (this.ncRecord) {
            switch (eventType) {
                case "stateChange": {
                    if (transitionInfo) {

                        let goingToState = transitionInfo.goingToState;
                        if(!this.checkBeforeGoingToTestInspection(goingToState)) {
                            return false;
                        }
                        
                        //Need to show warning when user wants to navigate to different screen without creating a NC
                        if (!this.isFromNcUIConfig && this.ncRecord && this.ncRecord.ncsn && !this.continueWithoutSaving && this.domain.isNcUpdating && !this.forceNavigate) {
                            this.goingToStateWithoutSaving = transitionInfo.goingToState;
                            this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.contWithoutSave();
                                    } 
                                });
                            return false;
                        }
                    }
                    super.cleanup();
                    if (this.useDispositionManager) {
                        this.saveAndUnlock(false);
                    } else {
                        let isFromSfeIp = this.domain.previousState && this.domain.previousState == "/sfeipinspectresult";
                        if (((!transitionInfo.goingToState.includes("app.nonconformance") && !transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance"))
                                || transitionInfo.goingToState.includes("app.nonconformance.nclist") || transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
                            && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                            super.unlockNc(this.ncRecord.ncsn, true);
                            this.domain.stateToReturn = null;
                            this.domain.previousState = null;
                            this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                        }
                    }
                    //this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    break;
                }
                case "tip:download":
                    if (this.dispositionAttachSettings.viewingDoc || this.standardDispoAttachSettings.viewingDoc) {
                        this.dispositionAttachSettings.viewingDoc = false;
                        this.standardDispoAttachSettings.viewingDoc = false;
                    }
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    super.cleanup();
                    if (this.useDispositionManager) {
                        this.saveAndUnlock(false);
                    } else {
                        if (this.ncRecord && this.ncRecord.ncsn > 0) {
                            this.saveData(true);
                            super.unlockNc(this.ncRecord.ncsn, true);
                            if (this.ncRecord) {
                                this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                            }
                        }
                    }
                    break;
            }
        }
        return true;
    }

    insertPartNumber(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    partNumberFindFormGridClickOK(selectedRow : PartNumberFindFormEvent) {
        this.ncLineItem.dispPn = selectedRow[0].partNumber;
        this.dataModified();
    }

    openZoomMemoFormDisposition: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element)
    }

    displayErrorMessage(message?: string): void {
        this.tipSharedService.messageDialogBoxService.show(message ? message : this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.warningClickOk();
                } 
            });
    }

    // Split Functionality

    resetSplitFlags(): void {
        this.isSplitDisabled = true;
        this.splitQty = null;
    }

    isCurrentRowSerialized(rowData): boolean {
        return !isNullOrEmpty(rowData.serialNumber);
    }

    enableDisableSplitButton(rowData: NcSerialDisposition) {
        this.isSplitDisabled = true;
        if (rowData.quantity > 0 && !this.isCurrentRowSerialized(rowData)) {
            this.isSplitDisabled = false;
        }
    }

    splitClick(): void {
        let seletctedData = this.traceGrid.getGridInstance().getSelectedRowsData();
        if (seletctedData) {
            if (seletctedData.length == 0) {
                //select 1
                let warningMessage = this.vari[0].PLEASE_SELECT_SINGLE_ROW_TO_PERFORM_SPLIT;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (seletctedData.length > 1) {
                // select only one row
                let warningMessage = this.vari[0].PLEASE_SELECT_ONLY_SINGLE_ROW_TO_PERFORM_SPLIT;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (seletctedData.length == 1) {
                if (this.validSplitQty(seletctedData[0])) {
                    this.performSplit(seletctedData[0]);
                }
            }
        } else {
            let warningMessage = this.vari[0].PLEASE_SELECT_SINGLE_ROW_TO_PERFORM_SPLIT;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validSplitQty(seletctedRow: NcSerialDisposition): boolean {
        let isQtyValid = true;
        if (this.splitQty == null || this.splitQty <= 0) {
            let warningMessage = this.vari[0].SPLIT_QTY_CANNOT_BE_LESS_THAN_OR_EQUAL_TO_ZERO;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isQtyValid = false;
        } else if (this.splitQty >= seletctedRow.quantity) {
            let warningMessage = this.vari[0].SPLIT_QTY_MUST_BE_LESS_THAN_THE_QUANTITY_OF_ROW_BEING_SPLIT;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isQtyValid = false;
        }
        return isQtyValid;
    }

    performSplit(seletctedRow: NcSerialDisposition): void {
        let copyOfRow = lodash.cloneDeep(seletctedRow);
        copyOfRow.quantity = this.splitQty;
        copyOfRow.ncTransactSn = 0;
        seletctedRow.quantity = seletctedRow.quantity - this.splitQty;
        this.saveSplitDataToDb(copyOfRow, seletctedRow);
    }

    saveSplitDataToDb(newTraceRow: NcSerialDisposition, existingTraceRow: NcSerialDisposition): void {
        let traceNew: TraceableElementDTO = newTraceRow;
        traceNew.transactSn = newTraceRow.ncTransactSn;
        let traceExisting: TraceableElementDTO = existingTraceRow;
        traceExisting.transactSn = existingTraceRow.ncTransactSn;
        traceExisting.transactSn = existingTraceRow.ncTransactSn;
        let params: UpdateTraceSplitRequestDTO = {
            "businessUnit":     this.ncRecord.businessUnit,
            "newTraceRow":      traceNew,
            "existingTraceRow": traceExisting,
            "ncsn":             this.ncRecord.ncsn,
            "ncLetter":         this.ncLineItem.ncLetter
        };
        this.ncDispositionService.performSplitTraceability(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] || data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.serialMaster && data.serialMaster.length > 0) {
                    this.domain.ncData.serialMaster = data.serialMaster;
                }
                this.getAllocatedBasedOnLetter(true);
                this.moveData = [];
            }
        });
    }

    setEditorConfigForStandardDisp(): void {
        // Configure standard disposition comments as read-only
        if (this.standardDispoComments) {
            this.configureReadOnlyEditor(this.standardDispoComments);
        }
    }

    /**
     * Configures the NC description editor with appropriate settings
     * Uses data-aware initialization to prevent race conditions
     */
    setEditorConfigForNcDesc(): void {
        // Configure NC description comments with standardized editor
        if (this.ncDescriptionComments) {
            this.richTextEditorService.initializeWhenDataReady({
                editor: this.ncDescriptionComments,
                options: {
                usagePattern: EditorUsagePattern.COMMENTS,
                height: 250,
                debounceTime: this.editorDebounceTime,
                readOnly: this.ncDescriptionMemoIsReadOnly,
                skipSanitizationDuringTyping: true, // Skip sanitization while typing for better performance
                onContentReady: () => {
                    // Check if component is still alive before updating UI
                    if (this.componentDestroyed) return;
                    this.cdr.markForCheck();
                },
                onContentChanged: (content) => {
                    // Only update if content is valid and component is still alive
                    if (this.componentDestroyed) return;
                    
                    // Mark NC as updating when content changes
                    this.domain.isNcUpdating = true;
                    
                    if (content !== null && content !== undefined) {
                        // Sanitize HTML content to prevent XSS attacks
                        const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                        if (sanitizedContent) {
                            this.ncDescription = sanitizedContent;
                            this.dataModified();
                        }
                    }
                },
                initialContent: this.ncDescription || ''
            },
            isDataLoaded: this.ncLineItem != null,
            onInitialized: () => {
                if (!this.componentDestroyed) {
                    this.cdr.markForCheck();
                }
            },
            onError: (error) => {
                this.loggingService.error('Error initializing NC description editor', error);
            }
            });
        }
    }

    /**
     * Configures the Action Needed memo editor with standardized configuration
     * Uses data-aware initialization to prevent race conditions
     */
    setEditorConfigForActionNeededMemo(): void {
        // Configure action needed memo with standardized editor
        if (this.actionNeededComments) {
            this.richTextEditorService.initializeWhenDataReady({
                editor: this.actionNeededComments,
                options: {
                    usagePattern: EditorUsagePattern.COMMENTS,
                    height: 250,
                    debounceTime: this.editorDebounceTime,
                    readOnly: this.actionNeededMemoIsReadOnly,
                    skipSanitizationDuringTyping: true, // Skip sanitization while typing for better performance
                    onContentReady: () => {
                        // Check if component is still alive before updating UI
                        if (this.componentDestroyed) return;
                        this.cdr.markForCheck();
                    },
                    onContentChanged: (content) => {
                        // Only update if content is valid and component is still alive
                        if (this.componentDestroyed) return;
                        
                        // Mark NC as updating when content changes
                        this.domain.isNcUpdating = true;
                        
                        if (content !== null && content !== undefined) {
                            // Sanitize HTML content to prevent XSS attacks
                            const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                            if (sanitizedContent) {
                                this.actionNeededMemo = sanitizedContent;
                                this.dataModified();
                            }
                        }
                    },
                    initialContent: this.actionNeededMemo || ''
                },
                isDataLoaded: this.ncLineItem != null,
                onInitialized: () => {
                    if (!this.componentDestroyed) {
                        this.cdr.markForCheck();
                    }
                },
                onError: (error) => {
                    this.loggingService.error('Error initializing Action Needed memo editor', error);
                }
            });
        }
    }

    /**
     * Configures the Action Taken memo editor with standardized configuration
     * Uses data-aware initialization to prevent race conditions
     */
    setEditorConfigForActionTakenMemo(): void {
        // Configure action taken memo with standardized editor
        if (this.actionTakenComments) {
            this.richTextEditorService.initializeWhenDataReady({
                editor: this.actionTakenComments,
                options: {
                    usagePattern: EditorUsagePattern.COMMENTS,
                    height: 250,
                    debounceTime: this.editorDebounceTime,
                    readOnly: this.actionTakenMemoIsReadOnly,
                    skipSanitizationDuringTyping: true, // Skip sanitization while typing for better performance
                    onContentReady: () => {
                        // Check if component is still alive before updating UI
                        if (this.componentDestroyed) return;
                        this.cdr.markForCheck();
                    },
                    onContentChanged: (content) => {
                        // Only update if content is valid and component is still alive
                        if (this.componentDestroyed) return;
                        
                        // Mark NC as updating when content changes
                        this.domain.isNcUpdating = true;
                        
                        if (content !== null && content !== undefined) {
                            // Sanitize HTML content to prevent XSS attacks
                            const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                            if (sanitizedContent) {
                                this.actionTakenMemo = sanitizedContent;
                                this.dataModified();
                            }
                        }
                    },
                    initialContent: this.actionTakenMemo || ''
                },
                isDataLoaded: this.ncLineItem != null,
                onInitialized: () => {
                    if (!this.componentDestroyed) {
                        this.cdr.markForCheck();
                    }
                },
                onError: (error) => {
                    this.loggingService.error('Error initializing Action Taken memo editor', error);
                }
            });
        }
    }

    setEditorConfigForAddLetterNcDescription(): void {
        // Configure add letter NC description with standardized editor
        if (this.addLetterNcDescriptionComments) {
            this.richTextEditorService.initializeWhenDataReady({
                editor: this.addLetterNcDescriptionComments,
                options: {
                    usagePattern: EditorUsagePattern.COMMENTS,
                    height: 250,
                    skipSanitizationDuringTyping: true, // Skip sanitization while typing for better performance
                    onContentReady: () => {
                        // Check if component is still alive before updating UI
                        if (this.componentDestroyed) return;
                        this.cdr.markForCheck();
                    },
                    onContentChanged: (content) => {
                        // Only update if content is valid and component is still alive
                        if (this.componentDestroyed) return;
                        
                        if (content !== null && content !== undefined) {
                            // Sanitize HTML content to prevent XSS attacks
                            const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                            if (sanitizedContent) {
                                this.addLetterNcDescription = sanitizedContent;
                                this.dataModified();
                            }
                        }
                    },
                    initialContent: this.addLetterNcDescription || ''
                },
                isDataLoaded: true, // This form is shown on demand, so data is always ready
                onInitialized: () => {
                    if (!this.componentDestroyed) {
                        this.cdr.markForCheck();
                    }
                },
                onError: (error) => {
                    this.loggingService.error('Error initializing add letter description editor', error);
                }
            });
        }
    }

    setEditorConfigForActionNeededMemoAudit(): void {
        // Configure action needed audit comments with standardized read-only editor
        if (this.actionNeededAuditComments) {
            this.richTextEditorService.initializeWhenDataReady({
                editor: this.actionNeededAuditComments,
                options: {
                    usagePattern: EditorUsagePattern.READ_ONLY,
                    height: 250,
                    onContentReady: () => {
                        if (this.componentDestroyed) return;
                        this.cdr.markForCheck();
                    }
                },
                isDataLoaded: true, // Audit data is loaded as needed
                onInitialized: () => {
                    if (!this.componentDestroyed) {
                        this.cdr.markForCheck();
                    }
                }
            });
        }
    }

    setEditorConfigForActionTakenMemoAudit(): void {
        // Configure action taken audit comments with standardized read-only editor
        if (this.actionTakenAuditComments) {
            this.richTextEditorService.initializeWhenDataReady({
                editor: this.actionTakenAuditComments,
                options: {
                    usagePattern: EditorUsagePattern.READ_ONLY,
                    height: 250,
                    onContentReady: () => {
                        if (this.componentDestroyed) return;
                        this.cdr.markForCheck();
                    }
                },
                isDataLoaded: true, // Audit data is loaded as needed
                onInitialized: () => {
                    if (!this.componentDestroyed) {
                        this.cdr.markForCheck();
                    }
                }
            });
        }
    }

    openClosureComments(): void {
        this.closureCommentsModel = "";
        this.closureAttachmentSettings.attachmentGrp = 0;
        this.prevClsAttachGrp = 0;
        showModal('#closureCommentModel');

        let params: NcClsLetterRequestDTO = {
            "businessUnit": this.ncLineItem.businessUnit,
            "ncsn":         this.ncLineItem.ncsn,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.ncDispositionService.getNcClsLetter(params)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data && data.nclineCls) {
                        this.closureAttachmentSettings.attachmentGrp = data.nclineCls.attachmentGrp;
                        this.prevClsAttachGrp = data.nclineCls.attachmentGrp;
                        this.closureAttachmentSettings.businessUnit = data.nclineCls.businessUnit;
                        let params1: MemoRequestDTO = {
                            "moduleType":   "NC",
                            "rStatus":      "A",
                            "mtsn":         data.nclineCls.closeMtsn,
                            "businessUnit": data.nclineCls.businessUnit
                        };
                        if (params1.mtsn != null && params1.mtsn != 0) {
                            this.createManagedSubscription(
                                this.ncDispositionService.getMemoText(params1),
                                {
                                    next: (data1) => {
                                        // Skip if component is destroyed
                                        if (this.componentDestroyed) return;
                                        
                                        if (data1.message) {
                                            this.tipSharedService.messageDialogBoxService.show(data1.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                        } else {
                                            this.closureCommentsModel = data1.text;
                                            
                                            // Refresh editor content if it's initialized
                                            if (this.closureComments) {
                                                this.richTextEditorService.refreshContent(
                                                    this.closureComments,
                                                    data1.text || '',
                                                    { 
                                                        triggerChange: false,
                                                        componentDestroyed: this.componentDestroyed 
                                                    }
                                                );
                                            }
                                            
                                            this.detectChanges(); // Ensure UI updates
                                        }
                                    },
                                    error: (err) => {
                                        console.error('Error fetching memo text:', err);
                                        this.tipSharedService.messageDialogBoxService.show('Error loading memo text. Please try again.', this.enums.MESSAGE_DIALOG_BOX.OK);
                                    }
                                },
                                'Get closure comments memo'
                            );
                        }
                    }
                }
            });
    }

    saveClosureComments(): void {
        hideModal('#closureCommentModel');
        this.ncLineItem.closureComments = this.closureCommentsModel;
        this.ncLineItem.closureCommentsEdited = true;
        this.ncLineItem.clsAttachmentGrp = this.closureAttachmentSettings.attachmentGrp;
        this.saveData();
    }

    cancelClosureComments(): void {
        this.ncLineItem.closureCommentsEdited = false;
    }

    saveClosureAttachment(attach: number): void {
        this.closureAttachmentSettings.attachmentGrp = attach;
    }

    setEditorConfig(): void {
        // Configure the closure comments editor as an editable editor
        // Uses increased height of 450px for better user experience
        if (this.closureComments) {
            this.configureEditableCommentsEditor(this.closureComments, 'closureCommentsModel', 450);
        }
    }

    cancelDisable(): boolean {
        let isDisable = !this.userData.menuAccessMap || this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V' || this.userData.menuAccessMap.NCtsDisposition349.accessType == 'V';
        return isDisable;
    }

    traceableHistoryClick(): void {
        let params: NcSerialCreateDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "ncLetter":     this.ncLineItem.ncLetter,
            "lineNumber":   this.ncLineItem.lineNumber
        };
        this.ncDispositionService.getAllocatedBasedOnLetter(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.displayErrorMessage(this.warningMessage);
                } else {
                    if (data.ncSerialMasterList) {
                        this.openTraceableHistory(data.ncSerialMasterList);
                    }
                }
            });
    }

    openTraceableHistory(serialList: NcSerialMaster[]) {
        this.ncTraceableHistoryFilterPart = false;
        this.ncTraceableHistoryFilterDisp = false;
        this.ncTraceableHistoryGridConfig = this.getNcTraceableHistoryGridConfigs(this.ncTraceableHistoryGridContainer);
        let sn = [];
        let lotCode = [];
        let dateCode = [];
        let heatCode = [];
        let traceCode = [];
        if (serialList.length == 0) {
            let warningMessage = this.vari[0].NO_NC_TRACEABLE_HISTORY_FOR_ITEM;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        for (var i = 0;i < serialList.length;i++) {
            if (serialList[i].sn != undefined && serialList[i].sn != null && serialList[i].sn != "") {
                sn.push(serialList[i].sn);
            }
            if (serialList[i].lotCode != undefined && serialList[i].lotCode != null && serialList[i].lotCode != "") {
                lotCode.push(serialList[i].lotCode);
            }
            if (serialList[i].dateCode != undefined && serialList[i].dateCode != null && serialList[i].dateCode != "") {
                dateCode.push(serialList[i].dateCode);
            }
            if (serialList[i].heatCode != undefined && serialList[i].heatCode != null && serialList[i].heatCode != "") {
                heatCode.push(serialList[i].heatCode);
            }
            if (serialList[i].traceCode != undefined && serialList[i].traceCode != null && serialList[i].traceCode != "") {
                traceCode.push(serialList[i].traceCode);
            }
        }
        let params: NcTraceableHistoryRequestDTO = {
            "businessUnit": this.ncRecord.businessUnit,
            "partNumber":   this.ncRecord.ncPn,
            "sn":           sn,
            "lotCode":      lotCode,
            "dateCode":     dateCode,
            "heatCode":     heatCode,
            "traceCode":    traceCode
        };
        this.ncDispositionService.getNcTraceableHistory(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ncTraceableHistoryData = data.traceList || [];
                if (!data.traceList || data.traceList.length == 0) {
                    let warningMessage = this.vari[0].NO_NC_TRACEABLE_HISTORY_FOR_ITEM;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    showModal('#NcTraceableHistory');
                }
            }
        });
    }

    getNcTraceableHistoryGridConfigs(containerName: string): TipGridConfig<NcTraceableHistObj> {
        let gridConfig = GridComponent.getGridDefaultConfig(containerName);
        gridConfig.columns = this.getNcTraceableHistoryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        gridConfig.onKeyDown = (e) => {
            switch (e.event.key) {
                case "Escape":
                    e.handled = true;
                    hideModal('#NcTraceableHistory');
                    break;
            }
        };
        gridConfig.stateStoring = this.ncTraceableHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ncTraceableHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getNcTraceableHistoryGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'ncnumber',
                "dataType":     'string',
                "caption":      lang["NC_NUMBER"],
                "cellTemplate": "ncNumberTraceableHistory"
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "dataType":  'string',
                "caption":   lang["STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncWhoResp',
                "dataType":  'string',
                "caption":   lang["ASSIGNED_TO"]
            },
            {
                "alignment": 'center',
                "dataField": 'assignToFullName',
                "dataType":  'string',
                "caption":   lang["ASSIGNED_TO_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": '',
                "dataType":  'string',
                "caption":   lang["ASSIGNEE_DEPARTMENT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "dataType":  'string',
                "caption":   lang["DATE_CREATED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncSummary',
                "dataType":  'string',
                "caption":   lang["SUMMARY"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPn',
                "dataType":  'string',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPartCriticality',
                "dataType":  'string',
                "caption":   lang["PART_CRITICALITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": '',
                "dataType":  'string',
                "caption":   lang["AUTHOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'authorFullName',
                "dataType":  'string',
                "caption":   lang["AUTHOR_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncSupplier',
                "dataType":  'string',
                "caption":   lang["SM_SUPPLIER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "dataType":  'string',
                "caption":   lang["SITE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncBuyer',
                "dataType":  'string',
                "caption":   lang["BUYER"]
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "dataType":  'string',
                "caption":   lang["WORK_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncRecNum',
                "dataType":  'string',
                "caption":   lang["RECEIVER_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPo',
                "dataType":  'string',
                "caption":   lang["PO_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLn',
                "dataType":  'string',
                "caption":   lang["PO_LINE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncCommodity',
                "dataType":  'string',
                "caption":   lang["COMMODITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncFactoryCode',
                "dataType":  'string',
                "caption":   lang["FACTORY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLocation',
                "dataType":  'string',
                "caption":   lang["LOCATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncContract',
                "dataType":  'string',
                "caption":   lang["CONTRACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncProject',
                "dataType":  'string',
                "caption":   lang["PROJECT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncPriority',
                "dataType":  'string',
                "caption":   lang["PRIORITY_RAITING"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncProgramcode',
                "dataType":  'string',
                "caption":   lang["PROGRAM_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncType',
                "dataType":  'string',
                "caption":   lang["NC_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncTypeRev',
                "dataType":  'string',
                "caption":   lang["NC_TYPE_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang["NC_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLotQty',
                "dataType":  'string',
                "caption":   lang["LOT_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncQtyNc',
                "dataType":  'string',
                "caption":   lang["QUANTITY_NC"]
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "dataType":  'string',
                "caption":   lang["PLANNER"]
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "dataType":  'string',
                "caption":   lang["MANUFACTURER"]
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "dataType":  'string',
                "caption":   lang["PROCESS_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang["WORK_CENTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                "dataType":  'string',
                "caption":   lang["DATE_NEXT_ESCALATION_DUE"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastEscLoginid',
                "dataType":  'string',
                "caption":   lang["LAST_ESCALATION_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "dataType":  'string',
                "caption":   lang["NCSN"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang["CUSTOMER"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "dataType":  'string',
                "caption":   lang["CUSTOMER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCca',
                "dataType":  'string',
                "caption":   lang["DATE_CAUSE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDatePre',
                "dataType":  'string',
                "caption":   lang["DATE_PREDISPOSITIONED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateDis',
                "dataType":  'string',
                "caption":   lang["DATE_DISPOSITIONED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateAppr',
                "dataType":  'string',
                "caption":   lang["DATE_APPROVED"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCls',
                "dataType":  'string',
                "caption":   lang["DATE_CLOSED"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'string',
                "caption":   lang["DATE_REVISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'string',
                "caption":   lang["DATE_DUE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDrawNum',
                "dataType":  'string',
                "caption":   lang["DRAWING_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncEndItemSn',
                "dataType":  'string',
                "caption":   lang["END_ITEM_SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "dataType":  'string',
                "caption":   lang["OPERATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'assocReceiverAdded',
                "dataType":  'string',
                "caption":   lang["PRODUCTION_RECEIVING_OR_COMPLAINT"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDocumentPriority',
                "dataType":  'string',
                "caption":   lang["NC_DOCUMENT_PRIORITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerNcnumber',
                "dataType":  'string',
                "caption":   lang["CUSTOMER_NC_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncReferenceDoc',
                "dataType":  'string',
                "caption":   lang["REFERENCE_DOCUMENT"]
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "dataType":  'string',
                "caption":   lang["FRACAS_IDENTIFIER"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang["LOT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "dataType":  'string',
                "caption":   lang["PRODUCT_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "dataType":  'string',
                "caption":   lang["PRODUCT_SUBGROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'newNcLetter',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["NC_LETTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'newLineQty',
                "caption":   lang["NEW"] + " - " + lang["LINE_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectQty',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["DEFECT_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'newCauseCode',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["CAUSE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDisposition',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["DISPOSITION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectCode',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["DEFECT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectDesc',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["DEFECT_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'newProcessCode',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["PROCESS_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'newProcessDesc',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["PROCESS_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDispPn',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["SUBASSY_COMPONENT_PART"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDispPnSn',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["SUBASSY_SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'newChildDocNcsn',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["NC_CHILD_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'newDefectLocation',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["DEFECT_LOCATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'newComplaintCode',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["COMPLAINT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'newCaNumber',
                "dataType":  'string',
                "caption":   lang["NEW"] + " - " + lang["CA_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdNcLetter',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["NC_LETTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdLineNumber',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["LINE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdLineQty',
                "caption":   lang["WD"] + " - " + lang["QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdDisposition',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["DISPOSITION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdDispDesc',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["DISPOSITION_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdCauseCode',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["CAUSE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdCostOfQuality',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["COST_OF_QUALITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdRouteCode',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["ROUTE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdDispPn',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["SUBASSY_COMPONENT_PART"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdDispPnSn',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["SUBASSY_SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'wdReferenceDesignator',
                "dataType":  'string',
                "caption":   lang["WD"] + " - " + lang["REFERENCE_DESIGNATOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'sn',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"]
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'lotCode',
            //     "dataType":  'string',
            //     "caption":   lang["LOT_CODE"]
            // },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang["DATE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang["HEAT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "dataType":  'string',
                "caption":   lang["TRACE_CODE"]
            },
        ];
        return columns;
    }

    toggleFilterPartNum(): void {
        let dataGrid = this.ncTraceableHistoryGrid.getGridInstance();
        if (this.ncTraceableHistoryFilterPart) {
            dataGrid.columnOption("ncPn", {
                "sortOrder": "desc"
            });
        } else {
            dataGrid.columnOption("ncPn", "sortOrder", undefined);
        }
    }

    toggleFilterByDisp(): void {
        let dataGrid = this.ncTraceableHistoryGrid.getGridInstance();
        if (this.ncTraceableHistoryFilterDisp) {
            dataGrid.columnOption("wdDisposition", {
                "sortOrder": "desc"
            });
        } else {
            dataGrid.columnOption("wdDisposition", "sortOrder", undefined);
        }
    }
    openNonconformance(rowIndex: number): void {
        let row = this.getFilteredLinkedDocumentData()[rowIndex];
        let ncsn = getSnFromNumber(row.ncnumber);
        if (ncsn && ncsn != this.ncRecord.ncsn) {
            hideModal('#NcTraceableHistory');
            this.tipSharedService.uiRouter.stateService.go('app.nonconformance.ncidentification', { "ncsn": ncsn, "stateToReturn": this.stateName, "parentncsn": this.ncRecord.ncsn });
        }
    }

    getFilteredLinkedDocumentData(): NcTraceableHistObj[] {
        let dataGrid = this.ncTraceableHistoryGrid.getGridInstance();
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };
            let query = Query(this.ncTraceableHistoryData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    disableTraceHist(): boolean {
        if (!this.ncRecord || (this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F')) {
            return true;
        }

        return false;
    }

    expendOrHideSubAssyPanel(): void {
        if (this.ncLineItem && (this.ncLineItem.referenceDesignator || this.ncLineItem.dispPn || this.ncLineItem.dispPnSn)) {
            ($('#subAssayCollapse') as any).collapse('show');
        } else {
            this.getCollapsiblePanelState('#subAssayCollapse', this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_DISPOSITION_SUBASSY_PANEL);
        }
    }

    isEligibleToInitUpdateConfigFromDisposition(ncType: NcTypeExtDTO, ncLineItem: NcLineItem): boolean {
        let dispCodeList = lodash.get(ncLineItem, 'dispositions', []);
        return this.isEligibleToInitUpdateTC(ncLineItem, dispCodeList) && lodash.get(ncType, 'allowConfigUpdateWd', null) == 'T';
    }

    saveConfigFromNcDisposition() {
        let promise = new Promise<void>(resolve => this.domain.updateConfigFromModalPromise = resolve);
        let ncType = this.ncType;
        let ncLineItem = this.ncLineItem;
        if (this.isEligibleToInitUpdateConfigFromDisposition(ncType, ncLineItem)) {
            let serialList = this.ncSerialMasterListBasedOnLetterForAssign.map(item => item.sn);
            let ncPartNumber = lodash.get(this, 'domain.ncData.ncPn');
            let subAssyPartNum = lodash.get(ncLineItem, 'dispPn');
            let subAssySerialNum = lodash.get(ncLineItem, 'dispPnSn');
            this.initiateUpdateConfiguration(serialList, ncPartNumber, subAssyPartNum, subAssySerialNum);
            return promise;
        } else {
            return Promise.resolve();
        }
    }

    detailTaskPlanReqValue(disposition: string): string {
        return this.ncType.activateDispositionManager == 'T' ? "F" : ((this.ncType.activateTaskPlanningDis === 'T') ? 'T'
            : this.checkDispositionCodeTaskPlanRelExists(disposition, this.ncTypeTaskPlanTemplates));
    }

    allowNavNextLine(): boolean {
        if (!isNullOrEmpty(this.ncData) && !isNullOrEmpty(this.ncData.nclinesD)
        && (this.currentLetterScope.currentNumber != null || this.currentLetterScope.currentNumber != undefined)
        && this.ncData.nclinesD.length - 1 > this.currentLetterScope.currentNumber
        && !this.isFromNcUIConfig) {
            return false;
        }
        return true;
    }

    allowNavPreviousLine(): boolean {
        if (!isNullOrEmpty(this.ncData) && !isNullOrEmpty(this.ncData.nclinesD)
        && (this.currentLetterScope.currentNumber != null || this.currentLetterScope.currentNumber != undefined)
        && this.currentLetterScope.currentNumber > 0
        && !this.isFromNcUIConfig) {
            return false;
        }
        return true;
    }

    handleNcLineItemPartNumberBarcode(): void {
        this.handleBarcode(this.ncLineItem.dispPn,
            value => {
                this.ncLineItem.dispPn = value;
            },
            value => {
                this.ncLineItem.dispPnSn = value;
            });
    }

    handleNcLineItemSerialNumberBarcode(): void {
        this.handleBarcode(this.ncLineItem.dispPnSn,
            value => {
                this.ncLineItem.dispPn = value;
            },
            value => {
                this.ncLineItem.dispPnSn = value;
            });
    }

    showWarningMessageYesNo(): void {
        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYes();
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    this.clickWarningNo();
                }
            });
    }

    showDeleteWarningMessageYesNo(): void {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("NC_LETTER_DELETE_WARN"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.clickWarningYesDelete();
                } 
            });
    }

    showNextSplittedWarningMessage(): void {
        if (this.splittedWarningMsgs?.length) {
            this.warningMessage = this.splittedWarningMsgs[0];
            this.showSplittedWarningYesNo();
        } else {
            this.acceptedWarning = true;
            this.processToNextStatus();
        }
    }

	showSplittedWarningYesNo(): void {
		this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clickSplittedWarningYes();
            }
        });
	}
    
    clickSplittedWarningYes(): void {
        this.splittedWarningMsgs.splice(0, 1);
        this.showNextSplittedWarningMessage();
    }

    clickSplittedWarningNo(): void {
        if (this.warningMessage == "SUBASSY_COMPONENT_PART_NUMBER_WARN") {
            $("#dispPn").trigger("focus");
        }
    }

    openPopup(popupVal: number): void {
        if(this.ncType.typeDisPopup && this.ncType.typePurchPopup && this.ncType.purchPopupScreen !== 'C'){
            let confirmMessage = this.vari[0].SHOW_PURCHASING_POP_UP_INSTEAD_OF_DISPOSITION_POP_UP;
            this.tipSharedService.messageDialogBoxService.show(confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.openPopupView(this.ncType.typePurchPopup);
                }else if(response == this.enums.MESSAGE_DIALOG_BOX.NO){
                    this.openPopupView(popupVal);
                }
            });
        }else{
            if(this.ncType.typeDisPopup){
                this.openPopupView(popupVal);
            }
            else{
                this.openPopupView(this.ncType.typePurchPopup);
            }
        }
    }

    openPopupView(popupVal: number): void{
        if (popupVal === 67) {
            this.openPopup67();
        } else if (popupVal === 84) {
            this.openPopup84(this.isQtyReadOnly, this.ncRecord, (this.ncType.frcCmpltDisPop === 'T') ? true : false, this.ncLineItem.ncLetter);
        } else {
            let lineNumber =  this.getLineIfPopupDisplaysMultiTabs(popupVal) == -1 ? null : this.ncLineItem.lineNumber;
            let additionalParams: PopupAdditionalParamsType = {};
            
            if (popupVal == TIP_POPUP_IDS.NC_CLOSURE_POPUP_4) {
                this.populateDropdownDataForNcClosurePop4(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
                this.populateDropdownDataForNcConclusionPop(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64) {
                additionalParams.modalWidth ="1500px";
            } else if (popupVal == TIP_POPUP_IDS.NC_GENERIC_POPUP_1) {
                additionalParams.modalWidth = "1330px";
                this.populateDropDownDataForNcGenericPopup1(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_PREDISP_POPUP_9) {
                this.populateDropDownDataForNcPredisp9(additionalParams);
            } else if (popupVal == TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP) {
                this.populateDropDownDataForNcCustInterface(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_PREDISP_POPUP_13){
                lineNumber = null;
                this.populateDropDownDataForNcPredisp13(additionalParams);
            } else if(popupVal == TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2){
                this.populateDropdownDataForNcCustInterfacePopup2(additionalParams);
            }  else if(popupVal == TIP_POPUP_IDS.NC_FAILURE_LEVEL_POPUP) {
                let selectedLetterSerialList: string[] = [];
                let selectedLetterDefectCode: GDefectCodesExtended = {};
                if (this.serialAssignGridData?.length > 0) {
                    selectedLetterSerialList.push(this.serialAssignGridData[0].serialNumber);
                }
                this.ncData.ncline.forEach( data => {
                    if ( data.ncLetter == this.ncLineItem.ncLetter ) {
                        selectedLetterDefectCode = this.defectCodes?.find(x => x.defectCode == data.defectCode );
                    }
                })
                this.prepareAdditionalDataForFailureLevel(additionalParams, selectedLetterSerialList, selectedLetterDefectCode);
            } else if (popupVal == TIP_POPUP_IDS.NC_DISP_POPUP_7) {
                additionalParams.recordProperties = new Map<string, any>();
                additionalParams.recordProperties.set("ncPn", this.ncRecord.ncPn);
                additionalParams.showFieldsAboveAuditGrid = true;
                this.populateDropdownDataForNcDisPopup7(additionalParams);
            }
            
            
            this.openNcPopup(popupVal, !this.canEditPopup(), this.ncRecord, (this.ncType.frcCmpltDisPop === 'T') ? true : false, this.ncLineItem.ncLetter, lineNumber, additionalParams);
        }
    }

    populateDropDownDataForNcPredisp13(additionalParams: PopupAdditionalParamsType){
        additionalParams.dropDownData = {
            "escapeTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_ESCP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "departmentResponsibleList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
        };
    }

    canEditPopup(): boolean {
        return !this.isStatusViewOnly
            && (this.canEditPopupInStatus(this.ncRecord.ncStatus) || this.canEditPopupWithoutrevesing(this.ncRecord.ncStatus));
    }

    canEditPopupInStatus(status: string): boolean {
        return status === 'WD';
    }

    canEditPopupWithoutrevesing(status: string): boolean {
        return this.ncType.editPopupWoReverseWd === 'T' 
            && this.doesPwAdminAllowEditWithoutRevese(status);
    }

    popupDataOkclicked(): void {
        if (this.isPopupRequired()) {
            let updatedNcLine = this.ncData.nclinesD.find(
                (ncLine) => (
                    ncLine.ncLetter == this.domain.popupOkClickedData.letter
                    && ncLine.lineNumber == this.ncLineItem.lineNumber
                )
            );
            updatedNcLine.isLetterUpdating = "T";
            updatedNcLine.popupComplete = 'T';
            this.saveData();
        } else if(this.processChildNcPending) {            
            this.forceProcessingPendingChildNc();
        }
    }

    isPopupRequired() {
        return (this.ncType?.frcCmpltDisPop == 'T' && this.ncRecord?.ncStatus == 'WD');
    }

    getAllAttachments() {
        this.dispositionAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
        this.investigationAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrpInvestigation;
        this.ncDescAttachmentSettings.attachmentGrp = this.getNcDescriptionAttachmentGrp(this.ncLineItem.ncLetter);
	}
	
	updateDmWhereUsedListForNcDescAttach(): void {
		this.ncDescriptionAttachment.settings.prevAttachGrp = this.previousNcDescriptionAttachmentGrp;
        this.ncDescriptionAttachment.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.ncData.ncPn, null, "Nonconformance Description", this.ncRecord.ncsn);
        this.addLetterNcDescriptionAttachSettings.prevAttachGrp = 0;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.ncDescriptionAttachment, this.addLetterNcDescriptionAttachment]);
    }
	
	updateDmWhereUsedListForDispositionManager(): void {
		this.actionNeededAttachment.settings.prevAttachGrp = this.previousActionNeededAttachmentGrp;
		this.actionTakenAttachment.settings.prevAttachGrp = this.previousActionTakenAttachmentGrp;
        this.actionNeededAttachment.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.ncData.ncPn, null, "Action Needed", this.ncRecord.ncsn);
		this.actionTakenAttachment.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.ncData.ncPn, null, "Action Taken", this.ncRecord.ncsn);
        TipAttachmentBarComponent.updateDmWhereUsedList([this.actionNeededAttachment, this.actionTakenAttachment]);
    }

    updateDmWhereUsedListForNonDispositionManager(): void {
        let dmAttachmentBarComponents: TipAttachmentBarComponent[] = [];
        if (this.ncLineItem.closureCommentsEdited) {
            dmAttachmentBarComponents = [this.closureAttachment];
            this.closureAttachment.settings.prevAttachGrp = this.prevClsAttachGrp;
            this.closureAttachment.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.ncData.ncPn, null, "Closure Comments", this.ncRecord.ncsn);
        }
        let dispositionAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList, "dispDescription");
        if (dispositionAttachment) {
            dmAttachmentBarComponents.push(dispositionAttachment);
            dispositionAttachment.settings.dmWhereUsedDTOList = [];
            dispositionAttachment.settings.prevAttachGrp = dispositionAttachment.settings.attachmentGrp;
        }
        let investigationAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList, "ncInvestigation");
        if (investigationAttachment) {
            dmAttachmentBarComponents.push(investigationAttachment);
            investigationAttachment.settings.dmWhereUsedDTOList = [];
            investigationAttachment.settings.prevAttachGrp = investigationAttachment.settings.attachmentGrp;
        }
        for (let savedLine of this.ncData.nclinesD) {
            let prevLine = this.ncDataCopy.nclinesD?.find(row => row.nclineDPk == savedLine.nclineDPk);
            if (dispositionAttachment && (!prevLine || savedLine.attachmentGrp != prevLine.attachmentGrp)) {
                let tempObjForDmWhereDTO = {
                    moduleType:     dispositionAttachment.settings.moduleType,
                    businessUnit:   dispositionAttachment.settings.businessUnit,
                    partAssetNum:   this.domain.ncData.ncPn,
                    critTaskSerial: null,
                    seqSuppNum:     this.ncRecord.ncsn.toString(), 
                    attachBarName:  "Instruction",
                };
                dispositionAttachment.settings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachmentGrp : 0,
                    attachmentGrp: savedLine.attachmentGrp ?? 0,
                    ...tempObjForDmWhereDTO
                });
            }
            if (investigationAttachment && (!prevLine || savedLine.attachmentGrpInvestigation != prevLine.attachmentGrpInvestigation)) {
                let tempObjForDmWhereDTO = {
                    moduleType:     investigationAttachment.settings.moduleType,
                    businessUnit:   investigationAttachment.settings.businessUnit,
                    partAssetNum:   this.domain.ncData.ncPn,
                    critTaskSerial: null,
                    seqSuppNum:     this.ncRecord.ncsn.toString(), 
                    attachBarName:  "Disposition Investigation",
                };
                investigationAttachment.settings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachmentGrpInvestigation : 0,
                    attachmentGrp: savedLine.attachmentGrpInvestigation ?? 0,
                    ...tempObjForDmWhereDTO
                });
            }
        };
        TipAttachmentBarComponent.updateDmWhereUsedList(dmAttachmentBarComponents);
    }

    updateDmWhereUsedListForTaskPlans(ncTaskPlanGridData: NcTaskPlanDTO[]): void {
        this.ncTaskPlanTemplateAttachment.settings.dmWhereUsedDTOList = [];
        for (let savedRow of ncTaskPlanGridData) {
            this.ncTaskPlanTemplateAttachment.settings.dmWhereUsedDTOList.push({
                prevAttachGrp: 0,
                attachmentGrp: savedRow.attachGrpTaskPlan,
                moduleType:    this.ncTaskPlanTemplateAttachment.settings.moduleType,
                businessUnit:  this.ncTaskPlanTemplateAttachment.settings.businessUnit,
            });
        }
        TipAttachmentBarComponent.updateDmWhereUsedList([this.ncTaskPlanTemplateAttachment]);
    }

    getNcDescText() {
        let desc = '';

        if (this.ncLineItem.dispDescription && this.ncLineItem.dispDescription.includes(this.vari[0].NC_DESCRIPTION_TASK_PLAN)) {
            return this.ncLineItem.dispDescription;
        }
        desc = this.vari[0].NC_DESCRIPTION_TASK_PLAN;
        desc += (this.ncLineItem.dispDescription) ? ('<br><br>' + this.ncLineItem.dispDescription) : '';
        

        return desc;
    }

    isPopupDetailsDisabled(): boolean {
        return !(this.ncType?.typeDisPopup ||
            (!this.ncType?.typeDisPopup && this.ncType?.typePurchPopup && this.ncType?.purchPopupScreen !== 'C'))
            || this.isFromNcUIConfig
            || !this.domain.relatedNcTypeAllowsEdit
            || !this.ncLineItem
            || !this.ncLineItem?.ncLetter;
    }

    cancelCreatingChildNc(): void {
        this.updateDataAfterSaving();
    }

    updateDataAfterSaving(): void {
        this.checkModifyNclineD();
        this.updateViews();
        setTimeout(() => {
            this.dataLoading = false;
        }, 250);
    }

    popupDataCancelclicked(): void {
        this.forceProcessingPendingChildNc();
    }

    forceProcessingPendingChildNc(): void {
        if(this.processChildNcPending) {
            this.processChildNcPending = false;
            this.processChildNc();
        }
    }
}
