'use strict';
import * as lodash from 'lodash';
import { OnInit, OnDestroy, ViewChild, Component, AfterViewInit } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CommonCalibrationDetailService } from './commonCalibrationDetail.svc';
import { CommonCalibrationDomain } from 'src/sm_client/app/components/codeMaintenance/commonCalibration/commonCalibration.domain';
import { CommonCalibrationService } from 'src/sm_client/app/components/codeMaintenance/commonCalibration/commonCalibration.svc';
import { CommonCalibrationCommonController } from 'src/sm_client/app/components/codeMaintenance/commonCalibration/commonCalibrationCommon.controller';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { isNullOrEmptyString, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { AssetFamilyFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { getDefaultHtmlEditorConfig, removeHeadAndBodyTagsFromHTML, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GtMaster } from 'src/sm_client/app/common/dataservice/domain/gtMaster.model';
import { GtTransUseInfoObj } from 'src/sm_client/app/common/dataservice/domain/gtTransUseInfoObj.model';
import { GtToolFamilyResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolFamilyResponseDTO.model';
import { GtCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/gtCritRequiredTools.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GtCommCritHistResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritHistResponseDTO.model';
import { GtCommCritHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritHistRequestDTO.model';
import { GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { GtCommCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCommCritRequestDTO.model';
import { ExtendedGtCommCrit } from 'src/sm_client/app/common/dataservice/domain/gtCommCrit.model';
import { GtCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCriteriaReqToolListRequestDTO.model';
import dxHtmlEditor, { Properties } from 'devextreme/ui/html_editor';
import dxDataGrid from 'devextreme/ui/data_grid';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { CommonCriteriaValidationInterface } from 'src/sm_client/app/interfaces/commonCriteriaValidation.interface';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { Router } from '@angular/router';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'common-calibration-detail',
    templateUrl: './commonCalibrationDetail.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDateFieldModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        DxTextBoxModule,
        GridComponent,
        AssetNumberFindFormComponent,
        AssetFamilyFindFormComponent,
        TipTrueFalseValueDirective
    ]
})
export class CommonCalibrationDetailComponent extends CommonCalibrationCommonController implements OnInit, OnDestroy, AfterViewInit, CommonCriteriaValidationInterface<ExtendedGtCommCrit> {
    commonCalibrationHistoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    commonCalibrationHistoryListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    requiredToolsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    requiredToolsGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    commonCalibrationHistoryListGridHelper: GridHelper;
    requiredToolsGridHelper: GridHelper;
    commonCalibrationHistoryListGridConfig: TipGridConfig<GtCommCritHistResponseDTO>;
    requiredToolsGridConfig: TipGridConfig<GtCritRequiredTools>;
    commonCalibrationHistoryList: GtCommCritHistResponseDTO[];
    requiredToolsList: GtCritRequiredTools[];
    gdtPrimaryList: string[];
    critRecord: ExtendedGtCommCrit;
    critDate: Date;
    classificationCodeDesc: string;
    skillLevelDesc: string;
    searchOnAssetType: string;
    assetName?: string;
    assetRecordType: string;
    requiredToolChanged: boolean;
    newRequiredTool: boolean;
    reqToolsEditRowIndex: number;
    auditMemoText: string;
    isScreenReadOnly: boolean;
    toolNumberBtnDisable: { add: boolean; delete: boolean; save: boolean; cancel: boolean; };
    gdtDisable: boolean;
    numberRowsPerPieceDisable: boolean;
    minimumDecimalDisable: boolean;
    measurementReqDisable: boolean;
    toleranceControlDisable: boolean;
    specMinDisable: boolean;
    specMaxDisable: boolean;
    targetDisable: boolean;
    bilateralToleranceDisable: boolean;
    positiveToleranceDisable: boolean;
    negativeToleranceDisable: boolean;
    htmlEditor: dxHtmlEditor;
    expanded: boolean;
    instructionAttachSettings: TipAttachmentSettings;
    visibleAttachmentSettings: TipAttachmentSettings;
    dmTemplateAttachmentSettings: TipAttachmentSettings
    auditTextAttachSettings: TipAttachmentSettings;
    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
	@ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(e: AssetFamilyFindFormComponent) {
        this.assetFamilyFindForm.componentSetter(e);
    }
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("instructionAttachment") instructionAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("dmTemplateAttachment") dmTemplateAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("visibleAttachment") visibleAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("auditTextHtmlEditor") auditTextHtmlEditor: DxHtmlEditorComponent;
    @ViewChild("instructionHtmlEditor") instructionHtmlEditor: DxHtmlEditorComponent;
    @ViewChild('commonCalibrationHistoryListGrid') auditDataGrid: GridComponent;
    @ViewChild('requiredToolsGrid') requiredToolsDataGrid: GridComponent;

    constructor(public commonCalibrationDetailService: CommonCalibrationDetailService, domain: CommonCalibrationDomain, 
        commonCalibrationService: CommonCalibrationService, tipSharedService: TipSharedService, router: Router) {
        super('commonCalibrationDetail', domain, commonCalibrationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.commonCalibrationHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.commonCalibrationHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.requiredToolsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GENERIC_NAME;
        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
        this.critRecord = {};
        this.searchOnAssetType = "assetNumber";
        this.initAttachmentBars();

        if (this.domain.newRecord) {
            this.createNewCrit();
        } else {
            this.loadDataOnScreen();
        }

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadDataOnScreen();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.createNewCrit();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.cancelRecordChanges();
            this.loadDataOnScreen();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveRecord();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.commonCalibrationHistoryListGridHelper = new GridHelper(this.angularDataService, this.commonCalibrationHistoryListGridContainer, this.commonCalibrationHistoryListGenericName, this.auditDataGrid.getGridInstance());
        this.requiredToolsGridHelper = new GridHelper(this.angularDataService, this.requiredToolsGridContainer, this.requiredToolsGenericName, this.requiredToolsDataGrid.getGridInstance());
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig();
        this.setInstructionEditorConfig();
        this.setAuditEditorConfig();
    }

    initAttachmentBars(): void {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          this.domain.viewOnly,
            "moduleType":          "GT",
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
            "isViewOnly":             this.domain.viewOnly,
            "moduleType":             "GT",
            "canInsertAttachment":    false,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "",
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff" ],
            "insertFileOnly":         true
        };

        this.instructionAttachSettings = {
            "isViewOnly":          this.domain.viewOnly,
            "moduleType":          "GT",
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
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
        };

        this.setupAttachBars(this.dmTemplateAttachmentSettings);
        this.setupAttachBars(this.visibleAttachmentSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.auditTextAttachSettings);
    }

    setAuditEditorConfig(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.auditTextHtmlEditor, editorConfig);
    }

    setInstructionEditorConfig(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.width = '100%';
        editorConfig.onContentReady = (e) => {
            let instance: dxHtmlEditor = e.component;
            this.htmlEditor = instance;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.critRecord.isInstTextRevised = 'T';
                    this.dataChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstance);
        };
        setHtmlConfigToComponent(this.instructionHtmlEditor, editorConfig);
    }

    createNewCrit(): void {
        this.isScreenReadOnly = false;
        this.critRecord = this.domain.getNewRecord(this.userData);
        this.domain.isReactivating = false;
        this.critDate = null;
        this.classificationCodeDesc = null;
        this.skillLevelDesc = null;
        this.requiredToolsList = [];
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.visibleAttachmentSettings.attachmentGrp = 0;
        this.measurementReqDisable = true;
        this.numberRowsPerPieceDisable = true;
        this.enableDisableToolNumberBtns();
        this.handleMeasurementReqChanges();
        this.handleTolearenceTypeSelection();
    }

    loadDataOnScreen(criteriaRecord?: ExtendedGtCommCrit): void {
        if(isNullOrUndefined(criteriaRecord)) {
            this.critRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.critRecord = criteriaRecord;
        }
        this.isScreenReadOnly = (this.domain.isViewOnly() || objectIsEmpty(this.critRecord) || this.critRecord.businessUnit != this.userData.businessUnit);
        if (!objectIsEmpty(this.critRecord)) {
            this.critDate = frmtDateToDate(this.critRecord.critDate);
            this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
            this.instructionAttachSettings.attachmentGrp = this.critRecord.attachmentGrp;
            this.visibleAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpViewable;
            this.numberRowsPerPieceDisable = this.critRecord.preloadQtyType == "1";
            this.measurementReqDisable = this.critRecord.measurementType != 'V';
            this.enableDisableToolNumberBtns();
            this.convertAllCharacteristicFields();
            this.populateClassificationCodeDesc();
            this.populateSkillLevelDesc();
            this.enableDisableCharacteristicFields();
            this.handleMeasurementReqChanges();
            this.loadInstructionMemoText();
            this.getRequiredToolsGridList();
        }
    }

    loadInstructionMemoText(): void {
        this.critRecord.instText = "";
        this.critRecord.isInstTextRevised = "F";
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit,
            "useHistory":   this.domain.isReactivating ? "T" : "F",
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            this.commonCalibrationDetailService.getMemoText(memoTextReqDto).subscribe(data => {
                this.critRecord.instText = data?.memoHtml;
            });
        }
    }

    getRequiredToolsGridList(): void {
        this.requiredToolsList = [];
        let params: GtCriteriaReqToolListRequestDTO = {
            "critSn":       this.critRecord.critSn,
            "critCode":     this.critRecord.critCode,
            "critRev":      this.critRecord.critRev,
            "businessUnit": this.critRecord.businessUnit
        };
        this.commonCalibrationDetailService.getRequiredToolsGridList(params).subscribe(res => {
            if (res.message) {
                this.showWarningMessage(res.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.requiredToolsList = res?.gtCritRequiredTools ?? [];
            }
        });
    }

    classCodeChanged(): void {
        this.populateClassificationCodeDesc();
        this.dataChanged();
    }

    populateClassificationCodeDesc(): void {
        let classCode: GClassCode = this.domain.classCodeList.find(data => data.classification == this.critRecord.classification);
        this.classificationCodeDesc = classCode ? classCode.description : "";
    }

    skillLevelChanged(): void {
        this.populateSkillLevelDesc();
        this.dataChanged();
    }

    populateSkillLevelDesc(): void {
        let skillLevel: GInspSkillLevel =this.domain.skillLevelList.find(data => data.skillLevel == this.critRecord.skillLevel);
        this.skillLevelDesc = skillLevel ? skillLevel.skillDesc : "";
    }

    handleRequiredToolChanged(): void {
        this.critRecord.minimumNumberToolsRequired = this.critRecord.toolNumbersRequired == "T" ? 1 : 0;
        this.enableDisableToolNumberBtns();
        this.dataChanged();
    }

    enableDisableToolNumberBtns(): void {
        this.toolNumberBtnDisable = {
            "add":    this.critRecord.toolNumbersRequired == 'F',
            "delete": true,
            "save":   true,
            "cancel": true
        };
    }

    handleTolearenceTypeSelection(): void {
        this.enableDisableCharacteristicFields();
        this.emptyCharacteristicFields();
        this.dataChanged();
    }

    enableDisableCharacteristicFields(): void {
        if (this.critRecord.toleranceType == "T") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if (this.critRecord.toleranceType == "D") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if (this.critRecord.toleranceType == "B") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if (this.critRecord.toleranceType == "U") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
        } else if (this.critRecord.toleranceType == "N") {
            this.specMinDisable = false;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if (this.critRecord.toleranceType == "X") {
            this.specMinDisable = true;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if (this.critRecord.toleranceType == "M") {
            this.specMinDisable = false;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        }  else if (this.critRecord.toleranceType == "R") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false
            this.targetDisable = true;
        } 
    }

    emptyCharacteristicFields(): void {
        this.critRecord.specMin = null;
        this.critRecord.specMax = null;
        this.critRecord.target = null;
        this.critRecord.negativeTolerance = null;
        this.critRecord.positiveTolerance = null;
        this.critRecord.bilateralTolerance = null;
    }

    measurementTypeChanged(): void {
        this.measurementReqDisable = this.critRecord.measurementType != 'V';
        this.critRecord.measurementReq = this.measurementReqDisable ? "F" : this.critRecord.measurementReq;
        this.handleMeasurementReqChanges();
        this.dataChanged();
    }

    measurementReqToggled(): void {
        this.handleMeasurementReqChanges();
        this.dataChanged();
    }

    handleMeasurementReqChanges(): void {
        if (this.critRecord.measurementReq == "T" || this.critRecord.allowAttributeSpecs == "T") {
            this.minimumDecimalDisable = false;
            this.toleranceControlDisable = false;
            this.gdtDisable = false;
        } else {
            this.minimumDecimalDisable = true;
            this.toleranceControlDisable = true;
            this.gdtDisable = true;
            this.critRecord.gdtPrimary = null;
            this.critRecord.units2 = null;
        }
    }

    calculateToleranceFieldValues(): void {
        if (this.critRecord.toleranceType == "B" && this.critRecord.target != null) {
            this.critRecord.specMin = this.critRecord.target - this.critRecord.bilateralTolerance;
            this.critRecord.specMax = this.critRecord.target + this.critRecord.bilateralTolerance;
        }
        if (this.critRecord.toleranceType == "U" && this.critRecord.target != null) {
            this.critRecord.specMin = this.critRecord.target - this.critRecord.negativeTolerance;
            this.critRecord.specMax = this.critRecord.target + this.critRecord.positiveTolerance;
        }
        this.convertAllCharacteristicFields();
        this.dataChanged();
    }

    convertAllCharacteristicFields(): void {
        if (!isNullOrUndefined(this.critRecord.minimumDecimalPrecision)) {
            this.critRecord.minimumDecimalPrecision = parseInt(this.critRecord.minimumDecimalPrecision.toString());
            this.critRecord.minimumDecimalPrecision = Math.max(Math.min(this.critRecord.minimumDecimalPrecision, 6), 1);
        }
        this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
        this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
        this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
        this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
        this.critRecord.positiveTolerance = this.convertToDecimalPlaces(this.critRecord.positiveTolerance);
        this.critRecord.negativeTolerance = this.convertToDecimalPlaces(this.critRecord.negativeTolerance);
    }

    convertToDecimalPlaces(fieldValue: number) {
        if (!isNullOrUndefined(fieldValue) && !isNaN(fieldValue)) {
            let precision: number = this.critRecord.minimumDecimalPrecision ?? 6;
            let power: number = Math.pow(10, precision);
            fieldValue = parseFloat((Math.round(fieldValue * power) / power).toFixed(precision));
        }
        return fieldValue;
    }

    preloadChanged(): void {
        if (this.critRecord.preloadQtyType == "1") {
            this.numberRowsPerPieceDisable = true;
            this.critRecord.numberRowsPerPiece = null;
        } else {
            this.numberRowsPerPieceDisable = false;
        }
        this.dataChanged();
    }

    dataChanged(): void {
        this.domain.recordEdited = true;
    }

    changeExpand(): void {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '250px');
        }
    }

    assetNumberFindFormGridClickOK(response: AssetNumberFindFormResponseType): void {
        let selectedRows: GtMaster[] | GtTransUseInfoObj[] = response.selectedRows;
        if (selectedRows && selectedRows.length > 0) {
            if (this.checkAssetName(selectedRows[0].toolNum)) {
                this.showWarningMessage("THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS", MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.assetName = selectedRows[0].toolNum;
            this.assetRecordType = 'N';
            this.requiredToolChanged = true;
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows: GtToolFamilyResponseDTO[]): void {
        if (selectedRows && selectedRows.length > 0) {
            if (this.checkAssetName(selectedRows[0].toolFamily)) {
                this.showWarningMessage("THE_SELECTED_ASSET_FAMILY_ALREADY_EXISTS", MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.assetName = selectedRows[0].toolFamily;
            this.assetRecordType = 'F';
            this.requiredToolChanged = true;
        }
    }

    checkAssetName(value: string): boolean {
        return this.requiredToolsList.findIndex(data=> data.assetName == value) != -1;
    }

    openSearchOnTypeFindForm(showOrHide: string): void {
        if (showOrHide == "hide") {
            hideModal("#assetTypeModal");
            if (this.searchOnAssetType == "assetNumber") {
                this.assetNumberFindForm.loadComponent().then(element => {
                    element.showFindForm();
                });
            } else {
                this.assetFamilyFindForm.loadComponent().then(element => {
                    element.showFindForm();
                });
            }
        } else {
            showModal("#assetTypeModal");
        }
    }

    requiredToolsListGridConfig(): TipGridConfig<GtCritRequiredTools> {
        let gridConfig: TipGridConfig<GtCritRequiredTools> = GridComponent.getGridDefaultConfig(this.requiredToolsGridContainer);
        gridConfig.columns = this.commonCalibrationDetailService.getrequiredToolsGridColumns(this.lang());
        gridConfig.height = 300;
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 10,
        };
        
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.critRecord.toolNumbersRequired == 'F') return;
                this.reqToolsEditRowIndex = e.rowIndex;
                this.toolNumberBtnDisable.delete = this.newRequiredTool;
                if (gridDoubleClick(e)) {
                    e.component.editRow(e.rowIndex);
                    this.assetName = e.data.assetName;
                    this.assetRecordType = e.data.assetRecordType;
                    this.toolNumberBtnDisable.add = true;
                    this.toolNumberBtnDisable.delete = true;
                    this.toolNumberBtnDisable.save = false;
                    this.toolNumberBtnDisable.cancel = false;
                }
            }
        };
        return gridConfig;
    }

    addNewRequiredTool(): void {
        this.requiredToolChanged = true;
        this.newRequiredTool = true;
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
        this.assetName = '';
        this.assetRecordType = '';
        let datagrid: dxDataGrid = this.requiredToolsDataGrid.getGridInstance();
        datagrid.addRow();
    }

    deleteRequiredTool(): void {
        this.requiredToolChanged = false;
        this.requiredToolsList.splice(this.reqToolsEditRowIndex, 1);
        this.toolNumberBtnDisable.delete = true;
        this.dataChanged();
    }

    saveRequiredToolRecord(): void {
        if (this.newRequiredTool) {
            this.newRequiredTool = false;
            let newRecord: GtCritRequiredTools = {};
            newRecord.assetName = this.assetName;
            newRecord.assetType = this.assetRecordType;
            this.requiredToolsList.push(lodash.cloneDeep(newRecord));
            if (this.critRecord.minimumNumberToolsRequired < this.requiredToolsList.length) {
                this.critRecord.minimumNumberToolsRequired = this.critRecord.minimumNumberToolsRequired + 1;
            }
        } else {
            this.requiredToolsList[this.reqToolsEditRowIndex].assetName = this.assetName;
            this.requiredToolsList[this.reqToolsEditRowIndex].assetType = this.assetRecordType;
        }
        this.cancelEdit();
        this.dataChanged();
    }

    cancelEdit(): void {
        let datagrid: dxDataGrid = this.requiredToolsDataGrid.getGridInstance();
        datagrid.cancelEditData();
        this.enableDisableToolNumberBtns();
        this.requiredToolChanged = false;
        this.newRequiredTool = false;
        this.domain.isReactivating = false;
    }

    openGTCommonCriteriaHistory (): void {
        if (this.critRecord && this.critRecord.critCode) {
            let params: GtCommCritHistRequestDTO = {
                "critCode":     this.critRecord.critCode,
                "businessUnit": this.critRecord.businessUnit
            };
            this.commonCalibrationDetailService.getCommonCalibrationHist(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    showModal("#commonCalibrationAuditTrailModal");
                    this.commonCalibrationHistoryListGridConfig = this.listGetGridConfig();
                    this.commonCalibrationHistoryList = [];
                    if (data.gtCommCritHistResponseList) {
                        this.commonCalibrationHistoryList = data.gtCommCritHistResponseList;
                    }
                }
            });
        }
    }

    listGetGridConfig(): TipGridConfig<GtCommCritHistResponseDTO> {
        let gridConfig: TipGridConfig<GtCommCritHistResponseDTO> = GridComponent.getGridDefaultConfig(this.commonCalibrationHistoryListGridContainer);
        gridConfig.columns = this.commonCalibrationDetailService.getListGridColumns(this.lang());
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 10,
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys: GtCommCritHistResponseDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0 && this.commonCalibrationHistoryList && this.commonCalibrationHistoryList.length > 0) {
                e.component.selectRowsByIndexes([0]);
                let rowData: GtCommCritHistResponseDTO = e.component.getSelectedRowsData()[0];
                if (rowData) {
                    this.loadAuditInstructionMemoText(rowData);
                }
            } else {
                this.loadAuditInstructionMemoText(keys[0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadAuditInstructionMemoText(e.data);
            }
        };
        gridConfig.stateStoring = this.commonCalibrationHistoryListGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.commonCalibrationHistoryListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadAuditInstructionMemoText(rowData: GtCommCritHistResponseDTO): void {
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         rowData.instMtsn,
            "businessUnit": rowData.businessUnit
        };
        this.auditTextAttachSettings.attachmentGrp = rowData.attachmentGrp;
        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            this.commonCalibrationDetailService.getMemoHistText(memoTextReqDto).subscribe(data => {
                this.auditMemoText = data.text;
            });
        } else {
            this.auditMemoText = "";
        }
    }

    visibleAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.dataChanged();
    }

    instAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    getAllAttachmentBarComponent(): TipAttachmentBarComponent[] {
        return  [ this.instructionAttachmentBar, this.dmTemplateAttachmentBar, this.visibleAttachmentBar ];
    }

    cancelRecordChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.getAllAttachmentBarComponent());
        this.cancelEdit();
    }

    saveRecord(): void {
        if (isNullOrEmptyString(this.critRecord.critCode)) {
            this.showWarningMessage('ENTER_CRIT_CODE_BEFORE_CONTINUING', MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#critCode').trigger('focus');
            });
            return;
        }
        TipAttachmentBarComponent.saveAttachmentBars(this.getAllAttachmentBarComponent()).then(() => {
            this.saveDataToDb();
        });
    }

    saveDataToDb(): void {
        // TODO: Fix hlog usage - $log.info("saveDataToDb");
        this.critRecord.instText = !isNullOrEmptyZeroAsNotNull(this.critRecord.instText) ? removeHeadAndBodyTagsFromHTML(this.critRecord.instText) : null;
        let params: GtCommCritRequestDTO = lodash.cloneDeep(this.critRecord);
        params.isNew = params.critSn == 0;
        params.isReactivating = this.domain.isReactivating;
        params.requiredToolsList = this.requiredToolsList;
        this.commonCalibrationService.saveOrUpdateCommonCalibration(params).subscribe(data =>{
            // TODO: Fix hlog usage - $log.info("saveOrUpdateCommonCalibration: ", data);
            if (data.message) {
                this.showWarningMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.updateDmWhereUsedList();
                if (!params.isNew) {
                    let index: number = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData[index] = data.commCrit;
                    }
                    this.domain.currentGridResults[this.domain.currentRecordIndex] = data.commCrit;
                } else {
                    this.domain.originalGridData.push(data.commCrit);
                    this.domain.currentGridResults.push(data.commCrit);
                    this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                }
                this.domain.currentSelectedRecord = lodash.cloneDeep(data.commCrit);
                this.cancelEdit();
                this.domain.clearFlags();
                this.loadDataOnScreen();
            }
        });
    }

    updateDmWhereUsedList(): void {
        const instructionSettings = this.instructionAttachmentBar.settings();
        this.instructionAttachSettings = {
            ...instructionSettings,
            prevAttachGrp: instructionSettings.attachmentGrp,
            attachmentGrp: this.critRecord.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.critRecord.critCode, "Criteria Instructions", null)
        };

        const templateSettings = this.dmTemplateAttachmentBar.settings();
        this.dmTemplateAttachmentSettings = {
            ...templateSettings,
            prevAttachGrp: templateSettings.attachmentGrp,
            attachmentGrp: this.critRecord.attachmentGrpTemplate,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.critRecord.critCode, "DM Template Toolbar", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.instructionAttachSettings, this.dmTemplateAttachmentSettings],
            this.instructionAttachmentBar.attachmentService,
            this.instructionAttachmentBar.lang()
        );
    }

    onCritCodeEdited(): void {
        if(this.critRecord.critCode) {
            this.validateAndUpdateCommonCriteria(this);
        }
    }

    getCriteriaDetails(): Promise<ExtendedGtCommCrit> {
        return this.queryFromAllRecordsByCritCode(this.critRecord.critCode).then(data => {
            if(isObjectNullOrEmpty(data) || (listNullOrEmpty(data.gtCommCritList) && listNullOrEmpty(data.gtCommCritHistList))) {
                return null;
            } else if(!listNullOrEmpty(data.gtCommCritList)) {
                let res: ExtendedGtCommCrit = data.gtCommCritList[0];
                res.isRecordActive = true;
                return res;
            } else {
                let res: ExtendedGtCommCrit = data.gtCommCritHistList[0];
                res.isRecordActive = false;
                return res;
            }
        })
    }
    overWriteDataWithHistory(historyData: ExtendedGtCommCrit): void {
        this.loadDataOnScreen(historyData);
    }
    setReactivationFlag(flag: boolean): void {
        this.domain.isReactivating = flag;
    }
    isRecordActive(record: ExtendedGtCommCrit): boolean {
        return record.isRecordActive;
    }

    isCritCodeEditable(): boolean {
        return !this.isScreenReadOnly && (this.critRecord.critSn == 0 || this.domain.isReactivating);
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.domain.recordEdited || this.requiredToolChanged) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showWarningMessage("SAVE_DATA_WARNING", MESSAGE_DIALOG_BOX.OK);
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

