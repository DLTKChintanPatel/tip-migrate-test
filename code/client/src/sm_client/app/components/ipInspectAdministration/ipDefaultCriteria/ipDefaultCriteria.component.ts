import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { IpCriteriaMod, IpDefaultCriteriaDomain } from "./ipDefaultCriteria.domain";
import { IpDefaultCriteriaService } from "./ipDefaultCriteria.service";
import { GClassCode } from "src/sm_client/app/common/dataservice/domain/gClassCode.model";
import { GInspSkillLevel } from "src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model";
import { GDefectLocation } from "src/sm_client/app/common/dataservice/domain/gDefectLocation.model";
import { GSamplePlans } from "src/sm_client/app/common/dataservice/domain/gSamplePlans.model";
import { GSampleLevels } from "src/sm_client/app/common/dataservice/domain/gSampleLevels.model";
import dxHtmlEditor from "devextreme/ui/html_editor";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DefectLocationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/defectLocationFindForm/defectLocationFindForm.component";
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from "devextreme-angular";
import BaseComponentController from "../../baseComponent.controller";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    selector: 'ip-default-criteria',
    templateUrl: './ipDefaultCriteria.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        FormsModule,
        DefectLocationFindFormComponent,
        TipAttributeDirectivesModule
    ]
})
export default class IpDefaultCriteria extends BaseComponentController implements OnInit, OnDestroy {

    ipDefaultCriteriaService: IpDefaultCriteriaService;
    ipDefaultCriteriaDomain: IpDefaultCriteriaDomain;
    isScreenReadOnly: boolean;
    critRecord: IpCriteriaMod;
    recordEdited: boolean;
    dataLoading: boolean;
    dmTemplateAttachmentSettings: TipAttachmentSettings;
    visibleAttachmentSettings: TipAttachmentSettings;
    instructionAttachSettings: TipAttachmentSettings;
    gdtPrimaryList: string[];
    dateApproved: Date;
    dateCompleted: Date;
    dateNextLoad: Date;
    hostLastImportDate: Date;
    critDate: Date;
    dateExpires: Date;
    instructionMemoText: string;
    skillLevelElementArrayList: string[];
    skillLevelList: GInspSkillLevel[];
    classCodeElementArrayList: string[];
    classCodeList: GClassCode[];
    defectLocationList: GDefectLocation[];
    defectLocationElementArrayList: GSamplePlans[];
    methodList: GSamplePlans[];
    methodElementArrayList: string[];
    levelList: GSampleLevels[];
    levelElementArrayList: elementType[];
    okExecute: string;
    aqlArrayList: aqlType[] = [];
    aqlDisable : boolean;
    inspectionLevelDisable : boolean;
    percentageQtyDisable : boolean;
    aql: aqlType;
    measurementReqDisable: boolean;
    specMinDisable: boolean;
    specMaxDisable: boolean;
    bilateralToleranceDisable: boolean;
    positiveToleranceDisable: boolean;
    negativeToleranceDisable: boolean;
    targetDisable : boolean;
    htmlEditor: dxHtmlEditor;
    expanded: boolean;
    methodDesc: string;
    classificationCodeDesc: string;
    skillLevelDesc: string;
    inspectionLevelDesc: string;
    toleranceControlDisable: boolean;
   
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;

    @ViewChild("instructionAttachment") instructionAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("dmTemplateAttachment") dmTemplateAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("visibleAttachment") visibleAttachmentBar: TipAttachmentBarComponent;

    defectLocationFindForm = new LazyLoadedChildHelper<DefectLocationFindFormComponent>();
    @ViewChild(DefectLocationFindFormComponent) set defectLocationFindFormInit(element: DefectLocationFindFormComponent) {
        this.defectLocationFindForm.componentSetter(element);
    }

    constructor(ipDefaultCriteriaService: IpDefaultCriteriaService, ipDefaultCriteriaDomain: IpDefaultCriteriaDomain, tipSharedService: TipSharedService, router: Router) {

        super("ipDefaultCriteria", tipSharedService.angularDataService, tipSharedService.navigationService, ipDefaultCriteriaDomain, tipSharedService, router);

        this.ipDefaultCriteriaDomain = ipDefaultCriteriaDomain;
        this.ipDefaultCriteriaService = ipDefaultCriteriaService;
        this.ipDefaultCriteriaDomain.allAttachmentBarComponents = [];
        this.gdtPrimaryList = this.getGdtPrimaryList();
        this.critRecord = {};

        if (this.userData.menuAccessMap.IPfrmIpDefaultCriteria121.accessType == 'E') {
            if (this.userData.masterBusinessUnit && this.userData.masterBusinessUnit != this.userData.businessUnit) {
                this.isScreenReadOnly = true;
            } else {
                this.isScreenReadOnly = false;
            }
        } else {
            this.isScreenReadOnly = true;
        }

        this.initAttachmentBars();
        this.activate();

        

    }
    
