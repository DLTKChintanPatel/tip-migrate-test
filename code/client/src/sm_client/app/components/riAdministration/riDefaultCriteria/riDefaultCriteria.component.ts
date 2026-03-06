'use strict';
import { Component,
        ElementRef,  OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import {RiDefaultCriteriaService} from './riDefaultCriteria.service';
import {ExtendedRiCriteria, LabelValueType, RiDefaultCriteriaDomain} from './riDefaultCriteria.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import {  GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { dateToFrmtDate, dateToFrmtDateDetailsWithMilliSeconds, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { GDefectLocation } from 'src/sm_client/app/common/dataservice/domain/gDefectLocation.model';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/gSamplePlans.model';
import { GSampleLevels } from 'src/sm_client/app/common/dataservice/domain/gSampleLevels.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { GetDefaultCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getDefaultCritRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { RiUpdateDefaultCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riUpdateDefaultCritRequestDTO.model';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/riCriteria.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
	selector: 'ri-default-criteria',
    templateUrl: './riDefaultCriteria.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDateFieldComponent,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        TipTrueFalseValueDirective,
        ValidateNumber
    ]
})
export class RiDefaultCriteria extends BaseComponentController implements OnInit, OnDestroy{
    riDefaultCriteriaService: RiDefaultCriteriaService;
    angularDataService: AngularDataService;
    domain: RiDefaultCriteriaDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    recordEdited: boolean;
    dataLoading: boolean;
    dmTemplateAttachmentSettings: TipAttachmentSettings;
    visibleAttachmentSettings: TipAttachmentSettings;
    instructionAttachSettings: TipAttachmentSettings;
    accountabilityValues: LabelValueType;
    oldMethod: string;
    oldClassification: string;
    critDate: Date;
    dateExpires: Date;
    dateApproved: Date;
    dateCompleted: Date;
    dateNextLoad: Date;
    hostLastImportDate: Date;
    okExecute: string;
    instructionMemoText: string;
    skillLevelElementArrayList: LabelValueType;
    skillLevelList: GInspSkillLevel[];
    classCodeElementArrayList: LabelValueType;
    defectLocationList:  GDefectLocation[];
    defectLocationElementArrayList: LabelValueType;
    methodList: GSamplePlans[];
    methodElementArrayList: LabelValueType;
    levelList: GSampleLevels[];
    inspectionLevelList: LabelValueType;
    aqlArrayList: {
        "aql"?:   number,
        "order"?: number
    }[];
    aqlDisable: boolean;
    inspectionLevelDisable: boolean;
    percentageQtyDisable: boolean;
    aql: number;
    percentQtyDisable: boolean;
    measurementReqDisable: boolean;
    specMinDisable: boolean;
    specMaxDisable: boolean;
    bilateralToleranceDisable: boolean;
    positiveToleranceDisable: boolean;
    negativeToleranceDisable: boolean;
    targetDisable: boolean;
    methodDesc: string;
    classificationCodeDesc: string;
    skillLevelDesc: string;
    inspectionLevelDesc: string;
    riDefaultCriteriaHistoryList: ExtendedRiCriteria[];
    htmlEditor: any;
    drawRedBorder: boolean;
    expanded: boolean;
    toleranceControlDisable: boolean;
    critRecord: ExtendedRiCriteria;
    classCodeList: GClassCode[];
    @ViewChild('criteriaAuditTrailModal', { static: false }) auditTrailElement: ElementRef;
    @ViewChild("instAttachment") instAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("visibleAttachment") visibleAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("dmTemplateToolbar") dmTemplateToolBar: TipAttachmentBarComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    riDefaultCriteriaHistoryListGridContainer: string;
    riDefaultCriteriaHistoryListGridConfig: TipGridConfig<ExtendedRiCriteria>;
    riDefaultCriteriaHistoryListGenericName: string;
    riDefaultCriteriaHistoryGridHelper: GridHelper;
    gdtPrimaryList: string[];
    constructor(riDefaultCriteriaService: RiDefaultCriteriaService, 
        riDefaultCriteriaDomain: RiDefaultCriteriaDomain, tipSharedService: TipSharedService, router: Router) {
        super("riDefaultCriteria", tipSharedService.angularDataService, tipSharedService.navigationService, riDefaultCriteriaDomain, tipSharedService, router);

        this.domain = riDefaultCriteriaDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.riDefaultCriteriaService = riDefaultCriteriaService;
        // this.uiRouter = tipSharedService.navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.riDefaultCriteriaHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_DEFAULT_CRITERIA_LIST_GRID_CONTAINER;
        this.riDefaultCriteriaHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_DEFAULT_CRITERIA_LIST_GRID_GENERIC_NAME;
        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
        this.critRecord = {};
        this.domain.allAttachmentBarSettings = [];
        this.domain.allAttachmentBar = [];
        this.drawRedBorder = false;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.initAttachmentBars();
        this.riDefaultCriteriaHistoryGridHelper = new GridHelper(this.angularDataService, this.riDefaultCriteriaHistoryListGridContainer, 
            this.riDefaultCriteriaHistoryListGenericName, this.dataGrid.getGridInstance());
        this.riDefaultCriteriaHistoryListGridConfig = this.listGetGridConfig(this);
        this.activate();
        this.setEditorConfig();
    }

