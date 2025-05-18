import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, ChangeDetectorRef, SecurityContext } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { StateParams } from "@uirouter/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { ExtendedNonconformanceDTO, NcTaskPlanExtended, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import NonconformanceService from "../nonconformance.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import NonconformanceDomain from "../nonconformance.domain";
import { NcTaskPlanService } from "./ncTaskPlan.service";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DxHtmlEditorComponent } from "devextreme-angular/ui/html-editor";
import { TipQaUiElement, TipQaUiEvent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { NonconformanceTaskLoadRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceTaskLoadRequestDTO.model";
import $log from 'hlog';
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import lodash from 'lodash';
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import config from "devextreme/core/config";
import { ColumnEditCellTemplateData } from "devextreme/ui/data_grid";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, isNullOrUndefinedOrOnlySpaces } from "src/sm_client/app/utils/objectUtils";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { dateToFrmtDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { NcTaskPlanUpdateDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanUpdateDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { NcTaskPlanTemplateResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateResponseDTO.model";
import { NcTaskPlanTemplateLower } from "src/sm_client/app/common/dataservice/domain/ncTaskPlanTemplateLower.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { NcTaskCode } from "src/sm_client/app/common/dataservice/domain/ncTaskCode.model";
import { ReassigneeFindFormComponent } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { AssigneeRecordDataDTO } from "src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model";
import { ValueChangedEvent } from "devextreme/ui/number_box";
import TaskPlanUtil from "src/sm_client/app/utils/taskPlan.util";
import { TaskPlanUtilParamsType } from "src/sm_client/app/utils/utilTypes";
import { ReasonDateExtendedModalClosedEvent, TipTaskPlanCommonComponent } from "../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import DataSource from "devextreme/data/data_source";
import { NcTaskPlan } from "src/sm_client/app/common/dataservice/domain/ncTaskPlan.model";
import { RichTextEditorService } from "src/sm_client/app/utils/editor/rich-text-editor.service";
import { EditorUsagePattern } from "src/sm_client/app/utils/editor/rich-text-editor.types";
import { ChangeDetectionService } from "src/sm_client/app/utils/performance/change-detection.service";
import { LoggingService } from "src/sm_client/app/utils/performance/logging.service";
import { TaskPlanEmailRequestDTO } from "src/sm_client/app/common/dataservice/dto/TaskPlanEmailRequestDTO.model";

@Component({
    selector: 'nc-task-plan',
    templateUrl: './ncTaskPlan.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NcTaskPlanComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {

	@ViewChild('ncTaskPlanGrid') ncTaskPlanGrid: GridComponent;
	@ViewChild('ncTaskCodesGrid') ncTaskCodesGrid: GridComponent;
	@ViewChild('taskPlanTemplateUpperGrid') taskPlanTemplateUpperGrid: GridComponent;
	@ViewChild('taskPlanTemplateLowerGrid') taskPlanTemplateLowerGrid: GridComponent;
	ncTaskPlanGridHelper: GridHelper;

    @ViewChild("taskInsAttachment") taskInsAttachment: TipAttachmentBarComponent;
    @ViewChild("resultsAttachment") resultsAttachment: TipAttachmentBarComponent;
    @ViewChild("ncTaskPlanCode") ncTaskPlanCode: TipAttachmentBarComponent;
    @ViewChild("ncTaskTemplateCodeAttachment") ncTaskTemplateCodeAttachment: TipAttachmentBarComponent;
	dispoTaskInsAttachSettings: TipAttachmentSettings;
	resultsAttachSettings: TipAttachmentSettings;
	ncTaskPlanCodeAttachSettings: TipAttachmentSettings;
	ncTaskTemplateCodeAttachSettings: TipAttachmentSettings;

    @ViewChild("taskPlanComments") taskPlanComments: DxHtmlEditorComponent;
    @ViewChild("ncTaskCodeComments") ncTaskCodeComments: DxHtmlEditorComponent;
    @ViewChild("resultsComments") resultsComments: DxHtmlEditorComponent;
    @ViewChild("ncTaskTemplateComments") ncTaskTemplateComments: DxHtmlEditorComponent;

    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    rowData: NcTaskPlanExtended;

    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }

    taskPlanCommonComponent = new LazyLoadedChildHelper<TipTaskPlanCommonComponent>();
    @ViewChild(TipTaskPlanCommonComponent) set taskPlanCommonComponentInit(element: TipTaskPlanCommonComponent) {
        this.taskPlanCommonComponent.componentSetter(element);
    }

	fromState: string;
	ncTaskPlanGridContainer: string = 'ncTaskPlanGridContainer';
	ncTaskPlanGridGenericName: string = 'nctaskplan';
	ncTaskCodesGridContainer: string = 'ncTaskCodesGridContainer';
	taskPlanTemplateUpperGridContainer: string = 'taskPlanTemplateUpperGridContainer';
	taskPlanTemplateLowerGridContainer: string = 'taskPlanTemplateLowerGridContainer';
	canCompleteReopen: boolean = true;
	ncDomainData: ExtendedNonconformanceDTO;
	stateParams: StateParams;
	recordIsViewOnly: boolean;
	gridCanEdit: boolean;
	isRowUpdated: boolean = false;
	currentRowIsReadOnly: boolean = false;
	selectTask: boolean = false;
	addDeleteDisable: boolean = false;
    saveCancelDisable: boolean = false;
	reSeqDisable: boolean = false;
	instructionReadOnly: boolean = true;
	resultReadOnly: boolean = true;
	performActionBasedOnSetup: boolean = false;
	currentLetter: string;
	lineNumber: number;
	currentNumber: number;
	currentDisp: string;
	oldRow: NcTaskPlanExtended = null;
	taskPlanAttachmentBarComponents: TipAttachmentBarComponent[] = [];
	taskElement: TipQaUiElement;
	resultElement: TipQaUiElement;
	letterList: {letter: string}[];
	ncTaskPlanGridData: NcTaskPlanExtended[];
    currentGridResults: NcTaskPlanExtended[];
    firstLoad: boolean;
	ncTaskPlanGridConfig: TipGridConfig<NcTaskPlanExtended>;
    skillLevels: string[];
    skipDateActionDueValidation: boolean;
    selectedRowIndex: number;
    validFail: boolean;
    validationMessage: string;
    taskPlanMtsnInProgress: number;
    taskPlanText: string;
    resultMtsnInProgress: number;
    resultsText: string;
    ncTaskCodeText: string;
    ncTaskTemplateText: string;
    
    /**
     * Configurable debounce time for editors in milliseconds
     * Used to improve performance by reducing the frequency of updates
     */
    private readonly editorDebounceTime = 300;
    canAddResultsComments: boolean;
    taskPlanTemplates: NcTaskPlanTemplateResponseDTO[];
    taskPlanTemplateLower: NcTaskPlanTemplateLower[];
    taskPlanTemplateUpperGridConfig: TipGridConfig<NcTaskPlanTemplateResponseDTO>;
    taskPlanTemplateLowerGridConfig: TipGridConfig<NcTaskPlanTemplateLower>;
    ncTaskTemplateCodeText: string;
    zoomElement: TipQaUiElement;
    ncTaskCodesGridData: NcTaskCode[];
    ncTaskCodesGridConfig: TipGridConfig<NcTaskCode>;
    gridKey: NcTaskPlanExtended;
    thisContext: any;
    taskPlanTextChanged: boolean = false;
    resultTextChanged: boolean = false;
    taskPlanGridDataCopy: NcTaskPlanExtended[];
    dateExtendedRecordIndex: number;
    hideLoadPanel: boolean;
    cleanUp: boolean;
    isSaveButtonClicked: boolean;
    mapSource: DataSource;
    assignToChangedTaskPlanList: TaskPlanEmailRequestDTO = {ncTaskPlans: []};
    ncTaskPlanListBeforeSendingEmail: NcTaskPlanExtended[] = [];

	constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService,
		public notificationService: NotificationService,
		public nonconformanceService: NonconformanceService,
		private ncTaskPlanService: NcTaskPlanService,
		private cdr: ChangeDetectorRef,
		private cdService: ChangeDetectionService,
		private loggingService: LoggingService,
		private richTextEditorService: RichTextEditorService,
		private sanitizer: DomSanitizer) {
		super('ncTaskPlan', domain, tipSharedService, notificationService, nonconformanceService);

            this.thisContext = this;
	}

	ngOnInit(): void {
		super.onInit();
		this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        this.ncDomainData = this.domain.getNcData();
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
		this.stateParams = this.tipSharedService.uiRouter.globals.params;
		this.recordIsViewOnly = this.stateParams.recordIsViewOnly != null ? this.stateParams.recordIsViewOnly : true;//fromState Params
        if (this.recordIsViewOnly == false && (this.ncDomainData.ncRecord.ncStatus == 'CLS' ||  this.ncDomainData.ncRecord.ncStatus == 'VD' || this.ncDomainData.ncRecord.ncStatus == 'WA')) { // Badri sent email to fix in NC and CA on WA status
            this.recordIsViewOnly = true;
        }
        this.gridCanEdit = !this.recordIsViewOnly;
        this.currentLetter = this.stateParams.currentLetter;
        this.lineNumber = this.stateParams.lineNumber;
        this.currentNumber = this.stateParams.currentNumber;
        this.currentDisp = this.stateParams.currentDisp;
        this.taskElement = {
            "id":            "taTask",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "taskPlanText",
            "ngChangeEvent": this.updateTaskPlanText.bind(this)
        };

        this.resultElement = {
            "id":            "taResult",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "resultsText",
            "ngChangeEvent": this.updateResultText.bind(this)
        };

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.cancelAndNavBack();
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly();
        });
        config({
			forceIsoDateParsing: false,
		})
        
        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.cancelAndNavBack();
        });
	}

	ngOnDestroy(): void {
		super.onDestroy();
        config({
			forceIsoDateParsing: true,
		})
	}
    
    /**
     * Helper method to safely trigger change detection
     * @returns true if change detection was triggered, false if component was destroyed
     */
    private detectChanges(): boolean {
        return this.cdService.detectChanges(
            this.cdr, 
            this.componentDestroyed, 
            'NcTaskPlan'
        );
    }
    
    /**
     * Configures an editable HTML editor with optimized performance and consistent handling
     * @param editorComponent The HTML editor component to configure
     * @param propertyName The property to update with editor content
     * @param updateMethod Optional callback method to invoke when content changes
     * @param height Optional height for the editor (default: 250px)
     */
    /**
     * Configures an editable HTML editor with optimized performance and consistent handling
     * Uses the standardized RichTextEditorService for editor management
     * 
     * @param editorComponent The HTML editor component to configure
     * @param propertyName The property to update with editor content
     * @param updateMethod Optional callback method to invoke when content changes
     * @param height Optional height for the editor (default: 250px)
     */
    private configureEditableEditor(
        editorComponent: DxHtmlEditorComponent, 
        propertyName: string,
        updateMethod?: () => void,
        height: number = 250
    ): void {
        if (!editorComponent) {
            this.loggingService.warn(`Editor component for ${propertyName} is not available`);
            return;
        }
        
        this.richTextEditorService.configureEditor(editorComponent, {
            usagePattern: EditorUsagePattern.COMMENTS,
            height: height,
            debounceTime: this.editorDebounceTime,
            onContentReady: () => {
                // Get editor instance for additional configuration
                try {
                    // Check if component is still alive before any operations
                    if (this.componentDestroyed) return;
                    
                    const quillInstance = editorComponent.instance.getQuillInstance();
                    if (quillInstance) {
                        // Apply font handling to maintain style consistency
                        removeFontOnPasteFromHtml(quillInstance);
                    }
                    
                    // Mark for change detection only when content is ready
                    this.cdr.markForCheck();
                } catch (err) {
                    this.loggingService.warn('Error accessing Quill instance:', err);
                }
            },
            onContentChanged: (content) => {
                // Only update if content is valid and component is still alive
                if (this.componentDestroyed) return;
                
                if (content !== null && content !== undefined) {
                    // Sanitize HTML content to prevent XSS attacks
                    const sanitizedContent = this.sanitizer.sanitize(SecurityContext.HTML, content);
                    
                    // Update the component property if it exists
                    if (propertyName in this) {
                        this[propertyName] = sanitizedContent;
                        
                        // Call the provided update method if specified
                        if (updateMethod && !this.componentDestroyed) {
                            updateMethod.call(this);
                        }
                    } else {
                        this.loggingService.warn(`Property ${propertyName} does not exist on component`);
                    }
                }
            }
        });
    }

	ngAfterViewInit(): void {
		this.ncTaskPlanGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ncTaskCodesGridContainer, this.ncTaskPlanGridGenericName, this.ncTaskPlanGrid.getGridInstance());

		if (this.vari) {
            this.activate();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.activate();
            });
        }
        this.setEditorConfigForTaskPlan();
        this.setEditorConfigForResultText();
        this.setEditorConfigForTaskCodeSelect();
        this.setEditorConfigForTemplateSelect();
	}

    activate(): void {
        super.activate();
        this.ncDomainData = this.domain.getNcData();
        this.ncPwAdmin = this.ncDomainData.ncPwadminObject;
        this.ncType = this.ncDomainData.ncTypeObject;
        this.ncRecord = this.ncDomainData.ncRecord;
		if(this.ncRecord.ncStatus == 'WCL'){
            this.ncPwAdmin.allowTaskPlanSequence = "F";
            this.ncPwAdmin.allowEditDescTaskPlan = "F";
            this.ncPwAdmin.allowEditDispTaskInstructions = "F";
            this.ncPwAdmin.allowEditDescTaskPlanTemp = "F";
        }
		if (!this.gridCanEdit || ['WCA', 'WCL', 'CLS'].includes(this.ncRecord.ncStatus) || this.ncPwAdmin.allowTaskPlanSequence == "F") {
            this.addDeleteDisable = true;
            if(this.ncRecord.ncStatus != 'WCL' || !this.gridCanEdit) {
                this.saveCancelDisable = true;
            }
        }
        if (this.ncPwAdmin.allowTaskPlanSequence == "F" || this.recordIsViewOnly) {
            this.reSeqDisable = true;
        }
        this.letterList = [];
        for (var i = 0; i < this.ncDomainData.nclines.length; i++) {
            this.letterList.push({
                "letter": this.ncDomainData.nclines[i].ncLetter
            });
        }
        this.ncTaskPlanGridConfig = this.getTaskPlanGridConfig();
        this.initAttachmentBars();
        this.loadTaskPlanGrid(true);
        this.applyEditCapabilities();
        if (this.ncRecord && this.ncRecord.ncsn > 0) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.ncRecord.ncsn).then(data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
						this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.isLocked && this.domain.lockedByOther) {
                        if (data.lockedBy != this.userData.loginId) {
							this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                       this.manageSubscription("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                    }
                }
            });
        }
        this.refreshMapsource();
        this.firstLoad = true;
    }


    clickOnTaskPlanOrResultText() {
        if (this.isRowUpdated) {
            this.saveButtonClick();
        }
    }

    initAttachmentBars(): void {
        this.dispoTaskInsAttachSettings = {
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
        this.resultsAttachSettings = {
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
        this.ncTaskPlanCodeAttachSettings = {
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
        this.setupAttachBars(this.dispoTaskInsAttachSettings);
        this.setupAttachBars(this.resultsAttachSettings);
        this.setupAttachBars(this.ncTaskPlanCodeAttachSettings);
        this.setupAttachBars(this.ncTaskTemplateCodeAttachSettings);
        this.taskPlanAttachmentBarComponents = [ this.taskInsAttachment, this.resultsAttachment ];
    }

    getTaskPlanGridConfig(): TipGridConfig<NcTaskPlanExtended> {
        const params: TaskPlanUtilParamsType<NcTaskPlanComponent> = {
			parentComponent: this,
			module: "NC",
			container: this.ncTaskPlanGridContainer,
			gridCanEdit: this.gridCanEdit,
			columns: this.ncTaskPlanService.getTaskPlanGridColumns(this.vari[0], this.ncPwAdmin,
                this.userData.loginId, this.ncRecord),
			taskPlanGridDataName: "ncTaskPlanGridData",
			taskPlanGridName: "ncTaskPlanGrid",
			gridHelper: this.ncTaskPlanGridHelper,
		}
		//Load default config for Task Plan Grid Component
		let gridConfig = TaskPlanUtil.getTaskPlanGridConfig<NcTaskPlanComponent, NcTaskPlanExtended>(params);
        gridConfig.rowDragging.allowReordering = this.gridCanEdit && this.ncRecord.ncStatus !== 'WCL';

        gridConfig.onCellClick = (clickedCell) =>{
            if (clickedCell.columnIndex != 0) { //Exclude multi select checkbox
                clickedCell.component.selectRows(clickedCell.key, false);
                this.selectTask = true;
                this.rowData = clickedCell.key;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
				this.rowData = e.data;
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns,  (index, col) => {
                if (this.ncType.consolidateTaskPlan == 'T') {
                    if (col.dataField === 'ncLetter') {
                        col.lookup = {
                            "dataSource":  (options) => {
                                var dataSourceConfiguration = {
                                    "store": this.letterList
                                };
                                return dataSourceConfiguration;
                            },
                            "valueExpr":   'letter',
                            "displayExpr": 'letter'
                        };
                    }
                }
            });
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 || (keys.length == 1 && keys[0] == 0)) {
                e.component.selectRowsByIndexes([0]);
                this.rowData = e.component.getSelectedRowsData()[0];
            } else {
                let row: NcTaskPlanExtended = this.ncTaskPlanGridData.find(x => x.tpsn == keys[0].tpsn);
                if (!lodash.isEqual(row, keys[0]) || this.taskPlanTextChanged || this.resultTextChanged) {
                    e.component.selectRows([row], false);
                    this.taskPlanTextChanged = false;
                    this.resultTextChanged = false;
                }
            }

            let dataGrid = this.ncTaskPlanGrid.getGridInstance();
			if (dataGrid) {
				let filter = dataGrid.getCombinedFilter();
				let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
				this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
				this.currentGridResults = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];


                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            this.currentGridResults = items;
							let currentRowIndex = -1;
							if (this.rowData) {
								currentRowIndex = this.currentGridResults.findIndex(taskPlan => taskPlan.ncTaskPlanPk == this.rowData.ncTaskPlanPk);
							}
							this.selectedRowIndex = currentRowIndex == -1 ? 0 : currentRowIndex;
                            if (!this.firstLoad) {
								this.rowData = lodash.cloneDeep(this.currentGridResults[this.selectedRowIndex]);
                                dataGrid.selectRows([this.rowData], false);
								this.updateViews();
                            } else {
                                this.firstLoad = false;
                            }
                        });
                }
			}
        };
        gridConfig.onSelectionChanged = (e) => {

            let promise: Promise<void>;

            if(e.selectedRowsData.length > 0) {
                this.selectTask = true;
                this.gridKey = e.selectedRowsData[0];
            }

            if (e.currentDeselectedRowKeys[0] && (!this.oldRow || e.selectedRowsData[0].tpsn !== this.oldRow.tpsn)) {
                let currentDeselectedRowIndex = e.component.getRowIndexByKey( e.currentDeselectedRowKeys[0] );
                if (currentDeselectedRowIndex != -1) {
                    let deselectedRow = this.ncTaskPlanGridData[currentDeselectedRowIndex];
                    this.oldRow = deselectedRow;
                    if (deselectedRow.isResultTextRevised == "T" || deselectedRow.isTaskPlanTextRevised == "T" || this.isRowUpdated) {
                        promise = this.saveTaskPlans(true);
                    }
                }
            }
            if(!promise) {
                promise = Promise.resolve();
            }

            promise.then(() => {
                this.oldRow = null;
                setTimeout(() => {
                    this.updateViews();
                    let clickedRow = e.selectedRowsData[0];
                    let hasSkillz = clickedRow && !clickedRow.skillLevel;
                    if (clickedRow && clickedRow.skillLevel) {
                        if (this.skillLevels.indexOf(clickedRow.skillLevel) >= 0) {
                            hasSkillz = true;
                        }
                    }
                    if (hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '2') {
                    } else if ((!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '1' && this.ncRecord.ncStatus == 'WCL') || (!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '0')) {
                        if (this.selectTask && clickedRow && clickedRow.skillLevel) { //mob 4/5/16 # 32249: Only show the message on row select in the grid and not during initial page load (constructor).
                            this.warningMessage = `This ${clickedRow.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }

                    if(clickedRow) {
                        this.setTaskInspectionCompleteViewOnlyValue(clickedRow);
                    }

                    this.instructionReadOnly = this.disableTextArea(true);
                    this.resultReadOnly = this.disableTextArea(false);
                }, 0);
            });
        };
        gridConfig.onRowRemoved = (e) => {
            this.ncTaskPlanGrid.getGridInstance().saveEditData();
            this.saveTaskPlans(true);
        };
        gridConfig.onRowUpdated = (e) =>{
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow' && e.row) {
                if (e.row.data && e.row.data.isEditable == false) {
                    e.editorOptions.readOnly = true;
                }
                e.editorOptions.onValueChanged = (args: any) => {
                    if(!isNullOrUndefined(e.dataField)) {
                        /* This (e.row.data[e.dataField] = args.value) line and e.setValue both lines are necessary:
                            1. This line ensures the value is assigned to the column correctly.
                            2. e.setValue value is assigned to the column and triggers setCellValue in the service class.
                            e.setValue sometimes fails to assign the value correctly, causing issues.
                            This hotfix is applied to all task plan components.
                            After R&D, ensure the proper solution is applied to all task plan components.*/
                        e.row.data[e.dataField] = args.value;
                        this.isRowUpdated = true;
                        e.row.data.isDateExtendedUpdated = e.dataField === "dateExtended" ? true : e.row.data.isDateExtendedUpdated;
                        e.setValue(args.value);
                    }
                };
            }
            e.editorOptions.onFocusIn = () => {
                if (e.editorName === 'dxTextBox' && this.isRowUpdated) {
                    this.saveButtonClick();
                }
            };
        };

        gridConfig.onEditingStart = (e) =>{
            let editAccess = true;
            let clickedRow = e.data;
            let hasSkillz = clickedRow && !clickedRow.skillLevel;
            this.rowData = e.key;
            this.setTaskInspectionCompleteViewOnlyValue(e.data);

            if (clickedRow && clickedRow.skillLevel) {
                if (this.skillLevels.indexOf(clickedRow.skillLevel) >= 0) {
                    hasSkillz = true;
                }
            }
            if (this.ncPwAdmin.allowTaskPlanWoSkill == '2') {
            } else if ((!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '1' && this.ncRecord.ncStatus == 'WCL') || (!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '0')) {
                editAccess = false;
            }

            let isEditable = true;
            if (e.data.isEditable == false) {
                isEditable = false;
            }
            if((this.gridKey?.tpsn != clickedRow?.tpsn) && (this.taskPlanTextChanged || this.resultTextChanged || this.isRowUpdated)) {
                e.cancel = true;
            } else if(!isEditable || !editAccess) {
                e.cancel = true;
            } else {
                if (this.checkNcInWaitingStatus(this.ncRecord.ncStatus) && !this.recordIsViewOnly && isEditable) {
                    if (e.column.dataField === 'inspectComplete' && e.data.inspectCompleteIsEditable) {
                        e.cancel = this.checkInspectionCompleteViewOnly(e.data);
                    } else if (e.column.dataField === 'taskComplete' && e.data.taskCompleteIsEditable) {
                        e.cancel = this.checkTaskCompleteViewOnly(e.data);
                    } else if (e.column.dataField === 'ncLetter') {
                        e.cancel = (this.ncType.consolidateTaskPlan != 'T');
                    } else if ((this.ncRecord.ncStatus != 'WCL' || (this.ncPwAdmin.allowEditDescTaskPlanTemp == 'T'))) {
                        e.cancel = false;
                    }

                    if(e.component.getSelectedRowsData() && e.component.getSelectedRowsData().length > 0
                        && this.isTaskInspectionComplete(e.component.getSelectedRowsData()[0])) {
                        if(!(e.column.dataField === 'inspectComplete' || e.column.dataField === 'taskComplete')) {
                            e.cancel = true;
                        }
                    }
                }
            }
        };
        gridConfig.onCellPrepared = (e) =>{
            if (e.rowType == "data") {
                if (e.column.dataField === 'inspectComplete') {
                    if (e.data.taskPlanType.toLowerCase() == "i" || e.data.taskPlanType.toLowerCase() == "b") {
                        if (e.data.inspectCompleteIsEditable) {
                            e.cellElement.classList.add('ge-blue-background');
                        }
                    } else {
                        e.cellElement.innerHTML = '';
                    }
                } else if (e.column.dataField === 'taskComplete') {
                    if (e.data.taskPlanType.toLowerCase() == "t" || e.data.taskPlanType.toLowerCase() == "b") {
                        if (e.data.taskCompleteIsEditable) {
                            e.cellElement.classList.add('ge-blue-background');
                        }
                    } else {
                        e.cellElement.innerHTML = '';
                    }
                } else if (e.column.dataField === 'ncLetter') {
                    e.cellElement.classList.add('tip-blue-background');
                }
            }
        };
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType != 'data') {
                return;
            }
        };

        gridConfig.onFocusedCellChanged = (e) => {
            if ( this.isRowUpdated && (e.column.dataField === 'assignTo' && !(e.row.data.taskComplete === 'T' && this.ncType.reqAssignBeforeComplete != "N")
                || e.column.dataField === 'taskSequence')) {
                 this.saveButtonClick();
            }
         };

        gridConfig.onKeyDown = (e) => {
            if (this.isRowUpdated && (e.event.key == 'Enter' || e.event.key == 'Tab')) {
                e.handled = true;
                this.saveButtonClick();
            }
        };

        return gridConfig;
    }

    loadTaskPlanGrid(isSortGridData: boolean = false): void {
        let ncLettersList: string[];
        let lineNumbers: number[];
        if (this.ncType.consolidateTaskPlan == 'T') {
            ncLettersList = null;
            lineNumbers = null;
        } else if (this.ncType.applyTaskPlanToEntireNc == 'T') {
            if (this.ncRecord.ncStatus == 'NEW' || this.ncRecord.ncStatus == 'WPD' || this.ncRecord.ncStatus == 'SPR' || (this.ncType.activateDis == 'F' && (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS'))) {
                ncLettersList = [ this.currentLetter, this.ncDomainData.nclines[0].ncLetter ],
                lineNumbers = [ this.lineNumber, 1 ];
            } else if (this.ncRecord.ncStatus == 'WD' || (this.ncType.activateDis == 'T' && (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS'))) {
                ncLettersList = [ this.currentLetter, this.ncDomainData.nclinesD[0].ncLetter ];
                lineNumbers = [ this.lineNumber, this.ncDomainData.nclinesD[0].lineNumber ];
            }
        } else {
            ncLettersList = [this.currentLetter];
            lineNumbers =  [this.lineNumber];
        }
        let params: NonconformanceTaskLoadRequestDTO = {
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit,
            "loginId":            this.userData.loginId,
            "ncsn":               this.ncRecord.ncsn,
            "lineNumber":         lineNumbers,
            "fromSQM":            "SQM",
            "ncLetterList":       ncLettersList //Don't send anything if tasks are consolidated into one letter
        };
        this.ncTaskPlanService.ncTaskPlanGridData(params).subscribe(result => {
            let message = result.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let dataList: NcTaskPlanExtended[] = []
                for (let i = 0; i < result.taskPlanData.length; i++) {
                    let taskPlan: NcTaskPlanExtended =  result.taskPlanData[i];
                    taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType);
                    taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType);
                    dataList.push(taskPlan)
                }
                // convert to Boolean from String
                this.ncTaskPlanGridData = this.decideRowEditOrNot(dataList, isSortGridData);
                this.ncTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.ncTaskPlanGridData);
                this.skillLevels = result.skillLevels;
                this.resetRevisionFlag();
                this.taskPlanGridDataCopy = lodash.cloneDeep(this.ncTaskPlanGridData);
                this.refreshMapsource();
                this.updateViews();
            }
        });
    }

    isTaskCompleteEditable(taskPlanType: string): boolean {
        if (this.checkNcInWaitingStatus(this.ncRecord.ncStatus)) {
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
    isInspectionCompleteEditable(taskPlanType: string): boolean {
        if (this.checkNcInWaitingStatus(this.ncRecord.ncStatus)) {
            switch (taskPlanType.toLowerCase()) {
                case 't':
                    return false;
                case 'i':
                    return true;
                case 'b':
                    return true;
                default:
                    $log.error('isInspectionCompleteEditable - invalid case: ', taskPlanType);
                    return false;
            }
        } else {
            return false;
        }
    }

    checkNcInWaitingStatus(status: string): boolean {
        return ['wpd', 'wd', 'wca', 'wcl'].includes(lodash.lowerCase(status));
    }

    updateViews(): void {
        let row = this.getSelectedRow();
        if (row) {
            this.rowData = row;
            this.updateMemoText(row);
            this.dispoTaskInsAttachSettings.attachmentGrp = row.attachGrpTaskPlan;
            this.resultsAttachSettings.attachmentGrp = row.attachGrpResult;
            this.selectedRowIndex = this.ncTaskPlanGrid.getGridInstance().getRowIndexByKey(row);
        }
        if (isNullOrEmpty(this.ncTaskPlanGridData)) {
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.resultsAttachSettings.isViewOnly = true;
        }
    }

    saveButtonClick(isSaveButtonClicked: boolean = false): void {
        if (!this.recordIsViewOnly) {
            this.performActionBasedOnSetup = true;
            let dataGrid = this.ncTaskPlanGrid.getGridInstance();
            dataGrid.saveEditData().then(() => {
                this.saveTaskPlans(false, false, false, false, false, false, isSaveButtonClicked).then(() => {
                    if (this.validFail == false) {
                        if (this.ncRecord.ncStatus == 'CLS') {
                            let params = {
                                "ncsn":     this.ncRecord.ncsn,
                                "ncNumber": this.ncRecord.ncnumber
                            };
                            this.ncTaskPlanService.getNcData(params).subscribe(result =>{
                                this.domain.setNcData(result);
                                this.updateWithNcRecord(result.ncRecord);
                            });
                        }
                    }
                });
            });
        }
    }

    closeAndNavBack() {
		if (this.isRowUpdated) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
		} else {
            if (this.ncRecord.ncStatus == 'CLS') {
                let params = {
                    "currentNumber": this.currentNumber
                };
                super.navigateToPage('ncclosure', params);
            } else {
                if (this.fromState == "app.nonconformance.ncclosure") {
                    let params = {
                        "currentNumber":     this.currentNumber,
                        "validationMessage": this.validationMessage ? this.validationMessage : null
                    };
                    super.navigateToPage('ncclosure', params);
                } else {
                    let params = {
                        "currentNumber": this.currentNumber,
                    };
                    this.tipSharedService.uiRouter.stateService.go(this.fromState, params);
                }
            }

		}
	}

    cancelAndNavBack(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.taskPlanAttachmentBarComponents).then(() => {
            this.isRowUpdated = false;
            this.tipSharedService.uiRouter.stateService.go(this.fromState);
        });
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        setTimeout(() => {
            this.recordIsViewOnly = true;
            this.addDeleteDisable = true;
            this.saveCancelDisable = true;
            this.gridCanEdit = false;
            this.instructionReadOnly = true;
            this.resultReadOnly = true;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.resultsAttachSettings.isViewOnly = true;
        });
    }

    updateMemoText(rowData: NcTaskPlanExtended): void {
        if (!(rowData.isTaskPlanTextRevised == 'T')) {
            let taskPlanTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.taskPlanMtsnInProgress = rowData.taskPlanMtsn;
            if (taskPlanTextReqDto.mtsn != null && taskPlanTextReqDto.mtsn != 0) {
                this.ncTaskPlanService.getMemoText(taskPlanTextReqDto)
                    .then(data => {
                        if (this.taskPlanMtsnInProgress == rowData.taskPlanMtsn) {//Update only if that was last requested
                            this.taskPlanText = data.text;
                        }
                    });
            } else {
                this.taskPlanText = '';
            }
        } else {
            this.taskPlanText = rowData.taskPlanText;
        }
        if (!(rowData.isResultTextRevised == 'T')) {
            let resultTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.resultMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.resultMtsnInProgress = rowData.resultMtsn;
            if (resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0) {
                this.ncTaskPlanService.getMemoText(resultTextReqDto)
                    .then(data => {
                        if (this.resultMtsnInProgress == rowData.resultMtsn) {//Update only if that was last requested
                            this.resultsText = data.text;
                        }
                    });
            } else {
                this.resultsText = '';
            }
        } else {
            this.resultsText = rowData.resultsText;
        }
    }

    validateTaskPlans (continueWithoutResultComment: boolean = false,
        continueWithoutAssignTo: boolean = false, skipDateActionDueValidation: boolean = false) {
		let dateActionDueRequiredButEmptyForTasks = "";
			
        for (let i = 0; i < this.ncTaskPlanGridData.length; i++) {
            if(this.oldRow && !this.areSimilarTaskPlan(this.oldRow, this.ncTaskPlanGridData[i])) {
                continue;
            }

            if (this.ncTaskPlanGridData[i].taskComplete == true || this.ncTaskPlanGridData[i].taskComplete == 'T') {
                this.ncTaskPlanGridData[i].taskComplete = 'T';
                this.ncTaskPlanGridData[i].isTaskCompleting = true;
            } else {
                this.ncTaskPlanGridData[i].taskComplete = 'F';
                this.ncTaskPlanGridData[i].dateCompleted = null;
                this.ncTaskPlanGridData[i].isTaskCompleting = false;
                if (this.ncTaskPlanGridData[i].dateCompleted) {
                    this.ncTaskPlanGridData[i].isTaskReopening = true;
                }
            }
            if (this.ncTaskPlanGridData[i].inspectComplete == true || this.ncTaskPlanGridData[i].inspectComplete == 'T') {
                this.ncTaskPlanGridData[i].inspectComplete = 'T';
            } else {
                this.ncTaskPlanGridData[i].inspectComplete = 'F';
                this.ncTaskPlanGridData[i].dateInspected = null;
            }
            if (!continueWithoutAssignTo && !this.ncTaskPlanGridData[i].assignTo && this.ncType.reqAssignBeforeComplete != "N") {
                if ((this.ncTaskPlanGridData[i].taskComplete == true || this.ncTaskPlanGridData[i].taskComplete == 'T')) {
                    if (this.ncType.reqAssignBeforeComplete == "M" && !continueWithoutAssignTo) {
                        this.warningMessage = this.vari[0].TASKS_NOT_ASSIGNED_TO_WARN;
                        this.showWarningEmptyAssignToOrComment(this.vari[0].TASKS_NOT_ASSIGNED_TO_WARN, continueWithoutResultComment, true);
                    } else if (this.ncType.reqAssignBeforeComplete == "P") {
                        this.tipSharedService.messageDialogBoxService.show(this.vari[0].PLEASE_ASSIGN_THE_BEFORE_COMPLETING, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.validFail = true;
                        this.ncTaskPlanGridData[i].taskComplete = 'F';
                        this.ncTaskPlanGridData[i].isTaskCompleting = false;
                        this.ncTaskPlanGridData[i].dateCompleted = null;
                    }
                }
            }
            if (!continueWithoutResultComment && (isNullOrEmpty(this.ncTaskPlanGridData[i].resultMtsn) && isNullOrEmpty(this.ncTaskPlanGridData[i].resultsText)) && this.ncType.mustEnterTaskResults != "N") {
                if ((this.ncTaskPlanGridData[i].inspectComplete == true || this.ncTaskPlanGridData[i].inspectComplete == 'T') || (this.ncTaskPlanGridData[i].taskComplete == true || this.ncTaskPlanGridData[i].taskComplete == 'T')) {
                    if (this.ncType.mustEnterTaskResults == "M" && !continueWithoutResultComment) {
                        this.validFail = true;
                        this.showWarningEmptyAssignToOrComment(this.vari[0].RESULT_COMMENT_BLANK, true, continueWithoutAssignTo);
                    } else if (this.ncType.mustEnterTaskResults == "P") {
                        this.warningMessage = this.vari[0].ENTER_TASK_CODE + " " + this.ncTaskPlanGridData[i].taskCode + " " + this.vari[0].W_TASKSEQ + this.ncTaskPlanGridData[i].taskSequence;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.validFail = true;
                        this.ncTaskPlanGridData[i].taskComplete = 'F';
                        this.ncTaskPlanGridData[i].isTaskCompleting = false;
                        this.ncTaskPlanGridData[i].dateCompleted = null;
                    }
                }
            }
            if (this.ncType.reqTaskActionDueDate == 'T' && this.ncTaskPlanGridData[i].assignTo && !this.ncTaskPlanGridData[i].dateActionDue && !skipDateActionDueValidation) {
                dateActionDueRequiredButEmptyForTasks += "\n" + this.ncTaskPlanGridData[i].taskCode + " " + this.vari[0].W_TASKSEQ + " " + this.ncTaskPlanGridData[i].taskSequence;
				this.ncTaskPlanGrid.refocusGridRow(this.ncTaskPlanGridData[i]);
                this.validFail = true;
                if (this.ncTaskPlanGridData[i].taskComplete == true || this.ncTaskPlanGridData[i].taskComplete == 'T') {
                    this.ncTaskPlanGridData[i].taskComplete = 'F';
                    this.ncTaskPlanGridData[i].isTaskCompleting = false;
                }
            }
            if (this.ncTaskPlanGridData[i].dateExtended && this.ncTaskPlanGridData[i].dateActionDue) {
                let dateExtended = frmtDateToDate(lodash.clone(this.ncTaskPlanGridData[i].dateExtended));
                let dateActionDue = frmtDateToDate(lodash.clone(this.ncTaskPlanGridData[i].dateActionDue));
                if (dateExtended < dateActionDue) {
                    this.warningMessage = this.vari[0].DATE_EXTENDED_LOWER_THAN_DATE_ACTION_DUE + " " + this.ncTaskPlanGridData[i].taskCode + " " + this.vari[0].W_TASKSEQ + " " + this.ncTaskPlanGridData[i].taskSequence;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.validFail = true;
					this.ncTaskPlanGrid.refocusGridRow(this.ncTaskPlanGridData[i]);
                }
            }
            /**Check if object is date type
                 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
                * So we need to convert date yyyy/mm/dd string into date object then convert that date object into mm/dd/yyyy string.
                */
            this.ncTaskPlanGridData[i].dateExtended = this.ncTaskPlanGridData[i].dateExtended ? dateToFrmtDate(new Date(this.ncTaskPlanGridData[i].dateExtended)) : null;
            this.ncTaskPlanGridData[i].dateActionDue = this.ncTaskPlanGridData[i].dateActionDue ? dateToFrmtDate(new Date(this.ncTaskPlanGridData[i].dateActionDue)) : null;
        }

		if (!isNullOrEmptyString(dateActionDueRequiredButEmptyForTasks) && this.validFail) {
			this.warningMessage = this.getVariMessage('TASKS_REQ_DATE_ACTION_DUE') + dateActionDueRequiredButEmptyForTasks;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
		}
    }

    dateExtendedValidation () {
        let isDateExtendedUpdated = false;
        let index = -1;
        for (let i = 0;i < this.ncTaskPlanGridData.length;i++) {
            if (isNullOrUndefined(this.ncTaskPlanGridData[i].ncTaskPlanPk)) {
                if (this.ncTaskPlanGridData[i].dateExtended && !!this.ncTaskPlanGridData[i].isDateExtendedUpdated) {
                    isDateExtendedUpdated = true;
                    index = i;
                }
            } else {
                let ncTaskPlanPk = this.ncTaskPlanGridData[i].ncTaskPlanPk;
                index = this.taskPlanGridDataCopy.findIndex(taskPlan => taskPlan.ncTaskPlanPk == ncTaskPlanPk);
                if (index == -1 || !this.ncTaskPlanGridData[i].isDateExtendedUpdated) {
                    continue;
                }
                let dateExtendedValue = this.taskPlanGridDataCopy[index].dateExtended ? dateToFrmtDate(new Date(this.taskPlanGridDataCopy[index].dateExtended)) : null;
                let updatedDateExtendedValue = this.ncTaskPlanGridData[i].dateExtended ? dateToFrmtDate(new Date(this.ncTaskPlanGridData[i].dateExtended)) : null;
                if (updatedDateExtendedValue && (dateExtendedValue != updatedDateExtendedValue)) {
                    isDateExtendedUpdated = true;
                    break;
                }
            }
        }
        if (isDateExtendedUpdated) {
            this.dateExtendedRecordIndex = index;

            this.taskPlanCommonComponent.loadComponent().then((element) => {
                element.showReasonDateExtendedCommentModal();
            });

            return false;
        }
        return true;
    }

    reasonDateExtendedModalClosed({ okClicked, reason }: ReasonDateExtendedModalClosedEvent) {
        if (okClicked) {
            this.ncTaskPlanGridData[this.dateExtendedRecordIndex].reasonDateExtended = reason;
            this.ncTaskPlanGridData[this.dateExtendedRecordIndex].isDateExtendedUpdated = false;
            this.saveTaskPlans(this.hideLoadPanel, this.cleanUp, false, false, false, true, this.isSaveButtonClicked);
        }
    }

    saveTaskPlans (hideLoadPanel: boolean = false, cleanup: boolean = false, continueWithoutResultComment: boolean = false,
            continueWithoutAssignTo: boolean = false, skipDateActionDueValidation: boolean = false, 
            isFromDateExtension: boolean = false, isSaveButtonClicked: boolean = false): Promise<void> {
        this.validFail = false;
        this.hideLoadPanel = hideLoadPanel;
        this.cleanUp = cleanup;
        this.isSaveButtonClicked = isSaveButtonClicked;

        if (!isFromDateExtension) {
            this.validateTaskPlans(continueWithoutResultComment, continueWithoutAssignTo, skipDateActionDueValidation);
        }
        if (this.validFail) {
            return Promise.resolve();
        } else if (this.ncType.requireCommentOnDateExtended == 'T' && !this.dateExtendedValidation()) {
            return Promise.resolve();
        }

        let ncLettersList;
        let lineNumbers;
        if (this.ncType.consolidateTaskPlan == 'T') {
            ncLettersList = null;
            lineNumbers = null;
        } else if (this.ncType.applyTaskPlanToEntireNc == 'T') {
            if (this.isDiscrepencyTabStatus(this.ncRecord.ncStatus) || (this.ncType.activateDis == 'F' && this.isClosureTabStatus(this.ncRecord.ncStatus))) {
                ncLettersList = [ this.currentLetter, this.ncDomainData.nclines[0].ncLetter ];
                lineNumbers = [ this.lineNumber, 1 ];
            } else if (this.ncRecord.ncStatus == 'WD' || (this.ncType.activateDis == 'T' && this.isClosureTabStatus(this.ncRecord.ncStatus))) {
                ncLettersList = [ this.currentLetter, this.ncDomainData.nclinesD[0].ncLetter ];
                lineNumbers = [ this.lineNumber, this.ncDomainData.nclinesD[0].lineNumber ];
            }
        } else {
            ncLettersList = [ this.currentLetter ];
            lineNumbers = [ this.lineNumber ];
        }
        
        if(isSaveButtonClicked) {
            this.sendNcTaskPlanAssigneeEmail();
        }

        return TipAttachmentBarComponent.saveAttachmentBars(this.taskPlanAttachmentBarComponents).then(() => {
            this.convertDateToStringBeforeSave();
			
			this.ncTaskPlanGridData.forEach(task => {
				task.tpsn = task.tpsn < 0 ? 0 : task.tpsn;
			});

            let request: NcTaskPlanUpdateDTO = {
                "businessUnit":              this.userData.businessUnit,
                "ncsn":                      this.ncRecord.ncsn,
                "loginId":                   this.userData.loginId,
                "ncTaskPlans":               this.ncTaskPlanGridData,
                "letters":                   ncLettersList,
                "lineNumbers":               lineNumbers,
                "performActionBasedOnSetup": this.performActionBasedOnSetup
            };
            if (cleanup) {
                super.saveAndCleanup(request, cleanup);
            } else {
                return firstValueFrom(this.ncTaskPlanService.saveNcTaskPlans(request, hideLoadPanel)).then(data => {
                    let taskPlanList: NcTaskPlanExtended[] = [];
                    for (let i = 0; i < data.ncTaskPlans.length; i++) {
                        let taskPlan: NcTaskPlanExtended =  data.ncTaskPlans[i];
                        taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType);
                        taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType);
                        taskPlanList.push(taskPlan);
                    }
                    let message = data.message;
                    this.skipDateActionDueValidation = false;
                    if (message && message != "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.ncRecord = data.ncRecord;
                        this.unlockNc(this.ncRecord.ncsn);
                        this.ncDomainData.ncRecord = data.ncRecord;
                        this.domain.setNcData(this.ncDomainData);
                        this.updateWithNcRecord(this.ncRecord);
                        if (this.ncRecord.ncStatus == 'CLS') {
                            this.recordIsViewOnly = true;
                            this.addDeleteDisable = true;
                            this.saveCancelDisable = true;
                            this.reSeqDisable = true;
                            super.setHeaderInfo(this.ncRecord);
                        }
                        this.ncTaskPlanGridData = this.decideRowEditOrNot(data.ncTaskPlans, isSaveButtonClicked);
                        this.refreshMapsource();
                        this.resetRevisionFlag();
                        this.updateDmWhereUsedList();
                        this.taskPlanGridDataCopy = lodash.cloneDeep(this.ncTaskPlanGridData);
                        this.updateViews();
                        this.fillMemoText();
                        this.isRowUpdated = false;
                        if (message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                            this.validationMessage = message;
                        }
                    }
                });
            }
        });
    }

    isDiscrepencyTabStatus(status: string): boolean {
        return status == 'NEW' || status == 'WPD' || status == 'SPR';
    }

    isClosureTabStatus(status: string): boolean {
        return status == 'WCL' || status == 'CLS';
    }

    decideRowEditOrNot(ncTaskPlans: NcTaskPlanExtended[], isSortGridData: boolean = false): NcTaskPlanExtended[] {
        if (this.ncPwAdmin.allowTaskEditOutOfSeq == 'F' && ncTaskPlans) {
            this.sortTaskPlansBySequence(ncTaskPlans, isSortGridData);
            let priorTasksCompleted = true; //First task always will be editable
            for (let i = 0; i < ncTaskPlans.length; i++) {
                //Pwadmin parameter will take precedence over preventPriorTaskEditSeq parameter of task code
                if (priorTasksCompleted) {
                        ncTaskPlans[i].isEditable = true;
                } else {
                    ncTaskPlans[i].isEditable = false;
                }

                priorTasksCompleted = false; //Prepare for next iteration
                if (ncTaskPlans[i].taskPlanType.toLowerCase() == 'b' && ncTaskPlans[i].taskComplete == 'T' && ncTaskPlans[i].inspectComplete == 'T') {
                    priorTasksCompleted = true;
                } else if (ncTaskPlans[i].taskPlanType.toLowerCase() == 't' && ncTaskPlans[i].taskComplete == 'T') {
                    priorTasksCompleted = true;
                } else if (ncTaskPlans[i].taskPlanType.toLowerCase() == 'i' && ncTaskPlans[i].inspectComplete == 'T') {
                    priorTasksCompleted = true;
                }
            }
        }else if (this.ncPwAdmin.allowTaskEditOutOfSeq == 'T' && ncTaskPlans) {
            this.sortTaskPlansBySequence(ncTaskPlans, isSortGridData);
            let priorTasksCompleted = true;

            for (let i = 0; i < ncTaskPlans.length; i++) {

            if (ncTaskPlans[i].preventPriorTaskEditSeq == 'B' || (ncTaskPlans[i].preventPriorTaskEditSeq == 'D' && this.ncRecord.ncStatus == 'WD') || (ncTaskPlans[i].preventPriorTaskEditSeq == 'W' && this.ncRecord.ncStatus == 'WCL')) {
                if (priorTasksCompleted) {
                        ncTaskPlans[i].isEditable = true;
                } else {
                    ncTaskPlans[i].isEditable = false;
                }
            }else{
                ncTaskPlans[i].isEditable = true;
            }

                priorTasksCompleted = false; //Prepare for next iteration
                if (ncTaskPlans[i].taskPlanType.toLowerCase() == 'b' && ncTaskPlans[i].taskComplete == 'T' && ncTaskPlans[i].inspectComplete == 'T') {
                    priorTasksCompleted = true;
                } else if (ncTaskPlans[i].taskPlanType.toLowerCase() == 't' && ncTaskPlans[i].taskComplete == 'T') {
                    priorTasksCompleted = true;
                } else if (ncTaskPlans[i].taskPlanType.toLowerCase() == 'i' && ncTaskPlans[i].inspectComplete == 'T') {
                    priorTasksCompleted = true;
                }
            }
        }
        return ncTaskPlans;
    }

    sortTaskPlansBySequence(ncTaskPlans: NcTaskPlanExtended[], isSortGridData: boolean = false): void {
        if(isSortGridData) {
            ncTaskPlans.sort((a, b) => {
                if (a.taskSequence < b.taskSequence) {
                    return -1;
                }
                if (a.taskSequence > b.taskSequence) {
                    return 1;
                }
                return 0;
            });
        }
    }

    updateTaskPlanText(): void {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            this.lockNc(this.ncRecord.ncsn);
        }
        let row = this.getSelectedRow();
        if (row != null) {
            this.taskPlanTextChanged = true;
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = lodash.cloneDeep(this.taskPlanText);
            this.isRowUpdated = true;
        }
    }

    updateResultText(): void {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            this.lockNc(this.ncRecord.ncsn);
        }
        let row = this.getSelectedRow();
        if (row != null) {
            this.resultTextChanged = true;
            row.isResultTextRevised = 'T';
            row.resultsText = lodash.cloneDeep(this.resultsText);
            this.isRowUpdated = true;
        }
    }

    fillMemoText(): void {
        let row = this.getSelectedRow();
        if (row != null) {
            row.taskPlanText = this.taskPlanText;
            row.resultsText = this.resultsText;
        }
    }

    resetRevisionFlag(): void {
        for (var i = 0; this.ncTaskPlanGridData && i < this.ncTaskPlanGridData.length; i++) {
            this.ncTaskPlanGridData[i].isTaskPlanTextRevised = 'F';
            this.ncTaskPlanGridData[i].isResultTextRevised = 'F';
        }
    }

    saveTaskPlanAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row = this.getSelectedRow();
        if (this.oldRow) {
            row = this.oldRow;
        }
        if (row != null) {
            if (attachmentGrp != row.attachGrpTaskPlan) {
                row.attachGrpTaskPlan = attachmentGrp;
                this.isRowUpdated = true;
                if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                    super.lockNc(this.ncRecord.ncsn);
                }
            }
        }
    }

    saveResultAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row = this.getSelectedRow();
        if (this.oldRow) {
            row = this.oldRow;
        }
        if (row != null) {
            if (attachmentGrp != row.attachGrpResult) {
                row.attachGrpResult = attachmentGrp;
                this.isRowUpdated = true;
                if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                    super.lockNc(this.ncRecord.ncsn);
                }
            }
        }
    }

    getSelectedRow(): NcTaskPlanExtended {
        if (this.ncTaskPlanGrid.getGridInstance()) {
            let rows: NcTaskPlanExtended[] = this.ncTaskPlanGrid.getGridInstance().getSelectedRowsData();
            return rows[0];
        } else {
            return null;
        }
    }

    applyEditCapabilities(): void {
        if (this.ncRecord.ncStatus === 'WCA') {
            this.canCompleteReopen = false;
            this.canAddResultsComments = false;
            this.resultsAttachSettings.isViewOnly = true;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
        }
    }

    deleteTasks(): void {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            super.lockNc(this.ncRecord.ncsn);
        }
        let dataGrid = this.ncTaskPlanGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        for (let dataIndex = 0; dataIndex < selectedRows.length; dataIndex++) {
            let selectedRowIndex = this.ncTaskPlanGridData.indexOf(selectedRows[dataIndex]);
            this.ncTaskPlanGridData.splice(selectedRowIndex, 1);
        }
        this.saveTaskPlans(true);
    }

    insertTaskByNcTaskCodes(): void {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            super.lockNc(this.ncRecord.ncsn);
        }
        let dataGrid = this.ncTaskCodesGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        let lastSequence = Math.max(this.findLastSequenceNumber(), 1);
        let row = this.getSelectedRow();
        if (row) {
            lastSequence = row.taskSequence;
        }
        let selectedRowsCopy = lodash.cloneDeep(selectedRows);
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
    }

    insertTasksUsingTemplate(): void {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            super.lockNc(this.ncRecord.ncsn);
        }
        hideModal('#taskPlanTemplateSelect');
        let lastSequence = 0;
        let selectedRowsCopy = lodash.cloneDeep(this.taskPlanTemplateLower);
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
    }

    insertTask(selectedRows: NcTaskPlanTemplateLower[], lastSequence: number): void {
        if (!selectedRows) {
            return;
        }

		this.isRowUpdated = true;

        for (var i = 0; i < selectedRows.length; i++) {
            // Use the task sequence from the task plan template when lastSequence is 0
            let taskSequence = lastSequence == 0 ? selectedRows[i].taskSequence : lastSequence;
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
                "lineNumber":              this.lineNumber ? this.lineNumber : 1,
                "ncsn":                    this.ncRecord.ncsn,
                "ncLetter":                this.currentLetter ? this.currentLetter : 'A',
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
                "taskSequence":            taskSequence,
                "tpsn":                    this.domain.getTemporaryTpsn(),
                "whoModified":             this.userData.loginId,
                "resultsText":             '',
                "taskPlanText":            selectedRows[i].ncTaskCodeText,
                "taskPlanType":            selectedRows[i].taskPlanType,
                "isEditable":              true,
                "preventPriorTaskEditSeq": selectedRows[i].preventPriorTaskEditSeq,
                "isInspectionCompleteViewOnly": false,
                "isTaskCompleteViewOnly": false,
                "reasonDateExtended":      ''
            };
            this.ncTaskPlanGridData.push(taskObject);
        }
        this.saveTaskPlans(false, false, false, false, false);
    }

    updateAttachmentAndMemoText(selectedRows: NcTaskPlanTemplateLower[], lastSequence: number): void {
        var promiseList: Promise<any>[] = [];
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
                    let promise = this.ncTaskPlanService.getMemoText(ncTaskCodeTextReqDto)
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

    openNcTaskCodeGrid(): void {
        this.ncTaskCodesGridData = this.ncDomainData.ncTaskCodeList;
        this.ncTaskCodesGridConfig = this.getNcTaskCodesGridConfig();
        showModal('#NcTaskCodeSelect');
    }

    getNcTaskCodesGridConfig(): TipGridConfig<NcTaskCode> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncTaskCodesGridContainer);
        gridConfig.columns = this.ncTaskPlanService.getNcTaskCodesGridColumns(this.vari[0]);
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.ncTaskCodesGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let ncTaskCodeRowData = e.component.getSelectedRowsData()[0];
                this.ncTaskPlanCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRowsByIndexes([e.rowIndex]);
                let ncTaskCodeRowData = e.data;
                this.ncTaskPlanCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.onSelectionChanged = (e) => {
            this.loadNcTaskCodeMemoText(e.currentSelectedRowKeys);
        };
        return gridConfig;
    }

    loadNcTaskCodeMemoText(rows: NcTaskCode[]): void {
        rows.forEach((rowData) => {
            let ncTaskCodeTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": rowData.businessUnit
            };
            if (ncTaskCodeTextReqDto.mtsn != null && ncTaskCodeTextReqDto.mtsn != 0) {
                this.ncTaskPlanService.getMemoText(ncTaskCodeTextReqDto)
                    .then(data => {
                        this.ncTaskCodeText = data.text;
                    });
            } else {
                this.ncTaskCodeText = '';
            }
        });
    }

    findLastSequenceNumber(): number {
        let sequences = [];
        for (var i = 0; i < this.ncTaskPlanGridData.length; i++) {
            sequences.push(this.ncTaskPlanGridData[i].taskSequence);
        }
        if (sequences.length > 0) {
            return Math.max.apply(null, sequences);
        } else {
            return 0;
        }
    }

    openTaskPlanTemplatesGrid(): void {
        this.taskPlanTemplates = [];
        this.taskPlanTemplateLower = [];
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request: NcBaseDTO = {
            "ncType":       this.ncRecord.ncType,
            "disposition":  this.currentDisp,
            "businessUnit": this.userData.businessUnit
        };
        this.ncTaskPlanService.getTaskPlanTemplate(request)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.taskPlanTemplates = data.taskPlanTemplates;
                }
            });
        showModal('#taskPlanTemplateSelect');
    }

    getTaskPlanTemplateUpperGridConfig(): TipGridConfig<NcTaskPlanTemplateResponseDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateUpperGridContainer);
        gridConfig.columns = this.ncTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.vari[0]);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rows = this.taskPlanTemplateUpperGrid.getGridInstance().getSelectedRowsData();
                this.taskPlanTemplateLower = rows[0].ncTaskPlanTemplateLower;
            }
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig(): TipGridConfig<NcTaskPlanTemplateLower>  {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateLowerGridContainer);
        gridConfig.columns = this.ncTaskPlanService.getTaskPlanGridTemplateLowerColumns(this.vari[0]);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.taskPlanTemplateLowerGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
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

    loadNcTaskTemplateCodeMemoText (rows: NcTaskPlanTemplateLower[]) {
        rows.forEach((rowData) => {
            let ncTaskTemplateCodeTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (ncTaskTemplateCodeTextReqDto.mtsn != null && ncTaskTemplateCodeTextReqDto.mtsn != 0) {
                this.ncTaskPlanService.getMemoText(ncTaskTemplateCodeTextReqDto)
                    .then(data => {
                        rowData.ncTaskCodeText = data.text;
                        this.ncTaskTemplateCodeText = data.text;
                    });
            } else {
                this.ncTaskTemplateCodeText = '';
                rowData.ncTaskCodeText = '';
            }
        });
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        if (this.ncRecord) {
            this.sendNcTaskPlanAssigneeEmail();
        
            switch (eventType) {
                case "stateChange": {
                    if (this.isRowUpdated) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    }
                    super.cleanup();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState == "/sfeipinspectresult";
                    if (((!transitionInfo.goingToState.includes("app.nonconformance") && !transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance"))
                            || transitionInfo.goingToState.includes("app.nonconformance.nclist") || transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                    }
                    if ((!transitionInfo.goingToState.includes("app.nonconformance") &&
                         !transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance"))) {
                        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                    }
                    //this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    break;
                }
                case "tip:download":
                    if (this.dispoTaskInsAttachSettings.viewingDoc || this.resultsAttachSettings.viewingDoc) {
                        this.dispoTaskInsAttachSettings.viewingDoc = false;
                        this.resultsAttachSettings.viewingDoc = false;
                    }
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    super.cleanup();
                    if (this.ncRecord && this.ncRecord.ncsn > 0) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        if (this.ncRecord) {
                            this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                        this.saveTaskPlans(true, true);
                    }
                    break;
            }
        }
        return true;
    }


    openZoomMemoFormTaskPlan: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element);
    }

    disableTextArea(isInstruction: boolean = false): boolean {
        let canEditInstruction = !this.recordIsViewOnly && this.ncPwAdmin.allowEditDispTaskInstructions == "T";
        let isDisabled = ((isInstruction && !canEditInstruction) || this.recordIsViewOnly);
        if(isInstruction) {
            this.dispoTaskInsAttachSettings.isViewOnly = !canEditInstruction;
        } else {
            this.resultsAttachSettings.isViewOnly = this.recordIsViewOnly;
        }

        let datagrid = this.ncTaskPlanGrid.getGridInstance();
        if (datagrid) {
            let keys = datagrid.getSelectedRowKeys();
            if (keys.length == 0) {
                isDisabled = true;
                this.dispoTaskInsAttachSettings.isViewOnly = true;
                this.resultsAttachSettings.isViewOnly = true;
            } else if (keys.length > 1) {
                isDisabled = true;
                this.dispoTaskInsAttachSettings.isViewOnly = true;
                this.resultsAttachSettings.isViewOnly = true;
            } else if (keys.length == 1) {
                //Skill Validation if user does not have skill always return true and lock text area.
                let clickedRow = datagrid.getSelectedRowsData().length == 1 ? datagrid.getSelectedRowsData()[0] : null;
                let hasSkillz = clickedRow && !clickedRow.skillLevel;
                if (clickedRow && clickedRow.skillLevel) {
                    if (this.skillLevels.indexOf(clickedRow.skillLevel) >= 0) {
                        hasSkillz = true;
                    }
                }
                if ((!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '1' && this.ncRecord.ncStatus == 'WCL') || (!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '0')) {
                    this.dispoTaskInsAttachSettings.isViewOnly = true;
                    this.resultsAttachSettings.isViewOnly = true;
                    return true;
                }

                if(datagrid.getSelectedRowsData() && datagrid.getSelectedRowsData().length > 0) {
                    isDisabled = !(datagrid.getSelectedRowsData()[0].isEditable) ? true : isDisabled;
                    isDisabled = this.isTaskInspectionComplete(datagrid.getSelectedRowsData()[0]) ? true: isDisabled;
                }

                if (isInstruction) {
                    this.dispoTaskInsAttachSettings.isViewOnly = isDisabled;
                } else {
                    this.resultsAttachSettings.isViewOnly = isDisabled;
                }
            }
        } else {
            isDisabled = true;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.resultsAttachSettings.isViewOnly = true;
        }

        return isDisabled;
    }

    setEditorConfigForTaskPlan() {
        this.configureEditableEditor(
            this.taskPlanComments,
            'taskPlanText',
            () => this.updateTaskPlanText()
        );
    }

    setEditorConfigForResultText() {
        // Configure resultsComments editor
        this.configureEditableEditor(
            this.resultsComments,
            'resultsText',
            () => this.updateResultText()
        );
        
        // Note: ncTaskCodeComments is now configured exclusively in setEditorConfigForTaskCodeSelect
    }

    setEditorConfigForTaskCodeSelect() {
        this.configureEditableEditor(
            this.ncTaskCodeComments,
            'ncTaskCodeText'
        );
    }

    setEditorConfigForTemplateSelect() {
        this.configureEditableEditor(
            this.ncTaskTemplateComments,
            'ncTaskTemplateText'
        );
    }

    openPersonApprovalGroupModal(rowIndex: number) {
        let datagrid = this.ncTaskPlanGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(rowIndex);
        this.gridKey = this.ncTaskPlanGridData.find(x => (x.tpsn == key.tpsn));
        this.reassignFindForm.loadComponent().then(element => {
            let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.ncRecord.ncSupplier, this.ncRecord.siteCode, 
                this.domain.supplierRestrictionObj.supplierRestricted, true, true);
            element.showPersonApprovalFindForm(false, supplierRestObj);
        });
    }

    approvalGroupFindFormGridClickOK(selectedRow: AssigneeRecordDataDTO[]): void {
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].apprGrp || selectedRow[0].description) {
                this.gridKey.assignTo = selectedRow[0].apprGrp;
            } else if (selectedRow[0].loginId) {
                this.gridKey.assignTo = selectedRow[0].loginId;
            }
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
            }
        }
    }

	drilldownAssignedTo(index: number): void {
        let datagrid = this.ncTaskPlanGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].ASSIGNED_TO, {
					drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
					drilldownValue: data.assignTo,
					businessUnit: data.businessUnit
				});
            });
		}
    }

    showWarningEmptyAssignToOrComment(message: string, continueWithoutResultComment: boolean = false, continueWithoutAssignTo: boolean = false): void {
        message = message + '\n' + this.vari[0].DO_YOU_WISH_TO_CONTINUE;
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveTaskPlans(true, false, continueWithoutResultComment, continueWithoutAssignTo);
                }
            });
    }

    canEditAssignTo(data: NcTaskPlanExtended) {
        return data && data.isEditable == true && this.ncPwAdmin.allowEditAssignedTo == 'T' && this.gridCanEdit && !this.isTaskInspectionComplete(data);
    }

    assignToChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        let oldAssignTo: string = this.gridKey.assignTo;
        let dataGrid = this.ncTaskPlanGrid.getGridInstance();
        if(isNullOrUndefinedOrOnlySpaces(e.value)) {
            options.data.assignTo = '';
            this.gridKey.assignTo = '';
            dataGrid.selectRowsByIndexes([options.rowIndex]);
        } else if(oldAssignTo != e.value) {
            this.validateAssignTo(e.value).then(isValid => {
                if(isValid) {
                    options.data.assignTo = e.value;
                    this.gridKey.assignTo = e.value;
                    this.isRowUpdated = true;
                    this.skipDateActionDueValidation = true;
                    dataGrid.selectRowsByIndexes([options.rowIndex]);
                    if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                        super.lockNc(this.ncRecord.ncsn);
                    }
                } else {
                    options.data.assignTo = oldAssignTo;
                    dataGrid.focus(dataGrid.getCellElement(options.rowIndex, "assignTo"));
                    dataGrid.editCell(options.rowIndex, "assignTo");
                }
            });
        }
    }

    validateAssignTo(newAssignTo: string): Promise<boolean> {
        let params: NcBaseDTO = {
            "loginId":      newAssignTo,
            "businessUnit": this.userData.businessUnit
        };
        return new Promise<boolean>(resolve => {
            this.ncTaskPlanService.validateAssignToDataForNc(params).subscribe(data => {
                if (data.message) {
                    if (data.message.includes("INVALID")) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            resolve(false);
                        });
                    }
                } else {
                    resolve(true);
                }
            });
        });
    }

    taskSequenceChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        if(this.validateTaskSequence(e, options)) {
            this.gridKey.taskSequence = e.value;
            this.isRowUpdated = true;
        }
    }

    validateTaskSequence(e: ValueChangedEvent, options: ColumnEditCellTemplateData): boolean {
        if (isNullOrEmpty(e.value)) {
            this.tipSharedService.messageDialogBoxService.show("INVALID_TASK_SEQUENCE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = this.ncTaskPlanGrid.getGridInstance();
                dataGrid.focus(dataGrid.getCellElement(options.rowIndex, "taskSequence"));
                dataGrid.editCell(options.rowIndex, "taskSequence");
            });
            return false;
        }
        return true;
    }

    areSimilarTaskPlan(taskA: NcTaskPlanExtended, taskB: NcTaskPlanExtended): boolean {
        return taskA.tpsn === taskB.tpsn;
    }

    updateDmWhereUsedList(): void {
        this.taskInsAttachment.settings.prevAttachGrp = this.taskInsAttachment.settings.attachmentGrp;
        this.resultsAttachment.settings.prevAttachGrp = this.resultsAttachment.settings.attachmentGrp;
        this.taskInsAttachment.settings.dmWhereUsedDTOList = [];
        this.resultsAttachment.settings.dmWhereUsedDTOList = [];
        for (let savedRow of this.ncTaskPlanGridData) {
            let prevRow = this.taskPlanGridDataCopy?.find(row => row.ncTaskPlanPk == savedRow.ncTaskPlanPk);
            if (!prevRow || savedRow.attachGrpTaskPlan != prevRow.attachGrpTaskPlan) {
                let tempObjForDmWhereDTO = {
                    moduleType:     this.taskInsAttachment.settings.moduleType,
                    businessUnit:   this.taskInsAttachment.settings.businessUnit,
                    partAssetNum:   this.domain.ncData.ncPn,
                    critTaskSerial: savedRow.taskCode,
                    seqSuppNum:     this.ncRecord.ncsn.toString(),
                    attachBarName:  "Disposition Task Instructions",
                };
                this.taskInsAttachment.settings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevRow ? prevRow.attachGrpTaskPlan : 0,
                    attachmentGrp: savedRow.attachGrpTaskPlan ?? 0,
                    ...tempObjForDmWhereDTO
                });
            }
            if (!prevRow || savedRow.attachGrpResult != prevRow.attachGrpResult) {
                let tempObjForDmWhereDTO = {
                    moduleType:     this.resultsAttachment.settings.moduleType,
                    businessUnit:   this.resultsAttachment.settings.businessUnit,
                    partAssetNum:   this.domain.ncData.ncPn,
                    critTaskSerial: savedRow.taskCode,
                    seqSuppNum:     this.ncRecord.ncsn.toString(),
                    attachBarName:  "Task Plan Results",
                };
                this.resultsAttachment.settings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevRow ? prevRow.attachGrpResult : 0,
                    attachmentGrp: savedRow.attachGrpResult ?? 0,
                    ...tempObjForDmWhereDTO
                });
            }
        };
        TipAttachmentBarComponent.updateDmWhereUsedList([this.taskInsAttachment, this.resultsAttachment]);
    }

    checkInspectionCompleteViewOnly(selectedRow: NcTaskPlanExtended): boolean {

        if (this.ncPwAdmin.allowMarkInspectComplete == 'F' && this.ncPwAdmin.allowRemoveTaskComplete == 'F') {
            return true;
        } else if (this.ncPwAdmin.allowMarkInspectComplete == 'T' && this.ncPwAdmin.allowRemoveTaskComplete == 'T') {
            if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                return true;
            } else {
                return false;
            }
        } else if (this.ncPwAdmin.allowMarkInspectComplete == 'T' && this.ncPwAdmin.allowRemoveTaskComplete == 'F') {
            if (selectedRow.inspectComplete == false || selectedRow.inspectComplete == 'F') {
                if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                    && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        } else if (this.ncPwAdmin.allowMarkInspectComplete == 'F' && this.ncPwAdmin.allowRemoveTaskComplete == 'T') {
            if (selectedRow.inspectComplete == true || selectedRow.inspectComplete == 'T') {
                if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                    && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        }

        return false;
    }

    checkTaskCompleteViewOnly(selectedRow: NcTaskPlanExtended): boolean {

        if (this.ncPwAdmin.allowMarkTaskComplete == 'F' && this.ncPwAdmin.allowRemoveTaskComplete == 'F') {
            return true;
        } else if (this.ncPwAdmin.allowMarkTaskComplete == 'T' && this.ncPwAdmin.allowRemoveTaskComplete == 'T') {
            if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                return true;
            } else {
                return false;
            }
        } else if (this.ncPwAdmin.allowMarkTaskComplete == 'T' && this.ncPwAdmin.allowRemoveTaskComplete == 'F') {
            if (selectedRow.taskComplete == false || selectedRow.taskComplete == 'F') {
                if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                    && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        } else if (this.ncPwAdmin.allowMarkTaskComplete == 'F' && this.ncPwAdmin.allowRemoveTaskComplete == 'T') {
            if (selectedRow.taskComplete == true || selectedRow.taskComplete == 'T') {
                if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                    && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        }


        return false;
    }

    isTaskInspectionComplete(selectedRow: NcTaskPlanExtended): boolean {
        if(!selectedRow.isTaskCompleteViewOnly && !selectedRow.isInspectionCompleteViewOnly) {
            if(selectedRow.taskComplete == "T" && selectedRow.inspectComplete == "T") {
                return true;
            }
        } else if(!selectedRow.isTaskCompleteViewOnly) {
            if(selectedRow.taskComplete == "T") {
                return true;
            }
        } else if(!selectedRow.isInspectionCompleteViewOnly) {
            if(selectedRow.inspectComplete == "T") {
                return true;
            }
        }

        return false;
    }

    setTaskInspectionCompleteViewOnlyValue(selectedRow: NcTaskPlanExtended): void {
        if(selectedRow.isEditable && selectedRow.taskCompleteIsEditable) {
            selectedRow.isTaskCompleteViewOnly = this.checkTaskCompleteViewOnly(selectedRow);
        } else {
            selectedRow.isTaskCompleteViewOnly = true;
        }

        if(selectedRow.isEditable && selectedRow.inspectCompleteIsEditable) {
            selectedRow.isInspectionCompleteViewOnly = this.checkInspectionCompleteViewOnly(selectedRow);
        } else {
            selectedRow.isInspectionCompleteViewOnly = true;
        }
    }

    refreshMapsource() {
        this.mapSource = new DataSource({
            "store":    this.ncTaskPlanGridData? this.ncTaskPlanGridData.slice() : [],
            "paginate": false
        });
    }

    convertDateToStringBeforeSave() {
		/**Convert date object to string before saving */
		for (var i = 0; i < this.ncTaskPlanGridData.length; i++) {
			/**Check if object is date type
				 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
				 * So we need to convert date yyyy/mm/dd strig into date object then convert that date object into mm/dd/yyyy string.
			 */
            this.ncTaskPlanGridData[i].dateExtended = this.ncTaskPlanGridData[i].dateExtended ? dateToFrmtDate(new Date(this.ncTaskPlanGridData[i].dateExtended)) : null;
            this.ncTaskPlanGridData[i].dateActionDue = this.ncTaskPlanGridData[i].dateActionDue ? dateToFrmtDate(new Date(this.ncTaskPlanGridData[i].dateActionDue)) : null;
		}
	}

    sendNcTaskPlanAssigneeEmail(): void {
        this.assignToChangedTaskPlanList.ncTaskPlans = this.ncTaskPlanGridData.filter(item1 => {
            const sameTaskCodes = this.ncTaskPlanListBeforeSendingEmail.find(item2 => item1.ncTaskPlanPk === item2.ncTaskPlanPk);
            return !isNullOrEmpty(item1.assignTo) && (!sameTaskCodes || (sameTaskCodes && item1.assignTo !== sameTaskCodes.assignTo));
        })
        .map(data => ({
            ...data
        } as NcTaskPlan));

        this.ncTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.ncTaskPlanGridData);

        if(!isNullOrEmpty(lodash.get(this, "assignToChangedTaskPlanList.ncTaskPlans"))) {
            this.ncTaskPlanService.sendTaskPlanAssignEmails(this.assignToChangedTaskPlanList).subscribe((data) => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } 
            });
            this.assignToChangedTaskPlanList.ncTaskPlans = [];
        }
    }

}
