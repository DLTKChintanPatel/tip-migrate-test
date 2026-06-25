import { Router } from '@angular/router';
import { RiCommonCriteriaCommonController } from '../riCommonCriteriaCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ExtendedRiCommCrit, RiCommonCriteriaDomain } from '../riCommonCriteria.domain';
import { RiCommonCriteriaService } from '../riCommonCriteria.service';
import { RiCommonCriteriaDetailService } from './riCommonCriteriaDetail.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { isNullOrEmpty, isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { AfterViewInit, Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, computed, viewChild, effect, untracked } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { CriteriaBaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaBaseRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import * as lodash from 'lodash';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { GDefectLocation } from 'src/sm_client/app/common/dataservice/domain/gDefectLocation.model';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/gSamplePlans.model';
import { RiCommCritHist } from 'src/sm_client/app/common/dataservice/domain/riCommCritHist.model';
import { GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import { GSampleLevels } from 'src/sm_client/app/common/dataservice/domain/gSampleLevels.model';
import dxHtmlEditor from 'devextreme/ui/html_editor';
import { RiCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/riCritRequiredTools.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetFamilyFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GtTransUseInfoObj } from 'src/sm_client/app/common/dataservice/domain/gtTransUseInfoObj.model';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { GtToolFamilyResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolFamilyResponseDTO.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { CommonCriteriaValidationInterface } from 'src/sm_client/app/interfaces/commonCriteriaValidation.interface';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

type CustomDataType = {
	identifier?: string,
	displayOrder?: string | number,
	finalChekbox?: string,
	retrievalMethod?: string,
	valueDesc?: string,
	formula?: string,
	testName?: string,
}

type GeneratedElementType = {
    label?: string,
    value?: string,
}

type AqlType = {
    order?: number,
    aql?: string,
}
@Component({
	selector: 'ri-common-criteria-detail',
	templateUrl: './riCommonCriteriaDetail.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        DxTextBoxModule,
        GridComponent,
        FormsModule,
        TipAttributeDirectivesModule,
        AssetNumberFindFormComponent,
        AssetFamilyFindFormComponent,
        TipInfoDrilldownComponent
    ]})
export class RiCommonCriteriaDetail extends RiCommonCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit, CommonCriteriaValidationInterface<ExtendedRiCommCrit> {
	// Non-reactive properties (not used in templates or UI state)
	gdtPrimaryList: string[];
	searchOnAssetType: string;
	customEditField: { assetName?: string; };
	riCommonCriteriaHistoryListGridContainer: string;
	riCommonCriteriaHistoryListGenericName: string;
	requiredToolsGridContainer: string;
	requiredToolsGenericName: string;
	oldMethod: string;
	oldClassification: string;
	critDate: Date | string;
	okExecute: string;
	aql: number;
	dateExpires: any;
	assetRecordType: string;
	reToolsEditRowIndex: any;
	retrievalMethods: { method: string; }[];
	customDataCalcGridContainer: string;
	numOfCurrentCustomRows: number;
	currentCustomGrid: any;
	customDataCalcGridInstance: any;
	newCustomRowData: CustomDataType;
	customDataCaptureView: any;
	htmlEditor: dxHtmlEditor;
	riCommonCriteriaHistoryListGridConfig: TipGridConfig<RiCommCritHist>;
	requiredToolsGridConfig: TipGridConfig<RiCritRequiredTools>;
	dmTemplateAttachmentSettings: TipAttachmentSettings;
	visibleAttachmentSettings: TipAttachmentSettings;
	instructionAttachSettings: TipAttachmentSettings;
	auditTextAttachSettings: TipAttachmentSettings;

	// MIGRATION: Converted reactive properties to signals
	// Component lifecycle flag
	readonly componentInitialized = signal<boolean>(false);

	// Boolean UI state flags
	readonly requiredToolsEdit = signal<boolean>(false);
	readonly requiredToolChanged = signal<boolean>(false);
	readonly isDataModified = signal<boolean>(false);
	readonly isToleranceTypeCustom = signal<boolean>(false);
	readonly dataLoading = signal<boolean>(false);
	readonly isScreenReadOnly = signal<boolean>(false);
	readonly measurementReqDisable = signal<boolean>(false);
	readonly toleranceControlDisable = signal<boolean>(false);
	readonly aqlDisable = signal<boolean>(false);
	readonly inspectionLevelDisable = signal<boolean>(false);
	readonly percentQtyDisable = signal<boolean>(false);
	readonly specMinDisable = signal<boolean>(false);
	readonly specMaxDisable = signal<boolean>(false);
	readonly bilateralToleranceDisable = signal<boolean>(false);
	readonly positiveToleranceDisable = signal<boolean>(false);
	readonly negativeToleranceDisable = signal<boolean>(false);
	readonly targetDisable = signal<boolean>(false);
	readonly searchOnAssetNumber = signal<boolean>(false);
	readonly searchOnAssetFamily = signal<boolean>(false);
	readonly editCustomDataRow = signal<boolean>(false);
	readonly expanded = signal<boolean>(false);
	readonly classCodeOrMethodToggling = signal<boolean>(false);

	// Array properties bound to templates
	readonly skillLevelElementArrayList = signal<GeneratedElementType[]>([]);
	readonly skillLevelList = signal<GInspSkillLevel[]>([]);
	readonly classCodeElementArrayList = signal<GeneratedElementType[]>([]);
	readonly classCodeList = signal<GClassCode[]>([]);
	readonly defectLocationList = signal<GDefectLocation[]>([]);
	readonly defectLocationElementArrayList = signal<GeneratedElementType[]>([]);
	readonly methodList = signal<GSamplePlans[]>([]);
	readonly methodElementArrayList = signal<GeneratedElementType[]>([]);
	readonly levelList = signal<GSampleLevels[]>([]);
	readonly levelElementArrayList = signal<any[]>([]);
	readonly aqlArrayList = signal<AqlType[]>([]);
	readonly riCommonCriteriaHistoryList = signal<RiCommCritHist[]>([]);
	readonly accountabilityValues = signal<{ label: string; value: string; }[]>([]);
	readonly customDataCalcGridData = signal<any>(null);

	// String properties used in UI
	readonly instructionMemoText = signal<string>('');
	readonly auditMemoText = signal<string>('');
	readonly methodDesc = signal<string>('');
	readonly classificationCodeDesc = signal<string>('');
	readonly skillLevelDesc = signal<string>('');
	readonly inspectionLevelDesc = signal<string>('');

	// Computed signal for tool button disable states
	readonly toolNumberBtnDisable = computed(() => {
		const selectedRow = this.domain.selectedListRow();
		const toolsRequired = selectedRow?.toolNumbersRequired === 'T';
		const editMode = this.requiredToolsEdit();
		const hasChanges = this.requiredToolChanged();

		return {
			add: !toolsRequired || editMode || hasChanges,
			delete: !toolsRequired || editMode || hasChanges || !selectedRow,
			save: !hasChanges,
			cancel: !hasChanges
		};
	});

	// Computed signal that tracks only the primary key to prevent infinite effect loops
	// when selectedListRow properties are updated
	private readonly selectedRowPk = computed(() => this.domain.selectedListRow()?.riCommCritPk ?? null);

	riCommonCritHistGridHelper: GridHelper;
	customDataCalcGridConfig: TipGridConfig<any>;

	// MIGRATION: Converted @ViewChild to viewChild() signals
	riCommonCritHistGrid = viewChild<GridComponent>('riCommonCritHistGrid');
	requiredToolsGrid = viewChild<GridComponent>('requiredToolsGrid');
	customDataCalcGrid = viewChild<GridComponent>('customDataCalcGrid');
	memoTextHtmlEditorComponent = viewChild<DxHtmlEditorComponent>('memoTextContainer');
	instructionsMemoHtmlEditorComponent = viewChild<DxHtmlEditorComponent>('instructionsMemoContainer');
	instructionAttachmentBar = viewChild<TipAttachmentBarComponent>('instructionAttachment');
	dmTemplateAttachmentBar = viewChild<TipAttachmentBarComponent>('dmTemplateAttachment');
	visibleAttachmentBar = viewChild<TipAttachmentBarComponent>('visibleAttachment');
	auditTrailAttachmentBar = viewChild<TipAttachmentBarComponent>('auditTrailAttachment');
	customDataCalcGridComponent = viewChild<GridComponent>('customDataCalcGrid');

	// MIGRATION: Hybrid pattern - Keep LazyLoadedChildHelper + add viewChild() signals
	assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
	assetNumberFindFormRef = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);

	assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
	assetFamilyFindFormRef = viewChild<AssetFamilyFindFormComponent>(AssetFamilyFindFormComponent);

	infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
	infoDrillDownRef = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

   	constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService,
		public riCommonCriteriaDetailService: RiCommonCriteriaDetailService, public riCommonCriteriaService: RiCommonCriteriaService, router: Router) {
			super("riCommonCriteriaDetail", domain, tipSharedService, riCommonCriteriaService, router);


			// MIGRATION: Connect viewChild() signals to LazyLoadedChildHelper using effect()
			effect(() => {
				const component = this.assetNumberFindFormRef();
				if (component) {
					this.assetNumberFindForm.componentSetter(component);
				}
			});

			effect(() => {
				const component = this.assetFamilyFindFormRef();
				if (component) {
					this.assetFamilyFindForm.componentSetter(component);
				}
			});

			effect(() => {
				const component = this.infoDrillDownRef();
				if (component) {
					this.infoDrillDown.componentSetter(component);
				}
			});

			// MIGRATION: Replace EventQueueService subscriptions with effect()
			// React to CREATE_NEW_CRIT event
			effect(() => {
				const inProcess = this.domain.recordCreationInProcess();
				const initialized = this.componentInitialized();
				if (inProcess && initialized) {
					// Wrap side effects in untracked() to prevent potential signal tracking issues
					untracked(() => {
						this.createNewCrit();
					});
				}
			});

			// React to CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED event
			effect(() => {
				const selectedRowPk = this.selectedRowPk();
				const recordModified = this.domain.recordModified();
				const initialized = this.componentInitialized();
				const recordCreationInProcess = this.domain.recordCreationInProcess();
				// Only react when record is not modified (saved/canceled) AND component is initialized
				// AND not creating a new record (to avoid double initialization)
				if (initialized && selectedRowPk && selectedRowPk !== 0 && !recordModified && !recordCreationInProcess) {
					// Wrap side effects in untracked() to prevent infinite loop
					untracked(() => {
						this.isDataModified.set(false);
						this.requiredToolChanged.set(false);
						this.emptyDescriptionFields();
						this.initAttachmentBars();
						this.loadDataOnScreen();
					});
				}
			});
    }
	ngOnInit(): void {
		super.onInit();
		this.userData = this.angularDataService.getUser().getUserData();
        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];

        this.searchOnAssetType = "assetNumber";

        this.requiredToolsEdit.set(false);
        this.requiredToolChanged.set(false);
        this.customEditField = {};
		// MIGRATION: Removed EventQueueService subscriptions - replaced with effect() in constructor

        if (!this.domain.recordCreationInProcess()) {
            this.domain.createNewDisable.set(false);
            this.domain.deleteDisable.set(false);
        }

        this.riCommonCriteriaHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.riCommonCriteriaHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.riCommonCriteriaHistoryList.set([]);

        this.requiredToolsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GENERIC_NAME;
        this.domain.requiredToolsList = [];
        this.isToleranceTypeCustom.set(false);
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
        this.initAttachmentBars();
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig();
        this.initializeCustomDataVariables();
        this.setEditorConfig();
        this.setAuditEditorConfig();
		this.loadDescriptionListsData().then( ()=>{
            this.isDataModified.set(false);
            this.loadDataOnScreen();
            // Mark component as fully initialized - enables effect() reactions
            this.componentInitialized.set(true);
        } );
	}

    initAttachmentBars(): void {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true,
            "excludeDocRev":       true
        };

        this.visibleAttachmentSettings = {
            "isViewOnly":             false,
            "moduleType":             "RI",
            "canInsertAttachment":    false,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "",
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG", "bmp" ],
            "insertFileOnly":         true
        };

        this.instructionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
        };

        this.auditTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
        };

        this.setupAttachBars( this.dmTemplateAttachmentSettings );
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.setupAttachBars( this.instructionAttachSettings );
        this.setupAttachBars( this.auditTextAttachSettings );
        this.domain.allAttachmentBarComponents = [
            this.dmTemplateAttachmentBar(),
            this.visibleAttachmentBar(),
            this.instructionAttachmentBar()
    ].filter(c => c != null);
        this.domain.instructionAttachmentBar = this.instructionAttachmentBar();
        this.domain.dmTemplateAttachmentBar = this.dmTemplateAttachmentBar();
        this.domain.visibleAttachmentBar = this.visibleAttachmentBar();
    }

    precisionDataChanged(): void {
        const selectedRow = this.domain.selectedListRow();
        if(selectedRow && selectedRow.minimumDecimalPrecision) {
            if(selectedRow.minimumDecimalPrecision < 1) {
                this.domain.selectedListRow.update(row => ({ ...row, minimumDecimalPrecision: 1 }));
            }
            if(selectedRow.minimumDecimalPrecision > 6) {
                this.domain.selectedListRow.update(row => ({ ...row, minimumDecimalPrecision: 6 }));
            }
            this.dataChanged();
        }
    }

    loadDataOnScreen(): void {
        this.dataLoading.set(true);
        this.isToleranceTypeCustom.set(false);
        this.accountabilityValues.set([
            { "label": "", "value": "" },
            { "label": "A - Acceptance Report", "value": "A" },
            { "label": "C - Characteristic", "value": "C" },
            { "label": "F - Functional Test", "value": "F" },
            { "label": "P - Product", "value": "P" }
        ]);
        const selectedRow = this.domain.selectedListRow();
        if ( selectedRow && selectedRow.critCode ) {
            this.oldMethod = selectedRow.planCode;
            this.oldClassification = selectedRow.classification;
            this.critDate = dateToFrmtDateYyyyMmDd( selectedRow.critDate );
            this.dmTemplateAttachmentSettings.attachmentGrp = selectedRow.attachmentGrpTemplate;
            this.dmTemplateAttachmentSettings.businessUnit = selectedRow.businessUnit;
            this.instructionAttachSettings.attachmentGrp = selectedRow.attachmentGrp;
            this.instructionAttachSettings.businessUnit = selectedRow.businessUnit;
            this.visibleAttachmentSettings.attachmentGrp = selectedRow.attachmentGrpViewable;
            this.visibleAttachmentSettings.businessUnit = selectedRow.businessUnit;
            this.classCodeChanged();
            this.skillLevelChanged();
            this.enableDisableMeasurmentReq();
            this.changeMeasurementReq();
            this.handleTolearenceTypeSelection();
            this.isToleranceTypeCustom.set(selectedRow.toleranceType == "C");
            this.methodChanged();
            if (!this.domain.recordCreationInProcess() || this.domain.isReactivatingRecord()) {
                if (selectedRow.instText && selectedRow.instText.trim() !== '') {
                    this.instructionMemoText.set(selectedRow.instText);
                } else if (!selectedRow.isInstTextRevised || selectedRow.isInstTextRevised == "F") {
                    this.loadInstructionMemoText();
                } else {
                    this.instructionMemoText.set(selectedRow.instText);
                }
            }
            this.getRequiredToolsGridList(selectedRow);
            this.handleRequiredToolChanged ();
        }
        if (!this.domain.recordCreationInProcess() || this.domain.isReactivatingRecord()) {
            this.manageScreenAccess();
            setTimeout( () => {
                this.dataLoading.set(false);
            }, 300 );
        } else {
            this.dataLoading.set(false);
            this.createNewCrit();
        }
    }

    manageScreenAccess(): void {
        this.isScreenReadOnly.set(false);
        const selectedRow = this.domain.selectedListRow();
        this.domain.saveDataDisable.set(this.domain.recordCreationInProcess() ? false : true);
        if ( !selectedRow || (this.domain.accessType != "E" || ( selectedRow && selectedRow.businessUnit != this.userData.businessUnit))) {
            this.isScreenReadOnly.set(true);
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly();
            this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly();
            this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly();
            this.domain.deleteDisable.set(true);
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable.set(true);
                this.domain.deleteDisable.set(true);
            }
        } else if (this.domain.recordCreationInProcess()) {
            this.domain.createNewDisable.set(true);
            this.domain.deleteDisable.set(true);
        }
    }

    measurementTypeChanged(): void {
        this.dataChanged();
        this.enableDisableMeasurmentReq();
        this.changeMeasurementReq();
        this.defaultPreloadDataCaptureInfo();
        this.domain.selectedListRow.update(row => ({ ...row, numberRowsPerPiece: null }));
    }

    enableDisableMeasurmentReq(): void {
        const selectedRow = this.domain.selectedListRow();
        if (selectedRow) {
            this.measurementReqDisable.set(selectedRow.measurementType == 'A');
            const measurementReq = selectedRow.measurementType == 'A' ? "F" : selectedRow.measurementReq;
            this.domain.selectedListRow.update(row => ({ ...row, measurementReq }));
        }
    }

    changeMeasurementReq(): void {
        const selectedRow = this.domain.selectedListRow();
        if (selectedRow) {
            if (selectedRow.measurementReq != "T" && selectedRow.allowAttributeSpecs != "T") {
                this.toleranceControlDisable.set(true);
                this.domain.selectedListRow.update(row => ({ ...row, machineCapable: 'F' }));
                this.resetMachineData(selectedRow);
            } else {
                this.toleranceControlDisable.set(false);
            }
        }
        this.dataChanged();
    }

    resetMachineData(rec: RiCommCrit): void {
        rec.machineDataTestName = null;
        rec.machineDataRetrievalMethod = "S";
        rec.machineDataDeviceId = null;
    }

    loadDescriptionListsData(): Promise<void>{
		return new Promise<void>( (resolve, reject) => {
			this.skillLevelElementArrayList.set([]);
			this.skillLevelList.set([]);
			this.classCodeElementArrayList.set([]);
			this.classCodeList.set([]);
			this.defectLocationList.set([]);
			this.defectLocationElementArrayList.set([]);
			this.methodList.set([]);
			this.methodElementArrayList.set([]);
			this.levelList.set([]);
			this.levelElementArrayList.set([]);
			this.riCommonCriteriaDetailService.getCommCritDescriptionListsData().subscribe( data =>{
				if ( data.message ) {
					this.warningMessage = data.message;
					this.showOkWarningMessage(this.warningMessage);
					reject();
				} else {
					this.classCodeList.set(data.classCodeList);
					this.skillLevelList.set(data.skillLevelList);
					this.defectLocationList.set(data.defectLocationList);
					this.methodList.set(data.methodList);
					this.levelList.set(data.inspectionLevelList);
					this.generateElementArrayFromObjects( this.classCodeList(), this.classCodeElementArrayList, "classification", "description" );
					this.generateElementArrayFromObjects( this.skillLevelList(), this.skillLevelElementArrayList, "skillLevel", "skillDesc" );
					this.generateElementArrayFromObjects( this.defectLocationList(), this.defectLocationElementArrayList, "defectLocation", "defectLocDesc" );
					this.generateElementArrayFromObjects( this.methodList(), this.methodElementArrayList, "planCode", "planName", false );
					const selectedRow = this.domain.selectedListRow();
					if (selectedRow && selectedRow.planCode) {
						this.dependentListPopulateDefault();
					}
					resolve();
				}
			} );
		})
    }

    isPlanCodeSpecial(): boolean {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return false;

        switch (selectedRow.planCode) {
            case "F":
                return true;
            case "%":
                return true;
            case "AUTO":
                return true;
            case "Z14":
                return true;
            case "1916":
                return true;
            default:
                return false;
        }
    }

    classCodeChanged(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        if ( selectedRow.planCode == "1916" ) {
            if ( selectedRow.classification && this.getFieldValue( "classCriticalityCode", selectedRow.classification, "classification", this.classCodeList() ) ) {
                this.classCodeOrMethodToggling.set(true);
                this.getAqlSampleListByPlanCode();
                this.enableDisableBasedOnPlanCode();
                this.dependentListPopulateDefault();
                this.oldClassification = selectedRow.classification;
                this.classCodeOrMethodToggling.set(false);
            } else {
                this.warningMessage = this.lang().CLASSCODE_REQUIRED_1916;
                this.showOkWarningMessage(this.warningMessage).then( ()=> {
					this.resetClassification();
				})
            }
        } else {
            this.oldClassification = selectedRow.classification;
        }
        this.dataChanged();
    }

    skillLevelChanged(): void {
        this.dataChanged();
    }

    methodChanged(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        if ( selectedRow.planCode == "1916" ) {
            if ( !selectedRow.classification || !this.getFieldValue( "classCriticalityCode", selectedRow.classification, "classification", this.classCodeList() ) ) {
                this.warningMessage = this.lang().CLASSCODE_REQUIRED_1916;
				this.showOkWarningMessage(this.warningMessage).then( ()=> {
					this.resetMethod();
				})
                return;
            } else {
                this.oldMethod = selectedRow.planCode;
            }
        } else {
            this.oldMethod = selectedRow.planCode;
        }
        this.classCodeOrMethodToggling.set(true);
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        this.classCodeOrMethodToggling.set(false);
        this.dataChanged();
    }

    resetClassification(): void {
        this.domain.selectedListRow.update(row => ({
            ...row,
            classification: this.oldClassification
        }));
    }

    resetMethod(): void {
        // TODO: Fix hlog usage - $log.info( "resetMethod: ", this.oldMethod );
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        this.domain.selectedListRow.update(row => ({
            ...row,
            planCode: this.oldMethod
        }));
        this.getAqlSampleListByPlanCode();
        if (selectedRow.planCode != '1916') {
            this.enableDisableBasedOnPlanCode();
        }
        this.dependentListPopulateDefault();
    }

    inspectLevelChanged(): void {
        // TODO: Fix hlog usage - $log.info( "inspectLevelChanged" );
        this.dataChanged();
    }

    dependentListPopulateDefault(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        let cls = selectedRow.classification;
        let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList() );
        let pcode = selectedRow.planCode;
        let tarr;
        switch ( pcode ) {
            case "1916": {
                let tempArray = this.classCodeList().filter( item => item.classCriticalityCode );
                this.generateElementArrayFromObjects( tempArray, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList().filter( item => item.planCode == "1916" );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName"  );

                if (!tarr.map(item => item.inspectionLevel).includes(selectedRow.inspectionLevel)) {
                    switch (level) {
                        case 'Minor':
                            if (this.classCodeOrMethodToggling()) {
                                this.domain.selectedListRow.update(row => ({
                                    ...row,
                                    inspectionLevel: this.domain.riSetup.initMinorSampLvl1916
                                }));
                            }
                            break;
                        case 'Major':
                            if (this.classCodeOrMethodToggling()) {
                                this.domain.selectedListRow.update(row => ({
                                    ...row,
                                    inspectionLevel: this.domain.riSetup.initMajorSampLvl1916
                                }));
                            }
                            break;
                        case 'Critical':
                            tarr = this.levelList().filter(item => item.inspectionLevel == "1916-VII");
                            this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
                            this.domain.selectedListRow.update(row => ({
                                ...row,
                                inspectionLevel: "1916-VII"
                            }));
                            break;
                        default:
                            break;
                    }
                } else if (level == 'Critical') {
                    tarr = this.levelList().filter(item => item.inspectionLevel == "1916-VII");
                    this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
                    this.domain.selectedListRow.update(row => ({
                        ...row,
                        inspectionLevel: "1916-VII"
                    }));
                }
                break;
            }
            case "Z14":
            default:
                this.generateElementArrayFromObjects( this.classCodeList(), this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList().filter( item => item.planCode == pcode || (!this.isPlanCodeSpecial() && !item.planCode) );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName" );
                break;
        }
    }

    enableDisableBasedOnPlanCode(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        this.aqlDisable.set(false);
        this.inspectionLevelDisable.set(false);
        if ( selectedRow.planCode == "%" || selectedRow.planCode == "F" ) {
            this.aqlDisable.set(true);
            this.inspectionLevelDisable.set(true);
            this.aql = null;
        } else if ( selectedRow.planCode == "Z14" ) {
            if ( this.domain.riSetup.lockoutZCritAql == "T" ) {
                this.aqlDisable.set(true);
            } else {
                this.aqlDisable.set(false);
            }

            if ( this.domain.riSetup.lockoutZCritInspLevel == "T" ) {
                this.inspectionLevelDisable.set(true);
            } else {
                this.inspectionLevelDisable.set(false);
            }
        } else if ( selectedRow.planCode == "1916" ) {
            if ( !selectedRow.classification || !this.getFieldValue( "classCriticalityCode", selectedRow.classification, "classification", this.classCodeList() ) ) {
                this.aqlDisable.set(true);
                this.inspectionLevelDisable.set(true);
            } else {
                let cls = selectedRow.classification;
                let level = this.getFieldValue("classCriticalityCode", cls, "classification", this.classCodeList());
                switch (level) {
                    case 'Minor':
                    case 'Major':
                    case 'Critical':
                        this.aqlDisable.set(true);
                        break;
                    default:
                        this.aqlDisable.set(false);
                        break;
                }
            }
        }

        if ( selectedRow.planCode == "%" || selectedRow.planCode == "F" ) {
            this.percentQtyDisable.set(false);
        } else {
            this.percentQtyDisable.set(true);
            this.domain.selectedListRow.update(row => ({
                ...row,
                percentQty: null
            }));
        }
    }

    defaultPreloadDataCaptureInfo(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        if ( selectedRow.measurementType == "A" ) {
            this.domain.selectedListRow.update(row => ({
                ...row,
                preloadQtyType: "1"
            }));
        } else if ( selectedRow.measurementType == "V" ) {
            this.domain.selectedListRow.update(row => ({
                ...row,
                preloadQtyType: "M"
            }));
        }
    }

    handleRequiredToolChanged(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        if ( selectedRow.toolNumbersRequired == "T" ) {
            if (!selectedRow.minimumNumberToolsRequired || selectedRow.minimumNumberToolsRequired < 1) {
                this.domain.selectedListRow.update(row => ({
                    ...row,
                    minimumNumberToolsRequired: 1
                }));
            }
            // toolNumberBtnDisable is now a computed signal, no need to set values
        } else {
            this.domain.selectedListRow.update(row => ({
                ...row,
                minimumNumberToolsRequired: 0
            }));
            // toolNumberBtnDisable is now a computed signal, no need to set values
        }
        this.dataChanged();
    }

    loadInstructionMemoText(): Promise<void> {
		return new Promise<void>((resolve) => {
			const selectedRow = this.domain.selectedListRow();
			if (!selectedRow) {
				resolve();
				return;
			}

			let memoTextReqDto: MemoRequestDTO = {
				"moduleType":   "RI",
				"rStatus":      "A",
				"mtsn":         selectedRow.instMtsn,
				"businessUnit": selectedRow.businessUnit,
                "useHistory":   this.domain.isReactivatingRecord() ? "T" : "F"
			};

			if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
				return this.riCommonCriteriaDetailService.getMemoText(memoTextReqDto)
					.subscribe(data => {
						if (data && data.memoHtml !== null && data.memoHtml !== "" && data.memoHtml !== undefined) {
							this.instructionMemoText.set(data.memoHtml);
							this.domain.selectedListRow.update(row => ({
								...row,
								instText: this.instructionMemoText()
							}));
						} else {
							this.instructionMemoText.set("");
						}
						resolve();
					});
			} else {
				this.instructionMemoText.set("");
				resolve();
			}
		})
    }

    getAqlSampleListByPlanCode(): Promise<void> {
		return new Promise<void>( (resolve, reject) => {
			const selectedRow = this.domain.selectedListRow();
			if ( selectedRow && selectedRow.planCode && selectedRow.businessUnit ) {
				let params = {
					"businessUnit": selectedRow.businessUnit,
					"planCode":     selectedRow.planCode
				};
				this.riCommonCriteriaDetailService.getAqlSampleList( params ).subscribe( data =>{
					if ( data.message ) {
						this.warningMessage = data.message;
						this.showOkWarningMessage(this.warningMessage);
						reject();
					} else {
						let initAqlArrayList = [];
						for (let item of data.aqlSampleList) {
							if (initAqlArrayList.indexOf(item.aql) == -1) {
								initAqlArrayList.push(item.aql);
							}
						}
						let index = 0;
						this.aqlArrayList.set([]);
						for (let item of initAqlArrayList) {
							this.aqlArrayList.update(arr => [...arr, {
								"aql":   item,
								"order": index++
							}]);
						}
						resolve();
					}
				} );
			} else {
				resolve();
			}
		})
    }

    generateElementArrayFromObjects( objectArrayToBeConverted: any, resultElementArrayList: any, fieldName?: string, fieldDesc?: string, includeBlank: boolean = true ): void {
        if ( objectArrayToBeConverted ) {
            if (fieldDesc) {
                let newArray: GeneratedElementType[] = [];
                if (includeBlank) {
                    newArray.push({ "value": '', "label": '' });
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    newArray.push( {
                        "value": objectArrayToBeConverted[i][fieldName],
                        "label": objectArrayToBeConverted[i][fieldName] + ' - ' + objectArrayToBeConverted[i][fieldDesc]
                    } );
                }
                newArray.sort((a: GeneratedElementType, b: GeneratedElementType) => (a.label > b.label) ? 1 : -1);
                resultElementArrayList.set(newArray);
            } else {
                let newArray: any[] = [];
                if (includeBlank) {
                    newArray.push( "" );
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    newArray.push( objectArrayToBeConverted[i][fieldName] );
                }
                newArray.sort();
                resultElementArrayList.set(newArray);
            }
        }
    }

    getFieldValue( fieldName: string, value: string, indexField: string, listOfObjects: GClassCode[] ) {
        let val = null;
        if ( listOfObjects && value ) {
            let row = listOfObjects.find( ( item ) => {
                return item[indexField] == value;
            } );
            if ( row ) {
                val = row[ fieldName ];
            }
        }
        // TODO: Fix hlog usage - $log.info( "getFieldValue: ", val );
        return val;
    }

    visibleAttachmentSaveEvent(attachmentGrp: number): void {
        this.domain.selectedListRow.update(row => ({
            ...row,
            attachmentGrpViewable: attachmentGrp,
            isVisibleAttachmentRevised: "T"
        }));
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent( attachmentGrp: number ): void {
        this.domain.selectedListRow.update(row => ({
            ...row,
            attachmentGrpTemplate: attachmentGrp,
            isDmAttachmentRevised: "T"
        }));
        this.dataChanged();
    }

    instAttachmentSaveEvent( attachmentGrp: number ): void {
        this.domain.selectedListRow.update(row => ({
            ...row,
            attachmentGrp: attachmentGrp,
            isInstAttachmentRevised: "T"
        }));
        this.dataChanged();
    }

    /**
     * Called when instruction text is modified in the HTML editor (valueChange event)
     * This is bound in the HTML template: (valueChange)="updateInstructionText($event)"
     */
    updateInstructionText(newText: string): void {
        if (this.dataLoading()) {
            this.instructionMemoText.set(newText);
            return;
        }

        this.instructionMemoText.set(newText);

        this.domain.selectedListRow.update(row => ({
            ...row,
            isInstTextRevised: 'T',
            instText: newText
        }));

        this.dataChanged();
    }

    instructionsModified(): void {
        this.domain.selectedListRow.update(row => ({
            ...row,
            isInstTextRevised: 'T',
            instText: this.instructionMemoText()
        }));
        this.dataChanged();
    }

    /**
     * Helper method to convert string 'T'/'F' to boolean for checkbox binding
     * Usage: [ngModel]="stringToBoolean(domain.selectedListRow()?.firstarticle)"
     */
    stringToBoolean(value: string | undefined | null): boolean {
        return value === 'T';
    }

    /**
     * Helper method to convert boolean to string 'T'/'F' for checkbox updates
     * Usage: (ngModelChange)="updateCheckboxField('firstarticle', $event)"
     */
    updateCheckboxField(field: string, value: boolean): void {
        this.domain.selectedListRow.update(row => ({ ...row, [field]: value ? 'T' : 'F' }));
        this.dataChanged();
    }

    dataChanged(): void {
        // Only mark as modified if NOT loading data (user-initiated change)
        if (!this.dataLoading() && !this.isScreenReadOnly()) {
            this.isDataModified.set(true);
            this.domain.recordModified.set(true);
            this.domain.saveDataDisable.set(false);
            this.domain.createNewDisable.set(true);
            this.domain.deleteDisable.set(true);
        }

        const selectedRow = this.domain.selectedListRow();
        if (this.isDataModified() && !this.isScreenReadOnly()) {
            this.domain.requiredToolsList = this.domain.requiredToolsList;
        }
    }

    preloadQtyTypeChanged(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        if (selectedRow.preloadQtyType != "S") {
            this.domain.selectedListRow.update(row => ({
                ...row,
                numberRowsPerPiece: null
            }));
        }
        this.dataChanged();
    }

    setDfltMachineDataTestName(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        if (isNullOrEmpty(selectedRow.machineDataTestName) && selectedRow.machineCapable == "T") {
            this.domain.selectedListRow.update(row => ({
                ...row,
                machineDataTestName: ( !isNullOrEmpty(selectedRow.critCode) ) ? 'RI - ' + selectedRow.critCode : ""
            }));
        } else if (selectedRow.machineCapable != "T") {
            this.resetMachineData(selectedRow);
        }
        this.dataChanged();
    }

    createNewCrit(): void {
        this.domain.recordCreationInProcess.set(true);
        this.setReactivationFlag(false);
        this.domain.deleteDisable.set(true);
        this.domain.createNewDisable.set(true);

        // Create new criteria object with all default values
        const newCrit: any = {
            measurementType: "A",
            planCode: this.domain.riSetup.sampMthdDflt ? this.domain.riSetup.sampMthdDflt : "",
            aql: this.domain.riSetup.aqlDflt ? this.domain.riSetup.aqlDflt : 0,
            inspectionLevel: this.domain.riSetup.inspLevelDflt ? this.domain.riSetup.inspLevelDflt : "",
            units2: this.domain.riSetup.defUnits ? this.domain.riSetup.defUnits : "",
            classification: "",
            firstarticle: "F",
            lotByLot: "F",
            rework: "F",
            engineering: "F",
            accountability: "C",
            preloadQtyType: "1",
            forceCompReplacementCount: 0,
            attachmentGrpViewable: 0,
            attachmentGrp: 0,
            attachmentGrpTemplate: 0,
            toolNumbersRequired: "F",
            minimumNumberToolsRequired: 0,
            allowAttributeSpecs: "F",
            requireRevision: "F",
            prvntIfPriorCritIncmp: "F",
            riCommCritPk: 0,
            measurementReq: "F",
            periodicInsp: "F",
            appliesToCertify: "F",
            businessUnit: this.userData.businessUnit,
            periodType: "N",
            critStatus: this.getCritStatusBasedOnParams(),
            toleranceType: "T",
            sourceInsp: "F",
            dateExpires: null,
            instText: "",
            machineCapable: "F",
            machineDataRetrievalMethod: "S",
            critDate: null
        };

        this.domain.selectedListRow.set(newCrit);

        this.instructionMemoText.set("");
        this.dateExpires = null;
        this.critDate = null;
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.dmTemplateAttachmentSettings.businessUnit = this.userData.businessUnit;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.instructionAttachSettings.businessUnit = this.userData.businessUnit;
        this.visibleAttachmentSettings.attachmentGrp = 0;
        this.visibleAttachmentSettings.businessUnit = this.userData.businessUnit;
        this.oldMethod = this.domain.riSetup.sampMthdDflt ? this.domain.riSetup.sampMthdDflt : "";
        this.oldClassification = null;
        this.domain.requiredToolsList = [];
        this.instructionMemoText.set("");
        this.emptyDescriptionFields();
        this.enableDisableMeasurmentReq();
        this.changeMeasurementReq();
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();

        const selectedRow = this.domain.selectedListRow();
        if ( selectedRow && selectedRow.planCode ) {
            this.getAqlSampleListByPlanCode();
            this.enableDisableBasedOnPlanCode();
            this.dependentListPopulateDefault();
        }
        this.manageScreenAccess();
        this.dataChanged();
        this.isToleranceTypeCustom.set(false);
    }

    getCritStatusBasedOnParams(): string {
        let critStatus = "";
        if ( this.domain.riSetup.reqCritApproval == "F" ) {
            critStatus = "A";
        } else {
            // if ( this.domain.riSetup.reqNewCritReadyAppr == "F" ) { // riSetup doesn't have reqNewCritReadyAppr field
            //     critStatus = "W";
            // } else {
            //     critStatus = "N";
            // }
            critStatus = "W";
        }

        return critStatus;
    }

    handleTolearenceTypeSelection(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        const toleranceType = selectedRow.toleranceType;
        if ( toleranceType == "T" ) {
            this.specMinDisable.set(true);
            this.specMaxDisable.set(true);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(false);
        } else if ( toleranceType == "D" ) {
            this.specMinDisable.set(true);
            this.specMaxDisable.set(true);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(true);
        } else if ( toleranceType == "B" ) {
            this.specMinDisable.set(true);
            this.specMaxDisable.set(true);
            this.bilateralToleranceDisable.set(false);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(false);
        } else if ( toleranceType == "U" ) {
            this.specMinDisable.set(true);
            this.specMaxDisable.set(true);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(false);
            this.negativeToleranceDisable.set(false);
            this.targetDisable.set(false);
        } else if ( toleranceType == "N" ) {
            this.specMinDisable.set(false);
            this.specMaxDisable.set(true);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(true);
        } else if ( toleranceType == "X" ) {
            this.specMinDisable.set(true);
            this.specMaxDisable.set(false);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(true);
        } else if ( toleranceType == "M" ) {
            this.specMinDisable.set(false);
            this.specMaxDisable.set(false);
            this.bilateralToleranceDisable.set(true);
            this.positiveToleranceDisable.set(true);
            this.negativeToleranceDisable.set(true);
            this.targetDisable.set(true);
        } else if (toleranceType == "C") {
            this.specMinDisable.set(false);
            this.specMaxDisable.set(false);
            this.bilateralToleranceDisable.set(false);
            this.positiveToleranceDisable.set(false);
            this.negativeToleranceDisable.set(false);
            this.targetDisable.set(false);
        }
        this.emptyCharecteristicFields();
        this.dataChanged();
    }

    calculateToleranceFieldValues(): void {
        if (!this.dataLoading()) {
            const selectedRow = this.domain.selectedListRow();
            if (!selectedRow) return;

            if (selectedRow.toleranceType == "B" && !isNullOrEmpty(selectedRow.target)
                && !isNullOrEmpty(selectedRow.bilateralTolerance)) {
                let specMin = (+selectedRow.target) - (+selectedRow.bilateralTolerance);
                let specMax = (+selectedRow.target) + (+selectedRow.bilateralTolerance);
                this.domain.selectedListRow.update(row => ({
                    ...row,
                    specMin: this.convertToDecimalPlaces(specMin),
                    specMax: this.convertToDecimalPlaces(specMax),
                    bilateralTolerance: this.convertToDecimalPlaces(selectedRow.bilateralTolerance),
                    target: this.convertToDecimalPlaces(selectedRow.target)
                }));
            }
            if (selectedRow.toleranceType == "U" && !isNullOrEmpty(selectedRow.target)) {
                let specMin = (+selectedRow.target) - (+selectedRow.negativeTolerance);
                let specMax = (+selectedRow.target) + (+selectedRow.positiveTolerance);
                this.domain.selectedListRow.update(row => ({
                    ...row,
                    specMin: this.convertToDecimalPlaces(specMin),
                    specMax: this.convertToDecimalPlaces(specMax),
                    negativeTolerance: this.convertToDecimalPlaces(selectedRow.negativeTolerance),
                    positiveTolerance: this.convertToDecimalPlaces(selectedRow.positiveTolerance),
                    target: this.convertToDecimalPlaces(selectedRow.target)
                }));
            }
            this.dataChanged();
        }
    }

    emptyCharecteristicFields(): void {
        if (!this.dataLoading()) {
            this.domain.selectedListRow.update(row => ({
                ...row,
                specMin: null,
                specMax: null,
                negativeTolerance: null,
                positiveTolerance: null,
                bilateralTolerance: null,
                target: null
            }));
        }
    }

    convertToDecimalPlaces(fieldValue: number): number {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return fieldValue;

        let precision: number = selectedRow.minimumDecimalPrecision ? selectedRow.minimumDecimalPrecision : 0;
        let newValue: number = fieldValue;
        if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision > 0) {
            let power = Math.pow(10, precision);
            newValue = Number( (Math.round(newValue * power) / power).toFixed(precision) );
        } else if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision == 0) {
            let power = Math.pow(10, 6);
            newValue = Number((Math.round(newValue * power) / power).toFixed(6));
        }
        return newValue;
    }

    listGetHistoryGridConfig(): TipGridConfig<RiCommCritHist> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riCommonCriteriaHistoryListGridContainer)//Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaService.getListGridColumns( this.lang() );
        gridConfig.height = 300;
        gridConfig.width = "100%";
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            const histGridComponent = this.riCommonCritHistGrid();
            if (!histGridComponent) return;

            let dataGrid = histGridComponent.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows([this.riCommonCriteriaHistoryList()[0]], false);
                let rowData = e.component.getSelectedRowsData()[0];
                if (rowData) {
                    this.loadAuditInstructionMemoText(rowData);
                }
            } else {
                this.loadAuditInstructionMemoText(selectedRows[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadAuditInstructionMemoText(e.data);
            }
        };
		gridConfig.stateStoring = this.riCommonCritHistGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riCommonCritHistGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    openRiCommonCriteriaHistory(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow || !selectedRow.riCommCritPk || selectedRow.riCommCritPk <= 0) return;

        let params: CriteriaBaseRequestDTO = {
            "critCode":     selectedRow.critCode,
            "businessUnit": selectedRow.businessUnit
        };
        this.riCommonCriteriaDetailService.getRiCommCritHistory(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.showOkWarningMessage(this.warningMessage);
            } else {
                showModal("#riCommonCriteriaAuditTrailModal");
                setTimeout(() => {
                    const histGridComponent = this.riCommonCritHistGrid();
                    if (!histGridComponent) return;

                    this.riCommonCritHistGridHelper = new GridHelper(this.angularDataService, this.riCommonCriteriaHistoryListGridContainer,
                        this.riCommonCriteriaHistoryListGenericName, histGridComponent.getGridInstance());
                    this.riCommonCriteriaHistoryListGridConfig = this.listGetHistoryGridConfig();
                    this.auditMemoText.set("");
                    this.riCommonCriteriaHistoryList.set([]);
                    if (data.riCommCritHistList) {
                        this.riCommonCriteriaHistoryList.set(data.riCommCritHistList);
                    }
                    histGridComponent.getGridInstance().refresh();
                    histGridComponent.getGridInstance().repaint();
                }, 10);
            }
        });
    }

    closeRiCommonCriteriaHistory(): void {
        const histGridComponent = this.riCommonCritHistGrid();
        if (histGridComponent) {
            histGridComponent.getGridInstance().hideColumnChooser();
        }
    }

    loadAuditInstructionMemoText (rowData): void {
        let memoTextReqDto = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         rowData.instMtsn,
            "businessUnit": rowData.businessUnit
        };

        // Create new settings object to trigger change detection
        this.auditTextAttachSettings = {
            ...this.auditTextAttachSettings,
            attachmentGrp: rowData.attachmentGrp,
            businessUnit: rowData.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            this.riCommonCriteriaDetailService.getMemoHistText( memoTextReqDto )
                .subscribe( data => {
                    this.auditMemoText.set(data.text);
                } );
        } else {
            this.auditMemoText.set("");
        }
    }

    emptyDescriptionFields(): void {
        this.methodDesc.set("");
        this.classificationCodeDesc.set("");
        this.skillLevelDesc.set("");
        this.inspectionLevelDesc.set("");
    }

    toggleSpcCriteria(): void {
		showModal('#commonCriteriaSpcCritModal')
    }

    createSpcCriteria(): void {
        this.domain.selectedListRow.update(row => ({
            ...row,
            spcCritSn: -1
        }));
        this.dataChanged();
    }

    handleAssetType(): void {
        if (this.searchOnAssetType == "assetNumber") {
            this.searchOnAssetNumber.set(true);
            this.searchOnAssetFamily.set(false);
        } else if (this.searchOnAssetType == "assetFamily") {
            this.searchOnAssetFamily.set(true);
            this.searchOnAssetNumber.set(false);
        }
    }

    requiredToolsListGridConfig(): TipGridConfig<RiCritRequiredTools> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.requiredToolsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaDetailService.getrequiredToolsGridColumns( this.lang() );
        gridConfig['editing'] = {
            "newRowPosition": 'last',
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.reToolsEditRowIndex = e.rowIndex;
                const selectedRow = this.domain.selectedListRow();
                if (!selectedRow || selectedRow.toolNumbersRequired === 'F') return;
                if (gridDoubleClick(e)) {
                    this.requiredToolsEdit.set(true);
                    this.customEditField.assetName = e.data.assetName;
                    e.component.editRow(e.rowIndex);
                    // toolNumberBtnDisable is now a computed signal
                }
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        gridConfig.height = 300;
		gridConfig.paging = {
			pageSize: 10
		}

        return gridConfig;
    }

    addNewRequiredTool(): void {
        this.requiredToolChanged.set(true);
        // toolNumberBtnDisable is now a computed signal
        this.customEditField.assetName = "";
        this.searchOnAssetType = "assetNumber";
        const requiredToolsGridComponent = this.requiredToolsGrid();
        if (!requiredToolsGridComponent) return;

        let datagrid = requiredToolsGridComponent.getGridInstance();
        datagrid.option('editing.newRowPosition', 'last');
        datagrid.addRow();
    }

    deleteRequiredTool(): void {
        this.requiredToolChanged.set(false);
        this.domain.requiredToolsList.splice(this.reToolsEditRowIndex, 1);
        // toolNumberBtnDisable is now a computed signal
        const selectedRow = this.domain.selectedListRow();
        if (selectedRow && selectedRow.minimumNumberToolsRequired > this.domain.requiredToolsList.length) {
            this.domain.selectedListRow.update(row => ({
                ...row,
                minimumNumberToolsRequired: this.domain.requiredToolsList.length
            }));
        }
        this.dataChanged();
    }

    saveRequiredToolRecord(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        if (!this.requiredToolsEdit()) {
            let NewRecord: { assetName?: string; assetType?: string; } = {};
            NewRecord.assetName = this.customEditField.assetName;
            NewRecord.assetType = this.assetRecordType;
            this.domain.requiredToolsList.push(lodash.cloneDeep(NewRecord));
            this.customEditField.assetName = '';
            this.assetRecordType = '';
            if (selectedRow.minimumNumberToolsRequired < this.domain.requiredToolsList.length) {
                this.domain.selectedListRow.update(row => ({
                    ...row,
                    minimumNumberToolsRequired: selectedRow.minimumNumberToolsRequired + 1
                }));
            }
        } else {
            this.requiredToolsEdit.set(false);
            this.domain.requiredToolsList[this.reToolsEditRowIndex].assetName = this.customEditField.assetName;
            this.domain.requiredToolsList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
        }

        this.cancelEdit();
        this.dataChanged();
    }

    cancelEdit(): void {
        const requiredToolsGridComponent = this.requiredToolsGrid();
        if (!requiredToolsGridComponent) return;

        let datagrid = requiredToolsGridComponent.getGridInstance();
        datagrid.cancelEditData();
        // toolNumberBtnDisable is now a computed signal
        this.requiredToolChanged.set(false);
    }

    disableCustomFunction(): boolean {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return true;

        return selectedRow.toleranceType == 'C' ? (this.isScreenReadOnly()  ? true : false) : true;
    }

    initializeCustomDataVariables(): void {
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
            },
            {
                "method": "Text"
            }
        ];
        this.customDataCalcGridData.set([]);
        this.customDataCalcGridContainer = "riCommonCritCustomDataGridContainer";
        this.editCustomDataRow.set(false);
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig();
        this.numOfCurrentCustomRows = this.customDataCalcGridData().length;
        this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData());
        this.domain.customDataEdited.set(false);
        this.domain.segmentRecord = {};
    }

    getCustomDataCalcGridConfig(): TipGridConfig<any> {
        let gridConfig =  GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer)
        gridConfig.columns = this.riCommonCriteriaDetailService.getCustomDataCalcGridColumns(this.lang(), this.retrievalMethods);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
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
		gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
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
        gridConfig['onRowUpdated'] = (e) => {
            this.editCustomDataRow.set(true);
        };

        return gridConfig;
    }

    addNewRowToCustomDataCalc(): void {
        this.newCustomRowData = {};
        var gridData = this.customDataCalcGridData();
        var highestIdentifier = 0;
        if (gridData && gridData.length > 0) {
            gridData.sort((a, b)=>{
                if (Number(a.identifier.substring(2)) < Number(b.identifier.substring(2))) {
                    return -1;
                }
                if (Number(a.identifier.substring(2)) > Number(b.identifier.substring(2))) {
                    return 1;
                }
                return 0;
            });
            highestIdentifier = gridData[gridData.length - 1].identifier.substring(2);
            this.customDataCalcGridData.update(data => {
                data[data.length - 1].finalChekbox = "F";
                data[data.length - 1].valueDesc = "";
                return [...data];
            });
        }
        highestIdentifier = Number(highestIdentifier) + 1;
        this.newCustomRowData.identifier = "CH" + highestIdentifier;
        this.newCustomRowData.displayOrder = highestIdentifier;
        this.newCustomRowData.finalChekbox = "T";
        this.newCustomRowData.retrievalMethod = "Formula";
        this.newCustomRowData.valueDesc = "Custom Data Calculation";
        this.editCustomDataRow.set(true);
        this.newCustomRowData.formula = "";
        this.newCustomRowData.testName = "";
        this.customDataCalcGridData.update(data => [...data, this.newCustomRowData]);
    }

    clickDelete(): void {
        let rowKeys = this.customDataCalcGridInstance.getSelectedRowKeys();
        if (rowKeys.length > 0) {
            let warningMessage = this.getVariMessage(this.lang().DELETE_RECORD_CONFIRM);
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        rowKeys.forEach( (row) => {
                            // TODO: Fix hlog usage - $log.info('clickDelete row', row);
                            const gridData = this.customDataCalcGridData();
                            let index = gridData.indexOf(row);
                            if (index == gridData.length - 1 && gridData.length > 1) {
                                this.customDataCalcGridData.update(data => {
                                    data[data.length - 2].finalChekbox = "T";
                                    data[data.length - 2].retrievalMethod = "Formula";
                                    data[data.length - 2].valueDesc = "Custom Data Calculation";
                                    data.splice(index, 1);
                                    return [...data];
                                });
                            } else {
                                this.customDataCalcGridData.update(data => {
                                    data.splice(index, 1);
                                    return [...data];
                                });
                            }
                            this.editCustomDataRow.set(true);
                        });
                    }
                });
        }
    }

    cancelCustomDataChanges(): void {
        this.customDataCalcGridData.set(lodash.cloneDeep(this.currentCustomGrid));
        this.editCustomDataRow.set(false);
    }

    loadCustomElements(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        this.editCustomDataRow.set(false);
        let params: CustomElementGetRequestDTO = {
            "moduleFk":   selectedRow.riCommCritPk,
            "moduleRev":  selectedRow.critRev,
            "moduleName": "RIC",
        };
        this.customDataCaptureView = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            if (this.domain.customDataEdited()) {
                showModal("#customDataCalcModal");
                return;
            }
            this.customDataCalcGridData.set([]);
            this.domain.segmentRecord = {};
            this.riCommonCriteriaDetailService.getAllCustomElements(params).subscribe(data => {
                showModal("#customDataCalcModal");
                let message = data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.customDataCaptureView = data.elements[0];
                        this.customDataCaptureView.id = this.customDataCaptureView.elementId; //! elementId or id?
                        //Convert String to JSON object
                        if (this.customDataCaptureView.attributes) {
                            let lData = JSON.parse(this.customDataCaptureView.attributes);
                            lData.tempNumMaxValue = lodash.cloneDeep(lData.numMaxValue);
                            lData.tempNumMinValue = lodash.cloneDeep(lData.numMinValue);
                            lData.numMaxValue = null;
                            lData.numMinValue = null;
                            for (let key in lData) {
                                this.customDataCaptureView[key] = lData[key];
                            }
                        }
                        if (this.customDataCaptureView.elementType === 'customDataCalculation') {
                            this.customDataCalcGridData.set(this.customDataCaptureView.customGrid ? this.customDataCaptureView.customGrid : []);
                            this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData());
                            this.domain.segmentRecord = this.customDataCaptureView;
                        }
                    } else {
                        this.createNewCustomElement();
                    }
                }
            });
        }
    }

    createNewCustomElement(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        this.domain.segmentRecord = {
            "guiElementsPk":      0,
            "businessUnit":       this.userData.businessUnit,
            "moduleName":         "RIC",
            "loginId":            this.userData.loginId,
            "elementType":        "customDataCalculation",
            "label":              'RI - ' + selectedRow.critCode,
            "isVisible":          true,
            "canDelete":          true,
            "mruCapable":         'F',
            "appliesToOperation": 'F',
            "appliesToAM":        'F',
            "appliesToDM":        'F',
            "appliesToGT":        'F',
            "appliesToSN":        'F',
            "appliesToCA":        'F',
            "appliesToNC":        'F',
            "appliesToCH":        'F',
            "appliesToRI":        'T',
            "appliesToIP":        'F',
            "appliesToSR":        'F',
            "dataCaptureLevel":   'O'
        };
    }

    saveCustomDataChanges(): void {
        //Attributes for custom data calculation
        const customDataCalcGridComp = this.customDataCalcGridComponent();
        if (!customDataCalcGridComp) return;

        let customDataCalcDataGrid = customDataCalcGridComp.getGridInstance();
        customDataCalcDataGrid.saveEditData().then(() => {
            let customAttributes: any = {};
            const gridData = this.customDataCalcGridData();
            if (gridData && gridData.length > 0) {
                let index = 0;
                for (; index < gridData.length ;) {
                    let row = gridData[index];
                    if (row.retrievalMethod == "Formula" && row.formula == "") {
                        let warningMessage = this.lang().A_FORMULA_IS_MISSING_ON_THE_CUSTOM_DATA_COLLECTION_RECORD;
                        warningMessage = warningMessage.replace("%1%", this.domain.segmentRecord.label);
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
						this.showOkWarningMessage(warningMessage);
                        return;
                    } else if ((row.retrievalMethod == "Static" || row.retrievalMethod == "Polling") && row.testName == "") {
                        let warningMessage = this.lang().PLEASE_ENTER_A_TEST_NAME_BEFORE_CONTINUING;
                        this.showOkWarningMessage(warningMessage).then(() => {
                            let rowIndex = customDataCalcDataGrid.getRowIndexByKey(row);
                            if (rowIndex != -1) {
                                customDataCalcDataGrid.editRow(rowIndex);
                                customDataCalcDataGrid.focus(customDataCalcDataGrid.getCellElement(rowIndex, 'testName'));
                            }
                        });
                        return;
                    } else {
                        index++;
                    }
                }
                customAttributes.customGrid = this.customDataCalcGridData();
            }

            this.domain.segmentRecord.attributes = JSON.stringify(customAttributes);
            this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData());
            this.editCustomDataRow.set(false);
            this.domain.saveDataDisable.set(false);
            this.domain.customDataEdited.set(true);
            this.isDataModified.set(true);
        });
    }
    
	showInfoDrilldownFrom(fieldData, caption, type): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownSn":    fieldData,
                "drilldownValue": "COM",
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }
    
    openSearchOnTypeFindForm(showOrHide: string): void {
        if (showOrHide == "hideOkay") {
            if (this.searchOnAssetType == "assetNumber") {
                this.assetNumberFindForm.loadComponent().then(element => {
                    element.showFindForm(false);
                });
            } else {
                this.assetFamilyFindForm.loadComponent().then(element => {
                    element.showFindForm(false);
                })
            }
            hideModal("#assetTypeModal");

        } else {
            if(showOrHide == 'show') {
                showModal("#assetTypeModal");
            } else {
                hideModal("#assetTypeModal");
            }
        }
    }

    assetNumberFindFormGridClickOK(row: AssetNumberFindFormResponseType): void {
        let selectedRows: GtMaster[] | GtTransUseInfoObj[] = row.selectedRows;
        if (selectedRows && selectedRows.length > 0) {
            if (this.domain.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolNum;
            }).length > 0) {
				this.showOkWarningMessage("THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS");
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolNum;
            this.assetRecordType = 'N';
            this.requiredToolChanged.set(true);
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows: GtToolFamilyResponseDTO[]): void {
        if (selectedRows && selectedRows.length > 0) {
            if (this.domain.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolFamily;
            }).length > 0) {
                this.showOkWarningMessage("THE_SELECTED_ASSET_FAMILY_ALREADY_EXISTS");
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolFamily;
            this.assetRecordType = 'F';
            this.requiredToolChanged.set(true);
        }
    }

    customModalClickOk(): void {
        if (this.editCustomDataRow()) {
			this.showOkWarningMessage('SAVE_DATA_WARNING');
        } else {
			hideModal('#customDataCalcModal');
        }
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.width = '100%';
        editorConfig.onContentReady = (e) => {
            let instance: dxHtmlEditor = e.component;
            this.htmlEditor = instance;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.instructionsModified();
                }
            });
            removeFontOnPasteFromHtml(quillInstance);
        };
        const instructionsMemoComp = this.instructionsMemoHtmlEditorComponent();
        if (instructionsMemoComp) {
            setHtmlConfigToComponent(instructionsMemoComp, editorConfig);
        }
    }

	setAuditEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        const memoTextComp = this.memoTextHtmlEditorComponent();
        if (memoTextComp) {
            setHtmlConfigToComponent(memoTextComp, editorConfig);
        }
    }

    changeExpand(): void {
        this.expanded.set(!this.expanded());
        if (this.expanded()) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '250px');
        }
    }

    testConnection(): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        if (this.lang().GET_REQUEST_URL_PREFIX && this.lang().GET_REQUEST_URL_PREFIX != null) {
            let url = this.lang().GET_REQUEST_URL_PREFIX;
            let params = {
                "deviceId":      selectedRow.machineDataDeviceId ? selectedRow.machineDataDeviceId : "",
                "testName":      selectedRow.machineDataTestName ? selectedRow.machineDataTestName : "",
                "orderNumber":   "",
                "operationCode": ""
            };
            this.riCommonCriteriaDetailService.getInspectMachineFuncResponse(url, params).then(data=>{
                if ((data as any).message) {
                    this.showOkWarningMessage(this.lang().CONNECTION_FAILED + "\n " + (data as any).message);
                } else {
                    this.showOkWarningMessage(this.lang().CONNECTION_SUCCESS);
                }
            }, () => {
                this.showOkWarningMessage(this.lang().CONNECTION_FAILED);
            });
        }
    }

    validateNumberValue(field: string): void {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return;

        switch (field) {
            case "specMin":
                if (selectedRow.specMin != null) {
                    this.domain.selectedListRow.update(row => ({
                        ...row,
                        specMin: Number(this.getValidFloatingNumber(selectedRow.specMin.toString()))
                    }));
                }
                break;
            case "specMax":
                if (selectedRow.specMax != null) {
                    this.domain.selectedListRow.update(row => ({
                        ...row,
                        specMax: Number(this.getValidFloatingNumber(selectedRow.specMax.toString()))
                    }));
                }
                break;
            case "target":
                if (selectedRow.target != null) {
                    this.domain.selectedListRow.update(row => ({
                        ...row,
                        target: Number(this.getValidFloatingNumber(selectedRow.target.toString()))
                    }));
                }
                break;
            case "positiveTolerance":
                if (selectedRow.positiveTolerance != null) {
                    this.domain.selectedListRow.update(row => ({
                        ...row,
                        positiveTolerance: Number(this.getValidFloatingNumber(selectedRow.positiveTolerance.toString()))
                    }));
                }
                break;
            case "negativeTolerance":
                if (selectedRow.negativeTolerance != null) {
                    this.domain.selectedListRow.update(row => ({
                        ...row,
                        negativeTolerance: Number(this.getValidFloatingNumber(selectedRow.negativeTolerance.toString()))
                    }));
                }
                break;
            case "bilateralTolerance":
                if (selectedRow.bilateralTolerance != null) {
                    this.domain.selectedListRow.update(row => ({
                        ...row,
                        bilateralTolerance: Number(this.getValidFloatingNumber(selectedRow.bilateralTolerance.toString()))
                    }));
                }
                break;
        }
        this.dataChanged();
    }

    getValidFloatingNumber(val: string): string {
        if (isNullOrEmpty(val)) {
            return val;
        } else if (val.startsWith('.') && val.length > 1) {
            return '0' + val;
        } else if (val == '.') {
            return '0' + val;
        } else {
            let numericValue = parseFloat(val);
            if (!isNaN(numericValue)) {
                return val;
            } else {
                while (val.length > 0) {
                    let tmp = parseFloat(val).toString();
                    if (tmp == val || (val[val.length - 1] == '.' && val.substr(0, val.length - 1) == tmp)) {
                        return val;
                    } else {
                        val = val.substr(0, val.length - 1);
                    }
                }
                return val;
            }
        }
    }

    onCritCodeFocusOut(): void {
        // Skip validation if canceling
        if (this.domain.isCanceling()) {
            return;
        }

        const selectedRow = this.domain.selectedListRow();
        if (selectedRow && !isNullOrEmptyString(selectedRow.critCode)) {
            this.validateAndUpdateCommonCriteria(this);
        }
    }

    getCriteriaDetails(): Promise<ExtendedRiCommCrit> {
        const selectedRow = this.domain.selectedListRow();
        if (!selectedRow) return Promise.resolve(null);

        return this.getCriteriaCodeDetails(selectedRow.critCode).then(data => {
            let record: ExtendedRiCommCrit = null;
            if(!listNullOrEmpty(data.riCommCritList)) {
                record = lodash.cloneDeep(data.riCommCritList[0]);
                record.isActiveRecord = true;
            } else if(!listNullOrEmpty(data.riCommCritHistList)) {
                record = lodash.cloneDeep(data.riCommCritHistList[0] as ExtendedRiCommCrit);
                record.isActiveRecord = false;
            }

            return record;
        });
    }

    overWriteDataWithHistory(historyData: ExtendedRiCommCrit): void {
        this.domain.selectedListRow.set(lodash.cloneDeep(historyData));
        this.loadDataOnScreen();
    }

    setReactivationFlag(flag: boolean): void {
        this.domain.isReactivatingRecord.set(flag);
    }

    isRecordActive(record: ExtendedRiCommCrit): boolean {
        return record.isActiveRecord;
    }

    /**
     * Helper method for template to update selectedListRow signal fields
     * Usage: (ngModelChange)="updateSelectedRowField('fieldName', $event)"
     */
    updateSelectedRowField(field: string, value: any): void {
        this.domain.selectedListRow.update(row => ({ ...row, [field]: value }));
        this.dataChanged();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {

        // Check for modal backdrops
        const backdrops = document.querySelectorAll('.modal-backdrop');

        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                if ((this.isDataModified() || this.requiredToolChanged()) && this.domain.recordModified()) {
                    this.showOkWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
            }
            break;
        }
        return true;
    }
}
