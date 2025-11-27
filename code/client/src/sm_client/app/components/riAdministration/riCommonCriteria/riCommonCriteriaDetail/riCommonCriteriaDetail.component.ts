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
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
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
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/GSamplePlans.model';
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
	gdtPrimaryList: string[];
	searchOnAssetType: string;
	requiredToolsEdit: boolean;
	requiredToolChanged: boolean;
	customEditField: { assetName?: string; };
	isDataModified: boolean;
	riCommonCriteriaHistoryListGridContainer: string;
	riCommonCriteriaHistoryListGenericName: string;
	requiredToolsGridContainer: string;
	requiredToolsGenericName: string;
	isToleranceTypeCustom: boolean;
	dataLoading: boolean;
	oldMethod: string;
	oldClassification: string;
	critDate: Date | string;
	instructionMemoText: string;
	isScreenReadOnly: boolean;
	measurementReqDisable: boolean;
	toleranceControlDisable: boolean;
	skillLevelElementArrayList: GeneratedElementType[];
	skillLevelList: GInspSkillLevel[];
	classCodeElementArrayList: GeneratedElementType[];
	classCodeList: GClassCode[];
	defectLocationList: GDefectLocation[];
	defectLocationElementArrayList: GeneratedElementType[];
	methodList: GSamplePlans[];
	methodElementArrayList: GeneratedElementType[];
	levelList: GSampleLevels[];
	levelElementArrayList;
	okExecute: string;
	aqlDisable: boolean;
	inspectionLevelDisable: boolean;
	percentQtyDisable: boolean;
	aql: number;
	aqlArrayList: AqlType[];
	dateExpires: any;
	specMinDisable: boolean;
	specMaxDisable: boolean;
	bilateralToleranceDisable: boolean;
	positiveToleranceDisable: boolean;
	negativeToleranceDisable: boolean;
	targetDisable: boolean;
	auditMemoText: string;
	methodDesc: string;
	classificationCodeDesc: string;
	skillLevelDesc: string;
	inspectionLevelDesc: string;
	assetRecordType: string;
	searchOnAssetNumber: boolean;
	searchOnAssetFamily: boolean;
	reToolsEditRowIndex: any;
	retrievalMethods: { method: string; }[];
	customDataCalcGridData: any;
	customDataCalcGridContainer: string;
	editCustomDataRow: boolean;
	numOfCurrentCustomRows: number;
	currentCustomGrid: any;
	customDataCalcGridInstance: any;
	newCustomRowData: CustomDataType;
	customDataCaptureView: any;
	htmlEditor: dxHtmlEditor;
	expanded: boolean;
	toolNumberBtnDisable: { add: boolean; delete: boolean; save: boolean; cancel: boolean; };
	riCommonCriteriaHistoryList: RiCommCritHist[];
	riCommonCriteriaHistoryListGridConfig: TipGridConfig<RiCommCritHist>;
	requiredToolsGridConfig: TipGridConfig<RiCritRequiredTools>;
	dmTemplateAttachmentSettings: TipAttachmentSettings;
	visibleAttachmentSettings: TipAttachmentSettings;
	instructionAttachSettings: TipAttachmentSettings;
	auditTextAttachSettings: TipAttachmentSettings;
	accountabilityValues: { label: string; value: string; }[];
    classCodeOrMethodToggling: boolean;

	riCommonCritHistGridHelper: GridHelper;
    @ViewChild('riCommonCritHistGrid') riCommonCritHistGrid: GridComponent;
    @ViewChild('requiredToolsGrid') requiredToolsGrid: GridComponent;
    @ViewChild('customDataCalcGrid') customDataCalcGrid: GridComponent;
	customDataCalcGridConfig: TipGridConfig<any>;	

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(element);
    }

    assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(element: AssetFamilyFindFormComponent) {
        this.assetFamilyFindForm.componentSetter(element);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    @ViewChild("memoTextContainer") memoTextHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("instructionsMemoContainer") instructionsMemoHtmlEditorComponent: DxHtmlEditorComponent;

    @ViewChild("instructionAttachment") instructionAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("dmTemplateAttachment") dmTemplateAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("visibleAttachment") visibleAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("auditTrailAttachment") auditTrailAttachmentBar: TipAttachmentBarComponent;
    @ViewChild('customDataCalcGrid') customDataCalcGridComponent: GridComponent;

   	constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService, 
		public riCommonCriteriaDetailService: RiCommonCriteriaDetailService, public riCommonCriteriaService: RiCommonCriteriaService, router: Router) {
			super("riCommonCriteriaDetail", domain, tipSharedService, riCommonCriteriaService, router);
      
    }
	ngOnInit(): void {
		super.onInit();
		this.userData = this.angularDataService.getUser().getUserData();
        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];

        this.searchOnAssetType = "assetNumber";

        this.requiredToolsEdit = false;
        this.requiredToolChanged = false;
        this.customEditField = {};
        this.toolNumberBtnDisable = {
            "add":    true,
            "delete": true,
            "save":   true,
            "cancel": true
        };
		this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
			this.vari = this.angularDataService.returnLanguage();
		} );
		this.subscribeToEventQueueService(this.domain, 'CREATE_NEW_CRIT', () =>{
            this.createNewCrit();
        } );

        this.subscribeToEventQueueService(this.domain,  'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.isDataModified = false;
            this.requiredToolChanged = false;
            this.emptyDescriptionFields();
            this.initAttachmentBars();
            this.loadDataOnScreen();
        } );

        if (!this.domain.recordCreationInProcess) {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
        }

        this.riCommonCriteriaHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.riCommonCriteriaHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.riCommonCriteriaHistoryList = [];
		
        this.requiredToolsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GENERIC_NAME;
        this.domain.requiredToolsList = [];
        this.isToleranceTypeCustom = false;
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
            this.isDataModified = false;
            this.loadDataOnScreen();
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
            this.dmTemplateAttachmentBar,
            this.visibleAttachmentBar,
            this.instructionAttachmentBar
    ];
        this.domain.instructionAttachmentBar = this.instructionAttachmentBar;
        this.domain.dmTemplateAttachmentBar = this.dmTemplateAttachmentBar;
        this.domain.visibleAttachmentBar = this.visibleAttachmentBar;
    }

    precisionDataChanged(): void {
        if(this.domain.selectedListRow.minimumDecimalPrecision) {
            if(this.domain.selectedListRow.minimumDecimalPrecision < 1) {
                this.domain.selectedListRow.minimumDecimalPrecision = 1;
            }
            if(this.domain.selectedListRow.minimumDecimalPrecision > 6) {
                this.domain.selectedListRow.minimumDecimalPrecision = 6;
            }
            this.dataChanged();
        }
    }

    loadDataOnScreen(): void {
        this.dataLoading = true;
        this.isToleranceTypeCustom = false;
        this.accountabilityValues = [
            { "label": "", "value": "" },
            { "label": "A - Acceptance Report", "value": "A" },
            { "label": "C - Characteristic", "value": "C" },
            { "label": "F - Functional Test", "value": "F" },
            { "label": "P - Product", "value": "P" }
        ];
        if ( this.domain.selectedListRow.critCode ) {
            this.oldMethod = this.domain.selectedListRow.planCode;
            this.oldClassification = this.domain.selectedListRow.classification;
            this.critDate = dateToFrmtDateYyyyMmDd( this.domain.selectedListRow.critDate );
            this.dmTemplateAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrpTemplate;
            this.dmTemplateAttachmentSettings.businessUnit = this.domain.selectedListRow.businessUnit;
            this.instructionAttachSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.instructionAttachSettings.businessUnit = this.domain.selectedListRow.businessUnit;
            this.visibleAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrpViewable;
            this.visibleAttachmentSettings.businessUnit = this.domain.selectedListRow.businessUnit;
            this.classCodeChanged();
            this.skillLevelChanged();
            this.enableDisableMeasurmentReq();
            this.changeMeasurementReq();
            this.handleTolearenceTypeSelection();
            this.isToleranceTypeCustom = this.domain.selectedListRow.toleranceType == "C";
            this.methodChanged();
            if (!this.domain.recordCreationInProcess || this.domain.isReactivatingRecord) {
                if (!this.domain.selectedListRow.isInstTextRevised || this.domain.selectedListRow.isInstTextRevised == "F") {
                    this.loadInstructionMemoText();
                } else {
                    this.instructionMemoText = this.domain.selectedListRow.instText;
                }
            }
            this.getRequiredToolsGridList(this.domain.selectedListRow);
            this.handleRequiredToolChanged ();
        }
        if (!this.domain.recordCreationInProcess || this.domain.isReactivatingRecord) {
            this.manageScreenAccess();
            setTimeout( () => {
                this.dataLoading = false;
            }, 300 );
        } else {
            this.dataLoading = false;
            this.createNewCrit();
        }
    }

    manageScreenAccess(): void {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        if ( !this.domain.selectedListRow || (this.domain.accessType != "E" || ( this.domain.selectedListRow && this.domain.selectedListRow.businessUnit != this.userData.businessUnit))) {
            this.isScreenReadOnly = true;
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
            this.domain.deleteDisable = true;
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            }
        } else if (this.domain.recordCreationInProcess) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    measurementTypeChanged(): void {
        this.dataChanged();
        this.enableDisableMeasurmentReq();
        this.defaultPreloadDataCaptureInfo();
        this.domain.selectedListRow.numberRowsPerPiece = null;
    }

    enableDisableMeasurmentReq(): void {
        this.measurementReqDisable = this.domain.selectedListRow.measurementType == 'A';
        this.domain.selectedListRow.measurementReq = this.domain.selectedListRow.measurementType == 'A' ? "F" : this.domain.selectedListRow.measurementReq;
    }

    changeMeasurementReq(): void {
        if (this.domain.selectedListRow.measurementReq != "T" && this.domain.selectedListRow.allowAttributeSpecs != "T") {
            this.toleranceControlDisable = true;
            this.domain.selectedListRow.machineCapable = 'F';
            this.resetMachineData(this.domain.selectedListRow);
        } else {
            this.toleranceControlDisable = false;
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
			this.skillLevelElementArrayList = [];
			this.skillLevelList = [];
			this.classCodeElementArrayList = [];
			this.classCodeList = [];
			this.defectLocationList = [];
			this.defectLocationElementArrayList = [];
			this.methodList = [];
			this.methodElementArrayList = [];
			this.levelList = [];
			this.levelElementArrayList = [];
			this.riCommonCriteriaDetailService.getCommCritDescriptionListsData().subscribe( data =>{
				if ( data.message ) {
					this.warningMessage = data.message;
					this.showOkWarningMessage(this.warningMessage);
					reject();
				} else {
					this.classCodeList = data.classCodeList;
					this.skillLevelList = data.skillLevelList;
					this.defectLocationList = data.defectLocationList;
					this.methodList = data.methodList;
					this.levelList = data.inspectionLevelList;
					this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification", "description" );
					this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel", "skillDesc" );
					this.generateElementArrayFromObjects( this.defectLocationList, this.defectLocationElementArrayList, "defectLocation", "defectLocDesc" );
					this.generateElementArrayFromObjects( this.methodList, this.methodElementArrayList, "planCode", "planName", false );
					if (this.domain.selectedListRow && this.domain.selectedListRow.planCode) {
						this.dependentListPopulateDefault();
					}
					resolve();
				}
			} );
		})
    }

    isPlanCodeSpecial(): boolean {
        switch (this.domain.selectedListRow.planCode) {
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
        if ( this.domain.selectedListRow.planCode == "1916" ) {
            if ( this.domain.selectedListRow.classification && this.getFieldValue( "classCriticalityCode", this.domain.selectedListRow.classification, "classification", this.classCodeList ) ) {
                this.classCodeOrMethodToggling = true;
                this.getAqlSampleListByPlanCode();
                this.enableDisableBasedOnPlanCode();
                this.dependentListPopulateDefault();
                this.oldClassification = this.domain.selectedListRow.classification;
                this.classCodeOrMethodToggling = false;
            } else {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.showOkWarningMessage(this.warningMessage).then( ()=> {
					this.resetClassification();
				})
            }
        } else {
            this.oldClassification = this.domain.selectedListRow.classification;
        }
        this.dataChanged();
    }

    skillLevelChanged(): void {
        this.dataChanged();
    }

    methodChanged(): void {
        if ( this.domain.selectedListRow.planCode == "1916" ) {
            if ( !this.domain.selectedListRow.classification || !this.getFieldValue( "classCriticalityCode", this.domain.selectedListRow.classification, "classification", this.classCodeList ) ) {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
				this.showOkWarningMessage(this.warningMessage).then( ()=> {
					this.resetMethod();
				})
                return;
            } else {
                this.oldMethod = this.domain.selectedListRow.planCode;
            }
        } else {
            this.oldMethod = this.domain.selectedListRow.planCode;
        }
        this.classCodeOrMethodToggling = true;
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        this.classCodeOrMethodToggling = false;
        this.dataChanged();
    }

    resetClassification(): void {
        this.domain.selectedListRow.classification = this.oldClassification;
    }

    resetMethod(): void {
        // TODO: Fix hlog usage - $log.info( "resetMethod: ", this.oldMethod );
        this.domain.selectedListRow.planCode = this.oldMethod;
        this.getAqlSampleListByPlanCode();
        if (this.domain.selectedListRow.planCode != '1916') {
            this.enableDisableBasedOnPlanCode();
        }
        this.dependentListPopulateDefault();
    }

    inspectLevelChanged(): void {
        // TODO: Fix hlog usage - $log.info( "inspectLevelChanged" );
        this.dataChanged();
    }

    dependentListPopulateDefault(): void {
        let cls = this.domain.selectedListRow.classification;
        let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
        let pcode = this.domain.selectedListRow.planCode;
        let tarr;
        switch ( pcode ) {
            case "1916": {
                let tempArray = this.classCodeList.filter( item => item.classCriticalityCode );
                this.generateElementArrayFromObjects( tempArray, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList.filter( item => item.planCode == "1916" );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName"  );

                if (!tarr.map(item => item.inspectionLevel).includes(this.domain.selectedListRow.inspectionLevel)) {
                    switch (level) {
                        case 'Minor':
                            if (this.classCodeOrMethodToggling) {
                                this.domain.selectedListRow.inspectionLevel = this.domain.riSetup.initMinorSampLvl1916;
                            }
                            break;
                        case 'Major':
                            if (this.classCodeOrMethodToggling) {
                                this.domain.selectedListRow.inspectionLevel = this.domain.riSetup.initMajorSampLvl1916;
                            }
                            break;
                        case 'Critical':
                            tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                            this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
                            this.domain.selectedListRow.inspectionLevel = "1916-VII";
                            break;
                        default:
                            break;
                    }
                } else if (level == 'Critical') {
                    tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                    this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
                    this.domain.selectedListRow.inspectionLevel = "1916-VII";
                }
                break;
            }
            case "Z14":
            default:
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList.filter( item => item.planCode == pcode || (!this.isPlanCodeSpecial() && !item.planCode) );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName" );
                break;
        }
    }

    enableDisableBasedOnPlanCode(): void {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        if ( this.domain.selectedListRow.planCode == "%" || this.domain.selectedListRow.planCode == "F" ) {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
            this.aql = null;
        } else if ( this.domain.selectedListRow.planCode == "Z14" ) {
            if ( this.domain.riSetup.lockoutZCritAql == "T" ) {
                this.aqlDisable = true;
            } else {
                this.aqlDisable = false;
            }

            if ( this.domain.riSetup.lockoutZCritInspLevel == "T" ) {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
        } else if ( this.domain.selectedListRow.planCode == "1916" ) {
            if ( !this.domain.selectedListRow.classification || !this.getFieldValue( "classCriticalityCode", this.domain.selectedListRow.classification, "classification", this.classCodeList ) ) {
                this.aqlDisable = true;
                this.inspectionLevelDisable = true;
            } else {
                let cls = this.domain.selectedListRow.classification;
                let level = this.getFieldValue("classCriticalityCode", cls, "classification", this.classCodeList);
                switch (level) {
                    case 'Minor':
                    case 'Major':
                    case 'Critical':
                        this.aqlDisable = true;
                        break;
                    default:
                        this.aqlDisable = false;
                        break;
                }
            }
        }

        if ( this.domain.selectedListRow.planCode == "%" || this.domain.selectedListRow.planCode == "F" ) {
            this.percentQtyDisable = false;
        } else {
            this.percentQtyDisable = true;
            this.domain.selectedListRow.percentQty = null;
        }
    }

    defaultPreloadDataCaptureInfo(): void {
        if ( this.domain.selectedListRow.measurementType == "A" ) {
            this.domain.selectedListRow.preloadQtyType = "1";
        } else if ( this.domain.selectedListRow.measurementType == "V" ) {
            this.domain.selectedListRow.preloadQtyType = "M";
        }
    }

    handleRequiredToolChanged(): void {
        if ( this.domain.selectedListRow.toolNumbersRequired == "T" ) {
            if (!this.domain.selectedListRow.minimumNumberToolsRequired || this.domain.selectedListRow.minimumNumberToolsRequired < 1) {
                this.domain.selectedListRow.minimumNumberToolsRequired = 1;
            }
            this.toolNumberBtnDisable.add = false;
            this.toolNumberBtnDisable.delete = false;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        } else {
            this.domain.selectedListRow.minimumNumberToolsRequired = 0;
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        }
        this.dataChanged();
    }

    loadInstructionMemoText(): Promise<void> {
		return new Promise<void>((resolve) => {
			let memoTextReqDto: MemoRequestDTO = {
				"moduleType":   "RI",
				"rStatus":      "A",
				"mtsn":         this.domain.selectedListRow.instMtsn,
				"businessUnit": this.domain.selectedListRow.businessUnit,
                "useHistory":   this.domain.isReactivatingRecord ? "T" : "F"
			};
	
			if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
				return this.riCommonCriteriaDetailService.getMemoText(memoTextReqDto)
					.subscribe(data => {
						if (data && data.memoHtml !== null && data.memoHtml !== "") {
							this.instructionMemoText = data.memoHtml;
							this.dataLoading = true;
							this.domain.selectedListRow.instText = this.instructionMemoText;
						} else {
							this.instructionMemoText = "";
						}
						this.dataLoading = false;
						resolve();
					});
			} else {
				this.instructionMemoText = "";
				resolve();
			}
		})
    }

    getAqlSampleListByPlanCode(): Promise<void> {
		return new Promise<void>( (resolve, reject) => {
			if ( this.domain.selectedListRow && this.domain.selectedListRow.planCode && this.domain.selectedListRow.businessUnit ) {
				let params = {
					"businessUnit": this.domain.selectedListRow.businessUnit,
					"planCode":     this.domain.selectedListRow.planCode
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
						this.aqlArrayList = [];
						for (let item of initAqlArrayList) {
							this.aqlArrayList.push({
								"aql":   item,
								"order": index++
							});
						}
						resolve();
					}
				} );
			}
		})
    }

    generateElementArrayFromObjects( objectArrayToBeConverted: any, resultElementArrayList: any, fieldName?: string, fieldDesc?: string, includeBlank: boolean = true ): void {
        if ( objectArrayToBeConverted ) {
            if (fieldDesc) {
                resultElementArrayList.length = 0;
                if (includeBlank) {
                    resultElementArrayList.push({ "value": '', "label": '' });
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    resultElementArrayList.push( {
                        "value": objectArrayToBeConverted[i][fieldName],
                        "label": objectArrayToBeConverted[i][fieldName] + ' - ' + objectArrayToBeConverted[i][fieldDesc]
                    } );
                }
                resultElementArrayList.sort((a: GeneratedElementType, b: GeneratedElementType) => (a.label > b.label) ? 1 : -1);
            } else {
                resultElementArrayList.length = 0;
                if (includeBlank) {
                    resultElementArrayList.push( "" );
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
                }
                resultElementArrayList.sort();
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
        this.domain.selectedListRow.attachmentGrpViewable = attachmentGrp;
        this.domain.selectedListRow.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent( attachmentGrp: number ): void {
        this.domain.selectedListRow.attachmentGrpTemplate = attachmentGrp;
        this.domain.selectedListRow.isDmAttachmentRevised = "T";
        this.dataChanged();
    }

    instAttachmentSaveEvent( attachmentGrp: number ): void {
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.domain.selectedListRow.isInstAttachmentRevised = "T";
        this.dataChanged();
    }

    instructionsModified(): void {
        this.domain.selectedListRow.isInstTextRevised = 'T';
        this.domain.selectedListRow.instText = this.instructionMemoText;
        this.dataChanged();
    }

    dataChanged(): void {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.domain.recordModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }

        if ( this.domain.selectedListRow && this.isDataModified && !this.isScreenReadOnly) {
            this.domain.requiredToolsList = this.domain.requiredToolsList;
        }
    }

    preloadQtyTypeChanged(): void {
        if (this.domain.selectedListRow.preloadQtyType != "S") {
            this.domain.selectedListRow.numberRowsPerPiece = null;
        }
        this.dataChanged();
    }

    setDfltMachineDataTestName(): void {
        if (this.domain.selectedListRow && isNullOrEmpty(this.domain.selectedListRow.machineDataTestName) && this.domain.selectedListRow.machineCapable == "T") {
            this.domain.selectedListRow.machineDataTestName = ( !isNullOrEmpty(this.domain.selectedListRow.critCode) ) ? 'RI - ' + this.domain.selectedListRow.critCode : "";
        } else if (this.domain.selectedListRow && this.domain.selectedListRow.machineCapable != "T") {
            this.resetMachineData(this.domain.selectedListRow);
        }
        this.dataChanged();
    }

    createNewCrit(): void {
        this.domain.recordCreationInProcess = true;
        this.setReactivationFlag(false);
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.selectedListRow = {};
        this.domain.selectedListRow.measurementType = "A";
        this.domain.selectedListRow.planCode = this.domain.riSetup.sampMthdDflt ? this.domain.riSetup.sampMthdDflt : "";
        this.domain.selectedListRow.aql = this.domain.riSetup.aqlDflt ? this.domain.riSetup.aqlDflt : 0; 
        this.domain.selectedListRow.inspectionLevel = this.domain.riSetup.inspLevelDflt ? this.domain.riSetup.inspLevelDflt : "";
        this.domain.selectedListRow.units2 = this.domain.riSetup.defUnits ? this.domain.riSetup.defUnits : "";
        // this.domain.selectedListRow.classification = this.domain.riSetup.dfltClassification ? this.domain.riSetup.dfltClassification : ""; // riSetup doesn't have dfltClassification field
        this.domain.selectedListRow.classification = "";
        this.domain.selectedListRow.firstarticle = "F";
        this.domain.selectedListRow.lotByLot =  "F";
        this.domain.selectedListRow.rework =  "F";
        this.domain.selectedListRow.engineering = "F";
        this.domain.selectedListRow.accountability = 'P';
        this.domain.selectedListRow.preloadQtyType = "1";
        this.domain.selectedListRow.forceCompReplacementCount = 0;
        this.domain.selectedListRow.attachmentGrpViewable = 0;
        this.domain.selectedListRow.attachmentGrp = 0;
        this.domain.selectedListRow.attachmentGrpTemplate = 0;
        this.domain.selectedListRow.toolNumbersRequired = "F";
        this.domain.selectedListRow.minimumNumberToolsRequired = 0;
        this.domain.selectedListRow.allowAttributeSpecs = "F";
        this.domain.selectedListRow.requireRevision = "F";
        this.domain.selectedListRow.prvntIfPriorCritIncmp = "F";
        this.domain.selectedListRow.riCommCritPk = 0;
        this.domain.selectedListRow.measurementReq = "F";
        this.domain.selectedListRow.periodicInsp = "F";
        this.domain.selectedListRow.appliesToCertify = "F";
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedListRow.periodType = "N";
        this.domain.selectedListRow.accountability = "C";
        this.domain.selectedListRow.critStatus = this.getCritStatusBasedOnParams();
        this.domain.selectedListRow.toleranceType = "T";
        this.domain.selectedListRow.sourceInsp = "F";
        this.domain.selectedListRow.dateExpires = null;
        this.domain.selectedListRow.instText = "";
        this.domain.selectedListRow.machineCapable = "F";
        this.domain.selectedListRow.machineDataRetrievalMethod = "S";
        this.instructionMemoText = "";
        this.dateExpires = null;
        this.domain.selectedListRow.critDate = null;
        this.critDate = null;
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.dmTemplateAttachmentSettings.businessUnit = this.userData.businessUnit;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.instructionAttachSettings.businessUnit = this.userData.businessUnit;
        this.visibleAttachmentSettings.attachmentGrp = 0;
        this.visibleAttachmentSettings.businessUnit = this.userData.businessUnit;
        this.domain.selectedListRow.attachmentGrpTemplate = 0;
        this.domain.selectedListRow.attachmentGrp = 0;
        this.domain.selectedListRow.attachmentGrpViewable = 0;
        this.oldMethod = this.domain.riSetup.sampMthdDflt ? this.domain.riSetup.sampMthdDflt : "";
        this.oldClassification = null;
        this.domain.requiredToolsList = [];
        this.domain.requiredToolsList = [];
        this.instructionMemoText = "";
        this.emptyDescriptionFields();
        this.enableDisableMeasurmentReq();
        this.changeMeasurementReq();
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();
        if ( this.domain.selectedListRow.planCode ) {
            this.getAqlSampleListByPlanCode();
            this.enableDisableBasedOnPlanCode();
            this.dependentListPopulateDefault();
        }
        this.manageScreenAccess();
        this.dataChanged();
        this.isToleranceTypeCustom = false;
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
        if ( this.domain.selectedListRow.toleranceType == "T" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if ( this.domain.selectedListRow.toleranceType == "D" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.domain.selectedListRow.toleranceType == "B" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if ( this.domain.selectedListRow.toleranceType == "U" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
        } else if ( this.domain.selectedListRow.toleranceType == "N" ) {
            this.specMinDisable = false;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.domain.selectedListRow.toleranceType == "X" ) {
            this.specMinDisable = true;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.domain.selectedListRow.toleranceType == "M" ) {
            this.specMinDisable = false;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if (this.domain.selectedListRow.toleranceType == "C") {
            this.specMinDisable = false;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
        }
        this.emptyCharecteristicFields();
        this.dataChanged();
    }

    calculateToleranceFieldValues(): void {
        if (!this.dataLoading) {
            if (this.domain.selectedListRow.toleranceType == "B" && !isNullOrEmpty(this.domain.selectedListRow.target)
                && !isNullOrEmpty(this.domain.selectedListRow.bilateralTolerance)) {
                this.domain.selectedListRow.specMin = (+this.domain.selectedListRow.target) - (+this.domain.selectedListRow.bilateralTolerance);
                this.domain.selectedListRow.specMax = (+this.domain.selectedListRow.target) + (+this.domain.selectedListRow.bilateralTolerance);
                this.domain.selectedListRow.specMin = this.convertToDecimalPlaces(this.domain.selectedListRow.specMin);
                this.domain.selectedListRow.specMax = this.convertToDecimalPlaces(this.domain.selectedListRow.specMax);
                this.domain.selectedListRow.bilateralTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.bilateralTolerance);
                this.domain.selectedListRow.bilateralTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.bilateralTolerance);
                this.domain.selectedListRow.target = this.convertToDecimalPlaces(this.domain.selectedListRow.target);
            }
            if (this.domain.selectedListRow.toleranceType == "U" && !isNullOrEmpty(this.domain.selectedListRow.target)) {
                this.domain.selectedListRow.specMin = (+this.domain.selectedListRow.target) - (+this.domain.selectedListRow.negativeTolerance);
                this.domain.selectedListRow.specMax = (+this.domain.selectedListRow.target) + (+this.domain.selectedListRow.positiveTolerance);
                this.domain.selectedListRow.specMin = this.convertToDecimalPlaces(this.domain.selectedListRow.specMin);
                this.domain.selectedListRow.specMax = this.convertToDecimalPlaces(this.domain.selectedListRow.specMax);
                this.domain.selectedListRow.negativeTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.negativeTolerance);
                this.domain.selectedListRow.positiveTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.positiveTolerance);
                this.domain.selectedListRow.target = this.convertToDecimalPlaces(this.domain.selectedListRow.target);
            }
            this.dataChanged();
        }
    }

    emptyCharecteristicFields(): void {
        if (!this.dataLoading) {
            this.domain.selectedListRow.specMin = null;
            this.domain.selectedListRow.specMax = null;
            this.domain.selectedListRow.negativeTolerance = null;
            this.domain.selectedListRow.positiveTolerance = null;
            this.domain.selectedListRow.bilateralTolerance = null;
            this.domain.selectedListRow.target = null;
        }
    }

    convertToDecimalPlaces(fieldValue: number): number {
        let precision: number = this.domain.selectedListRow.minimumDecimalPrecision ? this.domain.selectedListRow.minimumDecimalPrecision : 0;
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
        gridConfig.columns = this.riCommonCriteriaService.getListGridColumns( this.vari[0] );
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
            let dataGrid = this.riCommonCritHistGrid.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows([this.riCommonCriteriaHistoryList[0]], false);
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
        if (this.domain.selectedListRow && this.domain.selectedListRow.riCommCritPk > 0) {
            let params: CriteriaBaseRequestDTO = {
                "critCode":     this.domain.selectedListRow.critCode,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            this.riCommonCriteriaDetailService.getRiCommCritHistory(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
					this.showOkWarningMessage(this.warningMessage);
                } else {
					showModal("#riCommonCriteriaAuditTrailModal");
                    setTimeout(() => {
                        this.riCommonCritHistGridHelper = new GridHelper(this.angularDataService, this.riCommonCriteriaHistoryListGridContainer, 
                            this.riCommonCriteriaHistoryListGenericName, this.riCommonCritHistGrid.getGridInstance());
                        this.riCommonCriteriaHistoryListGridConfig = this.listGetHistoryGridConfig();
                        this.auditMemoText = "";
                        this.riCommonCriteriaHistoryList = [];
                        if (data.riCommCritHistList) {
                            this.riCommonCriteriaHistoryList = data.riCommCritHistList;
                        }
                        this.riCommonCritHistGrid.getGridInstance().refresh();
                        this.riCommonCritHistGrid.getGridInstance().repaint();
                    }, 10);
                }
            });
        }
    }

    closeRiCommonCriteriaHistory(): void {
        this.riCommonCritHistGrid.getGridInstance().hideColumnChooser();
    }

    loadAuditInstructionMemoText (rowData): void {
        let memoTextReqDto = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         rowData.instMtsn,
            "businessUnit": rowData.businessUnit
        };
        this.auditTextAttachSettings.attachmentGrp = rowData.attachmentGrp;
        this.auditTextAttachSettings.businessUnit = rowData.businessUnit;
        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            this.riCommonCriteriaDetailService.getMemoHistText( memoTextReqDto )
                .subscribe( data => {
                    this.auditMemoText = data.text;
                } );
        } else {
            this.auditMemoText = "";
        }
    }

    emptyDescriptionFields(): void {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    toggleSpcCriteria(): void {
		showModal('#commonCriteriaSpcCritModal')
    }

    createSpcCriteria(): void {
        this.domain.selectedListRow.spcCritSn = -1;
        this.dataChanged();
    }

    handleAssetType(): void {
        if (this.searchOnAssetType == "assetNumber") {
            console.log('assetNumber');
            this.searchOnAssetNumber = true;
            this.searchOnAssetFamily = false;
        } else if (this.searchOnAssetType == "assetFamily") {
            console.log('assetFamily');
            this.searchOnAssetFamily = true;
            this.searchOnAssetNumber = false;
        }
    }

    requiredToolsListGridConfig(): TipGridConfig<RiCritRequiredTools> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.requiredToolsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaDetailService.getrequiredToolsGridColumns( this.vari[0] );
        gridConfig['editing'] = {
            "newRowPosition": 'last',
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.reToolsEditRowIndex = e.rowIndex;
                if (this.domain.selectedListRow.toolNumbersRequired === 'F') return;
                if (gridDoubleClick(e)) {
                    this.requiredToolsEdit = true;
                    this.customEditField.assetName = e.data.assetName;
                    e.component.editRow(e.rowIndex);
                    this.toolNumberBtnDisable.add = true;
                    this.toolNumberBtnDisable.delete = true;
                    this.toolNumberBtnDisable.save = false;
                    this.toolNumberBtnDisable.cancel = false;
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
        this.requiredToolChanged = true;
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
        this.customEditField.assetName = "";
        this.searchOnAssetType = "assetNumber";
        let datagrid = this.requiredToolsGrid.getGridInstance();
        datagrid.option('editing.newRowPosition', 'last');
        datagrid.addRow();
    }

    deleteRequiredTool(): void {
        this.requiredToolChanged = false;
        this.domain.requiredToolsList.splice(this.reToolsEditRowIndex, 1);
        if (this.domain.requiredToolsList.length == 0) this.toolNumberBtnDisable.delete = true;

        this.dataChanged();
    }

    saveRequiredToolRecord(): void {
        if (!this.requiredToolsEdit) {
            let NewRecord: { assetName?: string; assetType?: string; } = {};
            NewRecord.assetName = this.customEditField.assetName;
            NewRecord.assetType = this.assetRecordType;
            this.domain.requiredToolsList.push(lodash.cloneDeep(NewRecord));
            this.customEditField.assetName = '';
            this.assetRecordType = '';
            if (this.domain.selectedListRow.minimumNumberToolsRequired < this.domain.requiredToolsList.length) {
                this.domain.selectedListRow.minimumNumberToolsRequired = this.domain.selectedListRow.minimumNumberToolsRequired + 1;
            }
        } else {
            this.requiredToolsEdit = false;
            this.domain.requiredToolsList[this.reToolsEditRowIndex].assetName = this.customEditField.assetName;
            this.domain.requiredToolsList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
        }

        this.cancelEdit();
        this.dataChanged();
    }

    cancelEdit(): void {
        let datagrid = this.requiredToolsGrid.getGridInstance();
        datagrid.cancelEditData();
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
        this.requiredToolChanged = false;
    }

    disableCustomFunction(): boolean {
        return this.domain.selectedListRow.toleranceType == 'C' ? (this.isScreenReadOnly  ? true : false) : true;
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
        this.customDataCalcGridData = [];
        this.customDataCalcGridContainer = "riCommonCritCustomDataGridContainer";
        this.editCustomDataRow = false;
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig();
        this.numOfCurrentCustomRows = this.customDataCalcGridData.length;
        this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
        this.domain.customDataEdited = false;
        this.domain.segmentRecord = {};
    }

    getCustomDataCalcGridConfig(): TipGridConfig<any> {
        let gridConfig =  GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer)
        gridConfig.columns = this.riCommonCriteriaDetailService.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {}, this.retrievalMethods);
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
            this.editCustomDataRow = true;
        };

        return gridConfig;
    }

    addNewRowToCustomDataCalc(): void {
        this.newCustomRowData = {};
        var gridData = this.customDataCalcGridData;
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
            this.customDataCalcGridData[this.customDataCalcGridData.length - 1].finalChekbox = "F";
            this.customDataCalcGridData[this.customDataCalcGridData.length - 1].valueDesc = "";
        }
        highestIdentifier = Number(highestIdentifier) + 1;
        this.newCustomRowData.identifier = "CH" + highestIdentifier;
        this.newCustomRowData.displayOrder = highestIdentifier;
        this.newCustomRowData.finalChekbox = "T";
        this.newCustomRowData.retrievalMethod = "Formula";
        this.newCustomRowData.valueDesc = "Custom Data Calculation";
        this.editCustomDataRow = true;
        this.newCustomRowData.formula = "";
        this.newCustomRowData.testName = "";
        this.customDataCalcGridData.push(this.newCustomRowData);
    }

    clickDelete(): void {
        let rowKeys = this.customDataCalcGridInstance.getSelectedRowKeys();
        if (rowKeys.length > 0) {
            let warningMessage = this.getVariMessage(this.vari[0].DELETE_RECORD_CONFIRM);
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        rowKeys.forEach( (row) => {
                            // TODO: Fix hlog usage - $log.info('clickDelete row', row);
                            let index = this.customDataCalcGridData.indexOf(row);
                            if (index == this.customDataCalcGridData.length - 1 && this.customDataCalcGridData.length > 1) {
                                this.customDataCalcGridData[this.customDataCalcGridData.length - 2].finalChekbox = "T";
                                this.customDataCalcGridData[this.customDataCalcGridData.length - 2].retrievalMethod = "Formula";
                                this.customDataCalcGridData[this.customDataCalcGridData.length - 2].valueDesc = "Custom Data Calculation";
                            }
                            this.customDataCalcGridData.splice(index, 1);
                            this.editCustomDataRow = true;
                        });
                    }
                });
        }
    }

    cancelCustomDataChanges(): void {
        this.customDataCalcGridData = lodash.cloneDeep(this.currentCustomGrid);
        this.editCustomDataRow = false;
    }

    loadCustomElements(): void {
        this.editCustomDataRow = false;
        let params: CustomElementGetRequestDTO = {
            "moduleFk":   this.domain.selectedListRow.riCommCritPk,
            "moduleRev":  this.domain.selectedListRow.critRev,
            "moduleName": "RIC",
        };
        this.customDataCaptureView = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            if (this.domain.customDataEdited) {
                showModal("#customDataCalcModal");
                return;
            }
            this.customDataCalcGridData = [];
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
                            this.customDataCalcGridData = this.customDataCaptureView.customGrid ? this.customDataCaptureView.customGrid : [];
                            this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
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
        this.domain.segmentRecord = {
            "guiElementsPk":      0,
            "businessUnit":       this.userData.businessUnit,
            "moduleName":         "RIC",
            "loginId":            this.userData.loginId,
            "elementType":        "customDataCalculation",
            "label":              'RI - ' + this.domain.selectedListRow.critCode,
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
        let customDataCalcDataGrid = this.customDataCalcGridComponent.getGridInstance();
        customDataCalcDataGrid.saveEditData().then(() => {
            let customAttributes: any = {};
            if (this.customDataCalcGridData && this.customDataCalcGridData.length > 0) {
                let index = 0;
                for (; index < this.customDataCalcGridData.length ;) {
                    let row = this.customDataCalcGridData[index];
                    if (row.retrievalMethod == "Formula" && row.formula == "") {
                        let warningMessage = this.vari[0].A_FORMULA_IS_MISSING_ON_THE_CUSTOM_DATA_COLLECTION_RECORD;
                        warningMessage = warningMessage.replace("%1%", this.domain.segmentRecord.label);
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
						this.showOkWarningMessage(warningMessage);
                        return;
                    } else if ((row.retrievalMethod == "Static" || row.retrievalMethod == "Polling") && row.testName == "") {
                        let warningMessage = this.vari[0].PLEASE_ENTER_A_TEST_NAME_BEFORE_CONTINUING;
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
                customAttributes.customGrid = this.customDataCalcGridData;
            }
            
            this.domain.segmentRecord.attributes = JSON.stringify(customAttributes);
            this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
            this.editCustomDataRow = false;
            this.domain.saveDataDisable = false;
            this.domain.customDataEdited = true;
            this.isDataModified = true;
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
            this.requiredToolChanged = true;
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
            this.requiredToolChanged = true;
        }
    }

    customModalClickOk(): void {
        if (this.editCustomDataRow) {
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
        setHtmlConfigToComponent(this.instructionsMemoHtmlEditorComponent, editorConfig);
    }

	setAuditEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.memoTextHtmlEditorComponent, editorConfig);
    }

    changeExpand(): void {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '250px');
        }
    }

    testConnection(): void {
        if (this.vari[0].GET_REQUEST_URL_PREFIX && this.vari[0].GET_REQUEST_URL_PREFIX != null) {
            let url = this.vari[0].GET_REQUEST_URL_PREFIX;
            let params = {
                "deviceId":      this.domain.selectedListRow.machineDataDeviceId ? this.domain.selectedListRow.machineDataDeviceId : "",
                "testName":      this.domain.selectedListRow.machineDataTestName ? this.domain.selectedListRow.machineDataTestName : "",
                "orderNumber":   "",
                "operationCode": ""
            };
            this.riCommonCriteriaDetailService.getInspectMachineFuncResponse(url, params).then(data=>{
                if ((data as any).message) {
                    this.showOkWarningMessage(this.vari[0].CONNECTION_FAILED + "\n " + (data as any).message);
                } else {
                    this.showOkWarningMessage(this.vari[0].CONNECTION_SUCCESS);
                }
            }, () => {
                this.showOkWarningMessage(this.vari[0].CONNECTION_FAILED);
            });
        }
    }

    validateNumberValue(field: string): void {
        switch (field) {
            case "specMin":
                this.domain.selectedListRow.specMin = Number(this.getValidFloatingNumber(this.domain.selectedListRow.specMin.toString()));
                break;
            case "specMax":
                this.domain.selectedListRow.specMax = Number(this.getValidFloatingNumber(this.domain.selectedListRow.specMax.toString()));
                break;
            case "target":
                this.domain.selectedListRow.target = Number(this.getValidFloatingNumber(this.domain.selectedListRow.target.toString()));
                break;
            case "positiveTolerance":
                this.domain.selectedListRow.positiveTolerance = Number(this.getValidFloatingNumber(this.domain.selectedListRow.positiveTolerance.toString()));
                break;
            case "negativeTolerance":
                this.domain.selectedListRow.negativeTolerance = Number(this.getValidFloatingNumber(this.domain.selectedListRow.negativeTolerance.toString()));
                break;
            case "bilateralTolerance":
                this.domain.selectedListRow.bilateralTolerance = Number(this.getValidFloatingNumber(this.domain.selectedListRow.bilateralTolerance.toString()));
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
        if(!isNullOrEmptyString(this.domain.selectedListRow.critCode)) {
            this.validateAndUpdateCommonCriteria(this);
        }
    }

    getCriteriaDetails(): Promise<ExtendedRiCommCrit> {
        return this.getCriteriaCodeDetails(this.domain.selectedListRow.critCode).then(data => {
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
        this.domain.selectedListRow = lodash.cloneDeep(historyData);
        this.loadDataOnScreen();
    }

    setReactivationFlag(flag: boolean): void {
        this.domain.isReactivatingRecord = flag;
    }

    isRecordActive(record: ExtendedRiCommCrit): boolean {
        return record.isActiveRecord;
    }
	
    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.isDataModified || this.requiredToolChanged) {
                    this.showOkWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
            }
            break;
        }
        return true;
    }
}