    ngOnInit() {
        super.onInit();
        this.ipDefaultCriteriaDomain.onBusinessUnitUpdated(this.userData);
    }

    ngAfterViewInit() {
        this.getEditorConfig();
        this.ipDefaultCriteriaDomain.allAttachmentBarComponents = [
            this.dmTemplateAttachmentBar,
            this.visibleAttachmentBar,
            this.instructionAttachmentBar
        ];
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    getGdtPrimaryList() {
        return [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
    }

    activate() {
        this.getIpSetup();
        this.getDefaultCriteria();
    }

    getIpSetup () {
        if ( !this.ipDefaultCriteriaDomain.ipSetup || !this.ipDefaultCriteriaDomain.ipSetup.ipsetupSn ) {
            this.ipDefaultCriteriaService.getIpSetup( ).subscribe( data => {
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.warnClickOK();
                    });
                } else {
                    this.ipDefaultCriteriaDomain.ipSetup = data.ipSetup;
                }
            } );
        }
    }

    minimalDecimalKeyPress(e) {
       return e.target.value.length < 1 && e.charCode >= 48 && e.charCode <= 57 ;
    }

    getDefaultCriteria() {
        let params = {
            "critSn":       1,
            "parentBu":     this.userData.masterBusinessUnit,
            "businessUnit": this.userData.businessUnit
        };
        this.ipDefaultCriteriaService.getIpDefaultCriteria(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.warnClickOK();
                });
                this.isScreenReadOnly = true;
                this.menuAccess();
            } else {
                this.ipDefaultCriteriaDomain.critRecord = lodash.cloneDeep(this.critRecord);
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

    convertToDecimalPlaces ( fieldValue?: number ) {

        let precision = this.critRecord.minimumDecimalPrecision ? this.critRecord.minimumDecimalPrecision : 0;
        let newValue = fieldValue.toString();
        if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision > 0) {
            let power = Math.pow(10, precision);
            //fieldValue = parseFloat(fieldValue).toFixed(this.critRecord.minimumDecimalPrecision);
            newValue = (Math.round(parseFloat(newValue) * power) / power).toFixed(precision);
        } else if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue)  && precision == 0) {
            let power = Math.pow(10, 6);
            newValue = (Math.round(parseFloat(newValue) * power) / power).toFixed(6);
        }
        return Number(newValue);
    }

    menuAccess() {
        this.dmTemplateAttachmentSettings = { ...this.dmTemplateAttachmentSettings, isViewOnly: this.isScreenReadOnly,  canInsertAttachment: !this.isScreenReadOnly };
        this.visibleAttachmentSettings    = { ...this.visibleAttachmentSettings,    isViewOnly: this.isScreenReadOnly,  canInsertAttachment: !this.isScreenReadOnly };
        this.instructionAttachSettings    = { ...this.instructionAttachSettings,    isViewOnly: this.isScreenReadOnly,  canInsertAttachment: !this.isScreenReadOnly };
    }

    initAttachmentBars() {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "IP",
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
            "moduleType":             "IP",
            "canInsertAttachment":    false,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit,
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "bmp" ],
            "insertFileOnly":         true
        };

        this.instructionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
        };

        this.setupAttachBars(this.dmTemplateAttachmentSettings);
        this.setupAttachBars(this.visibleAttachmentSettings);
        this.setupAttachBars(this.instructionAttachSettings);
    }

    loadDataOnScreen() {
        let self = this;
        this.dataLoading = true;
        if (this.critRecord) {
            this.critRecord.isInstTextRevised = "F";
            this.dateApproved = frmtDateToDate(this.critRecord.dateApproved);
            this.dateCompleted = frmtDateToDate(this.critRecord.dateCompleted);
            this.dateNextLoad = frmtDateToDate(this.critRecord.dateNextLoad);
            this.hostLastImportDate = frmtDateToDate(this.critRecord.hostLastImportDate);
            this.critDate = frmtDateToDate(this.critRecord.critDate);
            this.dateExpires = this.critRecord.dateExpires ? frmtDateToDate(this.critRecord.dateExpires) : null;

            this.dmTemplateAttachmentSettings = { ...this.dmTemplateAttachmentSettings, attachmentGrp: this.critRecord.attachmentGrpTemplate };
            this.instructionAttachSettings    = { ...this.instructionAttachSettings,    attachmentGrp: this.critRecord.attachmentGrp };
            this.visibleAttachmentSettings    = { ...this.visibleAttachmentSettings,    attachmentGrp: this.critRecord.attachmentGrpViewable };
      
            this.classCodeChanged();
            this.skillLevelChanged();
            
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
        if (this.critRecord.planCode == "1916") {
            this.dependentListPopulateDefault();
        }
        this.dataChanged();
    }

    skillLevelChanged() {
        this.dataChanged();
    }

    inspectLevelChanged () {
        this.dataChanged();
    }

    dataChanged() {
        if (!this.dataLoading) {
            this.recordEdited = true;
        }
    }

    preloadQtyTypeChanged(): void {
        if (this.critRecord.preloadQtyType != "S") {
            this.critRecord.numberRowsPerPiece = null;
        }
        this.dataChanged();
    }

    loadInstructionMemoText() {
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "IP",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.userData.masterBusinessUnit ? this.userData.masterBusinessUnit : this.userData.businessUnit
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            return firstValueFrom(this.ipDefaultCriteriaService.getMemoText(memoTextReqDto))
                .then(data => {
                    if (data && data.memoHtml !== null && data.memoHtml !== "") {
                        this.instructionMemoText = data.memoHtml;
                        this.dataLoading = true;
                        this.critRecord.instText = this.instructionMemoText;
                    } else {
                        this.critRecord.instText = "";
                    }
                    this.dataLoading = false;
                    return Promise.resolve();
                });
        } else {
            this.critRecord.instText = "";
            return Promise.resolve();
        }

    }

    saveRecord() {
        this.critRecord.instText = this.removeHeadAndBodyTagsFromHTML(this.critRecord.instText);
        if (this.ipDefaultCriteriaDomain.recordCreationInProcess) {
            if (!this.critRecord.critCode || this.critRecord.critCode.trim() == '') {
                let warningMessage = this.lang().ENTER_CRIT_CODE_BEFORE_CONTINUING;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.warnClickOK();
                })
                return;
            }
        }
        if (!this.validateCriteriaBeforeSaving()) {
            return;
        }
        this.saveDataToDb();
    }

    removeHeadAndBodyTagsFromHTML(memoText) {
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
        TipAttachmentBarComponent.saveAttachmentBars(this.ipDefaultCriteriaDomain.allAttachmentBarComponents).then(() => {
            // TODO: Fix hlog usage - $log.info("saveDataToDb");
            this.critRecord.dateApproved = dateToFrmtDateDetailedWithoutAmPm(this.critRecord.dateApproved, false);
            this.critRecord.dateCompleted = dateToFrmtDateDetailedWithoutAmPm(this.critRecord.dateCompleted, false);
            this.critRecord.dateNextLoad = dateToFrmtDate(this.critRecord.dateNextLoad);
            this.critRecord.hostLastImportDate = dateToFrmtDate(this.critRecord.hostLastImportDate);
            this.critRecord.critDate = dateToFrmtDate(this.critRecord.critDate);
            this.critRecord.dateExpires = this.critRecord.dateExpires ? dateToFrmtDate(this.critRecord.dateExpires) : null;
            let params = {
                "critRecord":   this.critRecord,
                "businessUnit": this.userData.businessUnit,
                "parentBu":     this.userData.masterBusinessUnit
            };
            this.ipDefaultCriteriaService.updateIpDefaultCriteriaRecord(params).subscribe(data => {
                this.updateDmWhereUsedList();
                // TODO: Fix hlog usage - $log.info("saveDataToDb result: ", data);
                console.log(data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.warnClickOK();
                    });
                } else {
                    this.activate();
                }
            });
        });
    }

    cancelEdit() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.ipDefaultCriteriaDomain.allAttachmentBarComponents).then(() => {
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

        return firstValueFrom(this.ipDefaultCriteriaService.getIpCommCritDescriptionListsData()).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => { this.warnClickOK()})
                return Promise.reject();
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
                return Promise.resolve();
            }
        });
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted?: any[], resultElementArrayList?: any, fieldName?: string, fieldDesc?: string, includeBlank = true ) {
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
            if (!this.critRecord.classification) {
                let warningMessage = this.lang().CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.warnClickOK();
                })
                return;
            }
        }
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        this.dataChanged();
    }

    getAqlSampleListByPlanCode() {

        if (this.critRecord && this.critRecord.planCode && this.critRecord.businessUnit) {
            let params = {
                "businessUnit": this.critRecord.businessUnit,
                "planCode":     this.critRecord.planCode
            };
            return firstValueFrom(this.ipDefaultCriteriaService.getAqlSampleList(params)).then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.warnClickOK();
                    })
                    return Promise.reject();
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
                    return Promise.resolve();
                }
            });
        }
      
    }

    enableDisableBasedOnPlanCode() {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        if (this.critRecord.planCode == "%" || this.critRecord.planCode == "F") {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
            this.aql = null;
        } else if (this.critRecord.planCode == "Z14") {
            if (this.ipDefaultCriteriaDomain.ipSetup.lockoutZCritAql == "T") {
                this.aqlDisable = true;
            } else {
                this.aqlDisable = false;
            }

            if (this.ipDefaultCriteriaDomain.ipSetup.lockoutZCritInspLevel == "T") {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
        } else if (this.critRecord.planCode == "1916") {
            let cls = this.critRecord.classification;
            let level = this.getFieldValue("classCriticalityCode", cls, "classification", this.classCodeList);
            switch (level) {
                case 'Minor':
                case 'Major':
                case 'Critical':
                    this.aqlDisable = true;
                    // this.percentageQtyDisable = true;
                    break;
                default:
                    this.aqlDisable = false;
                    // this.percentageQtyDisable = false;
                    break;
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
        let tarr;
        switch (pcode) {
            case "1916": {
                let tempArray = lodash.cloneDeep(this.classCodeList);
                this.generateElementArrayFromObjects(tempArray, this.classCodeElementArrayList, "classification", "description");

                tarr = this.levelList.filter(item => item.planCode == "1916");
                this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");

                switch (level) {
                    case 'Minor':
                        if (!this.dataLoading) {
                            this.critRecord.inspectionLevel = this.ipDefaultCriteriaDomain.ipSetup.initMinorSampLvl1916;
                        }
                        break;
                    case 'Major':
                        if (!this.dataLoading) {
                            this.critRecord.inspectionLevel = this.ipDefaultCriteriaDomain.ipSetup.initMajorSampLvl1916;
                        }
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                        this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
                        this.critRecord.inspectionLevel = "1916-VII";
                        break;
                    default:
                        break;
                }

                break;
            }
            case "Z14":
            default:
                this.generateElementArrayFromObjects(this.classCodeList, this.classCodeElementArrayList, "classification", "description");
                tarr = this.levelList.filter(item => item.planCode == pcode);
                this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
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
        if (!this.dataLoading) {
            this.emptyCharecteristicFields();
            this.dataChanged();
        }
    }

    getFieldValue(fieldName?: string, value?: string, indexField?: string, listOfObjects?: GClassCode[]) {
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

    warnClickOK () {
        switch (this.warningMessage) {
            case this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE'):
                setTimeout(() => this.doFocus('#numberRowsPerPiece'), 10);
                break;
            default:
                break;
        }
    }

    validateCriteriaBeforeSaving() {
        let isValid = true;
        if (this.critRecord.planCode == '1916' && !this.critRecord.classification) {
            isValid = false;
            let warningMessage = this.lang().ENTER_CLASSIFICATION_CODE;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
             this.warnClickOK()
            })
        } else if (this.critRecord.planCode == '1916' && !this.critRecord.inspectionLevel) {
            isValid = false;
            let warningMessage = this.lang().ENTER_INSPECTION_LEVEL;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.warnClickOK()
               })
        } else if (this.checkIfNoMethodSpecified()) {
            let warningMessage = this.lang().PLEASE_ENTER_A_VALID_SAMPLE_METHOD_BEFORE_CONTINUING;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.warnClickOK()
               })
            isValid = false;
        } else if (this.checkIfNoQuantityOrPercentageSpecified()) {
            let warningMessage = "";
            if (this.critRecord.planCode == 'F') {
                 warningMessage = this.lang().SPECIFY_A_VALID_SAMPLING_QUANTITY;
            } else {
                 warningMessage = this.lang().SPECIFY_A_VALID_SAMPLING_PERCENTAGE;
            }
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
               this.warnClickOK()
            })
            isValid = false;
        } else if (this.critRecord.planCode == '1916'
             && this.getFieldValue("classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList) != 'Critical'
             && this.levelElementArrayList.length > 0 && this.critRecord.inspectionLevel == this.levelElementArrayList[this.levelElementArrayList.length - 1].value) {
            let warningMessage = this.getVariMessage('CLASSCODE_REQUIRED_1916');
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.warnClickOK()
               })
            isValid = false;
        } else if (this.critRecord.preloadQtyType == 'S' && (!this.critRecord.numberRowsPerPiece || this.critRecord.numberRowsPerPiece < 1)) {
            let warningMessage = this.getVariMessage('PLEASE_SPECIFY_THE_NUMBER_OF_ROWS_PER_PIECE');
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.warnClickOK()
               })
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

    visibleAttachmentSaveEvent(attachmentGrp?: number) {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.critRecord.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent(attachmentGrp?: number) {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.critRecord.isDmAttachmentRevised = "T";
        this.dataChanged();
    }

    instAttachmentSaveEvent(attachmentGrp?: number) {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.critRecord.isInstAttachmentRevised = "T";
        this.dataChanged();
    }

    //Find Form

    openDefectLocationFindForm() {
        this.defectLocationFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    defectLocationFindFormGridClickOK(selectedRow: GDefectLocation[]) {
        this.critRecord.defectLocation = selectedRow[0].defectLocation;
        this.dataChanged();
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.width = '100%';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            self.htmlEditor = instance;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.instTextEdited();
                }
            });
            removeFontOnPasteFromHtml(quillInstance);
        };
        editorConfig.bindingOptions = {
            "value":    'this.critRecord.instText',
            "readOnly": 'this.isScreenReadOnly',
            "disabled": 'false'
        };
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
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

    orderAqlList() {
        return this.aqlArrayList.sort((a,b) => {
            return a.order > b.order ? 1 : a.order === b.order ? 0 : -1
        })
    }

    updateDmWhereUsedList(): void {
        if (this.ipDefaultCriteriaDomain.allAttachmentBarComponents && this.ipDefaultCriteriaDomain.allAttachmentBarComponents.length > 0) {
            // First update all attachment bars with prevAttachGrp
            this.ipDefaultCriteriaDomain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.ipDefaultCriteriaDomain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp
                };
            });

            // Update specific bars
            const instructionIdx = this.ipDefaultCriteriaDomain.allAttachmentBarComponents.indexOf(this.instructionAttachmentBar);
            if (instructionIdx !== -1) {
                this.ipDefaultCriteriaDomain.allAttachmentBarSettings[instructionIdx] = {
                    ...this.ipDefaultCriteriaDomain.allAttachmentBarSettings[instructionIdx],
                    attachmentGrp: this.critRecord.attachmentGrp,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, this.critRecord.critCode, "Criteria Instructions", null)
                };
            }

            const dmTemplateIdx = this.ipDefaultCriteriaDomain.allAttachmentBarComponents.indexOf(this.dmTemplateAttachmentBar);
            if (dmTemplateIdx !== -1) {
                this.ipDefaultCriteriaDomain.allAttachmentBarSettings[dmTemplateIdx] = {
                    ...this.ipDefaultCriteriaDomain.allAttachmentBarSettings[dmTemplateIdx],
                    attachmentGrp: this.critRecord.attachmentGrpTemplate,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null, this.critRecord.critCode, "DM Template Toolbar", null)
                };
            }

            const visibleIdx = this.ipDefaultCriteriaDomain.allAttachmentBarComponents.indexOf(this.visibleAttachmentBar);
            if (visibleIdx !== -1) {
                this.ipDefaultCriteriaDomain.allAttachmentBarSettings[visibleIdx] = {
                    ...this.ipDefaultCriteriaDomain.allAttachmentBarSettings[visibleIdx],
                    attachmentGrp: this.critRecord.attachmentGrpViewable
                };
            }

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.ipDefaultCriteriaDomain.allAttachmentBarSettings,
                this.ipDefaultCriteriaDomain.allAttachmentBarComponents[0].attachmentService,
                this.ipDefaultCriteriaDomain.allAttachmentBarComponents[0].lang()
            );
        }
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

type aqlType = {
    order?: number,
    aql?: string
}

type elementType = {
    value?: string,
    label?: string
}