    activate() {
        super.activate();
        this.getRiSetup();
        this.getDefaultCriteria();
        this.setAccess();
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            if (this.userData.masterBusinessUnit != this.userData.businessUnit) {
                this.domain.setViewOnly(true);
            } else {
                this.domain.setViewOnly(false);
            }
        } else {
            this.domain.setViewOnly(true);
        }
    }

    getRiSetup() {
        let params :BusinessUnitOnlyRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.riDefaultCriteriaService.getRiSetup(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.riSetup = data.riSetup;
            }
        });
    }

    getDefaultCriteria() {
        let params : GetDefaultCritRequestDTO = {
            "critSn":       1,
            "parentBu":     this.userData.masterBusinessUnit,
            "businessUnit": this.userData.businessUnit
        };
        this.riDefaultCriteriaService.getRiDefaultCriteria(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                this.domain.viewOnly = true;
                this.menuAccess();
            } else {
                this.domain.critRecord = lodash.cloneDeep(this.critRecord);
                this.loadDescriptionListsData().then(() => {
                    this.recordEdited = false;
                    this.critRecord = data.criteria;
                    this.loadDataOnScreen();
                });
            }
        });
    }

    calculateToleranceFieldValues() {
        if (!this.dataLoading) {
            if (this.critRecord.toleranceType == "B" && this.critRecord.target != null) {
                this.critRecord.specMin = parseFloat(this.critRecord.target.toString()) - parseFloat(this.critRecord.bilateralTolerance.toString());
                this.critRecord.specMax = parseFloat(this.critRecord.target.toString()) + parseFloat(this.critRecord.bilateralTolerance.toString());
                this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
                this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
                this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
            }
            if (this.critRecord.toleranceType == "U" && this.critRecord.target != null) {
                this.critRecord.specMin = parseFloat(this.critRecord.target.toString()) - parseFloat(this.critRecord.negativeTolerance.toString());
                this.critRecord.specMax = parseFloat(this.critRecord.target.toString()) + parseFloat(this.critRecord.positiveTolerance.toString());
                this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
                this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
                this.critRecord.negativeTolerance = this.convertToDecimalPlaces(this.critRecord.negativeTolerance);
                this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
            }
            this.dataChanged();
        }
    }

    convertToDecimalPlaces ( fieldValue: string | number ) {
        if ( fieldValue !== null && fieldValue !== undefined && !isNaN((fieldValue) as number) && fieldValue !== '' && this.critRecord.minimumDecimalPrecision != null && this.critRecord.minimumDecimalPrecision > 0 ) {
            return parseFloat( (fieldValue) as string ).toFixed( this.critRecord.minimumDecimalPrecision );
        }
        return fieldValue;
    }

    menuAccess() {
        this.dmTemplateAttachmentSettings.isViewOnly = this.domain.isViewOnly();
        this.visibleAttachmentSettings.isViewOnly = this.domain.isViewOnly();
        this.instructionAttachSettings.isViewOnly = this.domain.isViewOnly();
    }

    initAttachmentBars() {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit,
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
            "businessUnit":           this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit,
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG" ],
            "insertFileOnly":         true
        };

        this.instructionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
            // "allowedFileTypes":    [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG" ]
        };

        this.setupAttachBars(this.dmTemplateAttachmentSettings);
        this.setupAttachBars(this.visibleAttachmentSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.domain.allAttachmentBarSettings = [
            this.dmTemplateAttachmentSettings,
            this.visibleAttachmentSettings,
            this.instructionAttachSettings
        ];
        this.domain.allAttachmentBar = [
            this.instAttachmentBar,
            this.visibleAttachmentBar,
            this.dmTemplateToolBar
        ];
    }

    loadDataOnScreen() {
        let self = this;
        this.dataLoading = true;
        if (this.critRecord) {
            this.accountabilityValues = [
                { "label": "", "value": "" },
                { "label": "C - Characteristic", "value": "C" },
                { "label": "P - Product", "value": "P" }
            ];
            this.critRecord.isInstTextRevised = "F";
            this.oldMethod = this.critRecord.planCode;
            this.oldClassification = this.critRecord.classification;
            this.critDate = frmtDateToDate(this.critRecord.critDate);
            this.dateExpires = this.critRecord.dateExpires ? frmtDateToDate(this.critRecord.dateExpires) : null;
            this.dateApproved = frmtDateToDate(this.critRecord.dateApproved);
            //this.dateCompleted = frmtDateToDate(this.critRecord.dateCompleted);
            this.dateNextLoad = frmtDateToDate(this.critRecord.dateNextLoad);
            this.hostLastImportDate = frmtDateToDate(this.critRecord.hostLastImportDate);
            // this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
            // this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
            // this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
            // this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
            // this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
            this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
            this.instructionAttachSettings.attachmentGrp = this.critRecord.attachmentGrp;
            this.visibleAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpViewable;
            this.classCodeChanged();
            this.skillLevelChanged();
            // this.enableDisableFrequencyFields();
            this.enableDisableMeasurmentReq();
            this.changeMeasurementReq();
            this.handleTolearenceTypeSelection();
            this.methodChanged();
            this.loadInstructionMemoText();
        }
        this.menuAccess();
        this.recordEdited = false;
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    classCodeChanged() {
        // this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        if (this.critRecord.planCode == "1916") {
            if (this.critRecord.classification && this.getFieldValue("classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList)) {
                this.getAqlSampleListByPlanCode();
                this.enableDisableBasedOnPlanCode();
                this.dependentListPopulateDefault();
                this.oldClassification = this.critRecord.classification;
            } else {
                this.warningMessage = this.lang().CLASSCODE_REQUIRED_1916;
                this.okExecute = "classCodeReset";
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.oldClassification = this.critRecord.classification;
        }
        this.dataChanged();
    }

    skillLevelChanged() {
        // this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    dataChanged() {
        this.recordEdited = true;
    }

    preloadQtyTypeChanged(): void {
        if (this.critRecord.preloadQtyType != "S") {
            this.critRecord.numberRowsPerPiece = null;
        }
        this.dataChanged();
    }

    loadInstructionMemoText() {
        return new Promise<string> ((resolve) => {
            // crit instruction
            let memoTextReqDto :MemoRequestDTO = {
                "moduleType":   "RI",
                "rStatus":      "A",
                "mtsn":         this.critRecord.instMtsn,
                "businessUnit": this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit
            };

            if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.riDefaultCriteriaService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.instructionMemoText = data.memoHtml;
                            this.dataLoading = true;
                            this.critRecord.instText = this.instructionMemoText;
                        } else {
                            this.critRecord.instText = "";
                        }
                        this.dataLoading = false;
                        resolve('');
                    });
            } else {
                this.critRecord.instText = "";
                resolve('');
            }
        });
    }

    saveRecord() {
        this.critRecord.instText = this.removeHeadAndBodyTagsFromHTML(this.critRecord.instText);
        if (this.domain.recordCreationInProcess) {
            if (!this.critRecord.critCode || this.critRecord.critCode.trim() == '') {
                this.warningMessage = this.lang().ENTER_CRIT_CODE_BEFORE_CONTINUING;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        if (!this.validateCriteriaBeforeSaving()) {
            return;
        }
        // this.domain.userAcceptedWarnings = [];
        this.saveDataToDb();
    }

    removeHeadAndBodyTagsFromHTML(memoText: string) {
        let htmlText = memoText;
        // TODO: Fix hlog usage - $log.info('Original text :' + htmlText);
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        memoText = wrapped.html();
        // TODO: Fix hlog usage - $log.info('Modified text with Head and Body removed :' + memoText);
        return memoText;
    }

    saveDataToDb() {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBar).then(() => {
            this.critRecord.dateApproved = dateToFrmtDateDetailsWithMilliSeconds(this.critRecord.dateApproved);
            this.critRecord.dateNextLoad = dateToFrmtDate(this.critRecord.dateNextLoad);
            this.critRecord.hostLastImportDate = dateToFrmtDate(this.critRecord.hostLastImportDate);
            this.critRecord.critDate = dateToFrmtDate(this.critRecord.critDate);
            this.critRecord.dateExpires = this.critRecord.dateExpires ? dateToFrmtDate(this.critRecord.dateExpires) : null;
            // TODO: Fix hlog usage - $log.info("saveDataToDb");
            let params : RiUpdateDefaultCritRequestDTO = {
                "critRecord":   (this.critRecord) as RiCriteria,
                "businessUnit": this.userData.businessUnit,
                "parentBu":     this.userData.masterBusinessUnit
            };
            this.riDefaultCriteriaService.updateRiDefaultCriteriaRecord(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info("saveDataToDb result: ", data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDmWhereUsedList();
                    this.activate();
                }
            });
        });
    }

    cancelEdit() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBar).then(() => {
            this.emptyDescriptionFields();
            this.activate();
        });
    }

    requiredToolChanged() {
        if (this.critRecord.toolNumbersRequired == "T") {
            this.critRecord.minimumNumberToolsRequired = 1;
        } else {
            this.critRecord.minimumNumberToolsRequired = 0;
        }
        this.dataChanged();
    }

    loadDescriptionListsData() {
        return new Promise<string> ((resolve,reject) => {
            this.skillLevelElementArrayList = [];
            this.skillLevelList = [];
            this.classCodeElementArrayList = [];
            this.classCodeList = [];
            this.defectLocationList = [];
            this.defectLocationElementArrayList = [];
            this.methodList = [];
            this.methodElementArrayList = [];
            this.levelList = [];
            this.inspectionLevelList = [];
            this.riDefaultCriteriaService.getCommCritDescriptionListsData().subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                    reject('');
                } else {
                    this.classCodeList = data.classCodeList;
                    this.skillLevelList = data.skillLevelList;
                    this.defectLocationList = data.defectLocationList;
                    this.methodList = data.methodList;
                    this.levelList = data.inspectionLevelList;
                    this.generateElementArrayFromObjects(this.classCodeList, this.classCodeElementArrayList, "classification", "description");
                    this.generateElementArrayFromObjects(this.skillLevelList, this.skillLevelElementArrayList, "skillLevel", "skillDesc");
                    this.generateElementArrayFromObjects(this.defectLocationList, this.defectLocationElementArrayList, "defectLocation", "defectLocDesc");
                    this.generateElementArrayFromObjects(this.methodList, this.methodElementArrayList, "planCode", "planName", false);
                    resolve('');
                }
            });
        });
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted : GClassCode[] | GInspSkillLevel[] | GDefectLocation[] | GSamplePlans[] | GSampleLevels[], resultElementArrayList, fieldName: string, fieldDesc: string, includeBlank = true ) {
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
                resultElementArrayList.sort((a, b) => (a.label > b.label) ? 1 : -1);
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

    methodChanged() {
        if (this.critRecord.planCode == "1916") {
            if (!this.critRecord.classification || !this.getFieldValue("classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList)) {
                this.warningMessage = this.lang().CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                return;
            } else {
                this.oldMethod = this.critRecord.planCode;
            }
        } else {
            this.oldMethod = this.critRecord.planCode;
        }
        // this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        this.dataChanged();
    }

    // populateDescriptionField(descToBeSet, descProperty, codePropertyNeedToBeMatched, listOfObjects) {
    //     let value = this.getFieldValue(descProperty, this.critRecord[codePropertyNeedToBeMatched], codePropertyNeedToBeMatched, listOfObjects);
    //     $log.info("populateDescriptionField: ", value);
    //     this[descToBeSet] = value;
    //     this.dataChanged();
    // }

    getAqlSampleListByPlanCode() {
        return new Promise<string>((resolve,reject) => {
            if (this.critRecord && this.critRecord.planCode && this.critRecord.businessUnit) {
                let params = {
                    "businessUnit": this.critRecord.businessUnit,
                    "planCode":     this.critRecord.planCode
                };
                this.riDefaultCriteriaService.getAqlSampleList(params).subscribe(data => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                        reject('');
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
                        lodash.sortBy(this.aqlArrayList,(obj)=>{
                            return obj.order;
                        });
                        resolve('');
                    }
                });
            }
        });
    }

    enableDisableBasedOnPlanCode() {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        if (this.critRecord.planCode == "%" || this.critRecord.planCode == "F") {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
            this.aql = null;
        } else if (this.critRecord.planCode == "Z14") {
            if (this.domain.riSetup.lockoutZCritAql == "T") {
                this.aqlDisable = true;
            } else {
                this.aqlDisable = false;
            }

            if (this.domain.riSetup.lockoutZCritInspLevel == "T") {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
        } else if (this.critRecord.planCode == "1916") {
            if (!this.critRecord.classification || !this.getFieldValue("classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList)) {
                this.aqlDisable = true;
                this.inspectionLevelDisable = true;
            } else {
                let cls = this.critRecord.classification;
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

        if ( this.critRecord.planCode == "%" || this.critRecord.planCode == "F" ) {
            this.percentageQtyDisable = false;
        } else {
            this.percentageQtyDisable = true;
            this.critRecord.percentQty = null;
        }
    }

    dependentListPopulateDefault() {
        // dependent on planCode and classification
        let cls = this.critRecord.classification;
        let level = this.getFieldValue("classCriticalityCode", cls, "classification", this.classCodeList);
        let pcode = this.critRecord.planCode;
        let tarr : GSampleLevels[];
        switch (pcode) {
            case "1916": {
                let tempArray = this.classCodeList.filter(item => item.classCriticalityCode);
                this.generateElementArrayFromObjects(tempArray, this.classCodeElementArrayList, "classification", "description");
                tarr = this.levelList.filter(item => item.planCode == "1916");
                this.generateElementArrayFromObjects(tarr, this.inspectionLevelList, "inspectionLevel", "inspLevelName");

                switch (level) {
                    case 'Minor':
                        this.critRecord.inspectionLevel = this.domain.riSetup.initMinorSampLvl1916;
                        break;
                    case 'Major':
                        this.critRecord.inspectionLevel = this.domain.riSetup.initMajorSampLvl1916;
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                        this.generateElementArrayFromObjects(tarr, this.inspectionLevelList, "inspectionLevel", "inspLevelName");
                        this.critRecord.inspectionLevel = "1916-VII";
                        break;
                    default:
                        break;
                }

                // this.populateDescriptionField( "inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList );
                break;
            }
            case "Z14":
            default:
                this.generateElementArrayFromObjects(this.classCodeList, this.classCodeElementArrayList, "classification", "description");
                tarr = this.levelList.filter(item => item.planCode == pcode);
                this.generateElementArrayFromObjects(tarr, this.inspectionLevelList, "inspectionLevel", "inspLevelName");
                break;
        }
    }

    enableDisableMeasurmentReq() {
        this.measurementReqDisable = this.critRecord.measurementType == 'A';
        this.critRecord.measurementReq = this.critRecord.measurementType == 'A' ? "F" : this.critRecord.measurementReq;
    }

    measurementTypeChanged(): void {
        this.dataChanged();
        this.enableDisableMeasurmentReq();
        this.defaultPreloadDataCaptureInfo();
        this.critRecord.numberRowsPerPiece = null;
    }

    emptyCharecteristicFields() {
        if (!this.dataLoading) {
            this.critRecord.specMin = null;
            this.critRecord.specMax = null;
            this.critRecord.negativeTolerance = null;
            this.critRecord.positiveTolerance = null;
            this.critRecord.bilateralTolerance = null;
            this.critRecord.target = null;
        }
    }

    defaultPreloadDataCaptureInfo() {
        if (this.critRecord.measurementType == "A") {
            this.critRecord.preloadQtyType = "1";
        } else if (this.critRecord.measurementType == "V") {
            this.critRecord.preloadQtyType = "M";
        }
    }

    handleTolearenceTypeSelection() {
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
        }
        this.emptyCharecteristicFields();
        this.dataChanged();
    }

    getFieldValue(fieldName: string, value: string, indexField: string, listOfObjects: GClassCode[]) {
        let val = null;
        if (listOfObjects && value) {
            let row = listOfObjects.find(function (item) {
                return item[indexField] == value;
            });
            if (row) {
                val = row[fieldName];
            }
        }
        // TODO: Fix hlog usage - $log.info("getFieldValue: ", val);
        return val;
    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    instTextEdited() {
        this.critRecord.isInstTextRevised = "T";
        this.dataChanged();
    }

    validateCriteriaBeforeSaving() {
        let isValid = true;
        if (this.critRecord.planCode == '1916' && !this.critRecord.classification) {
            isValid = false;
            this.warningMessage = this.lang().ENTER_CLASSIFICATION_CODE;
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
        } else if (this.critRecord.planCode == '1916' && !this.critRecord.inspectionLevel) {
            isValid = false;
            this.warningMessage = this.lang().ENTER_INSPECTION_LEVEL;
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
        } else if (this.checkIfNoMethodSpecified()) {
            this.warningMessage = this.lang().PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        } else if (this.checkIfNoQuantityOrPercentageSpecified()) {
            if (this.critRecord.planCode == 'F') {
                this.warningMessage = this.lang().SPECIFY_A_VALID_SAMPLING_QUANTITY;
            } else {
                this.warningMessage = this.lang().SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
            }
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        } else if (this.critRecord.preloadQtyType == 'S' && (!this.critRecord.numberRowsPerPiece || this.critRecord.numberRowsPerPiece < 1)) {
            this.warningMessage = this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE');
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }
        return isValid;
    }

    checkIfNoMethodSpecified () {
        return !this.critRecord.planCode ? true : false;
    }

    checkIfNoQuantityOrPercentageSpecified () {
        return (this.critRecord.planCode == 'F' || this.critRecord.planCode == '%') && (!this.critRecord.percentQty || this.critRecord.percentQty < 1 || Math.ceil(this.critRecord.percentQty) != this.critRecord.percentQty);
    }

    visibleAttachmentSaveEvent(attachmentGrp) {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.critRecord.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent(attachmentGrp) {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.critRecord.isDmAttachmentRevised = "T";
        this.dataChanged();
    }

    instAttachmentSaveEvent(attachmentGrp: number) {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.critRecord.isInstAttachmentRevised = "T";
        this.dataChanged();
    }

    openRiCriteriaHistory() {
        if (this.critRecord && this.critRecord.critSn > 0) {
            let params = {
                "critSn":       1,
                "businessUnit": this.critRecord.businessUnit
            };
            this.riDefaultCriteriaService.getRiSpecificCriteriaHistory(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
                } else {
                    ($(this.auditTrailElement.nativeElement) as any).modal('show');
                    this.riDefaultCriteriaHistoryList = [];
                    if (data.riCriteriaRecords) {
                        this.riDefaultCriteriaHistoryList = data.riCriteriaRecords;
                        this.dataGrid.getGridInstance().refresh();
                        this.dataGrid.getGridInstance().repaint();
                    }
                }
            });
        }
    }

    listGetGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riDefaultCriteriaHistoryListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.riDefaultCriteriaService.getListGridColumns(this.lang());
        gridConfig.height = 300;
        //gridConfig.width = "100%";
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
            let dataGrid = this.dataGrid.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if ((!selectedRows || selectedRows.length == 0) && this.riDefaultCriteriaHistoryList) {
                dataGrid.selectRows([this.riDefaultCriteriaHistoryList[0]], false);
            }
        };
        gridConfig.stateStoring = this.riDefaultCriteriaHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riDefaultCriteriaHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    warnClickOK() {
        switch (this.okExecute) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                if (this.warningMessage == this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE')) {
                    setTimeout(() => $('#numberRowsPerPiece').focus(), 10);
                }
                break;
        }
        this.okExecute = null;
    }

    resetClassification () {
        this.critRecord.classification = this.oldClassification;
    }

    resetMethod() {
        // TODO: Fix hlog usage - $log.info("resetMethod: ", this.oldMethod);
        this.critRecord.planCode = this.oldMethod;
        // this.critRecord.percentQty = null;
        // this.critRecord.aql = null;
        this.getAqlSampleListByPlanCode();
        if (this.critRecord.planCode != '1916') {
            this.enableDisableBasedOnPlanCode();
        }
        this.dependentListPopulateDefault();
        // this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '250px');
        }
    }

    changeMeasurementReq () {
        this.toleranceControlDisable = this.critRecord.measurementReq != "T" && this.critRecord.allowAttributeSpecs != "T";
        this.dataChanged();
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.width = '100%';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            this.htmlEditor = instance;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.instTextEdited();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents = [this.instAttachmentBar, this.dmTemplateToolBar];

        const instSettings = this.instAttachmentBar.settings();
        this.instructionAttachSettings = {
            ...instSettings,
            prevAttachGrp: instSettings.attachmentGrp,
            attachmentGrp: this.critRecord.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.critRecord.critCode, "Criteria Instructions", null)
        };

        const dmTemplateSettings = this.dmTemplateToolBar.settings();
        this.dmTemplateAttachmentSettings = {
            ...dmTemplateSettings,
            prevAttachGrp: dmTemplateSettings.attachmentGrp,
            attachmentGrp: this.critRecord.attachmentGrpTemplate,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.critRecord.critCode, "DM Template Toolbar", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.instructionAttachSettings, this.dmTemplateAttachmentSettings],
            this.instAttachmentBar.attachmentService,
            this.instAttachmentBar.lang()
        );
    }
}
