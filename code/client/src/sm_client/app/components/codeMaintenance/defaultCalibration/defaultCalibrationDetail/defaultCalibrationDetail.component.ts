import $log from 'hlog'
import { GtCalCriteriahstResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriahstResponseDTO.model';
import { DefaultListsForCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { GtCalCriteriahstRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriahstRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { DefaultCalibrationService } from './../defaultCalibration.service';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DefaultCalibrationDetailService } from './defaultCalibrationDetail.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GClassCode } from "src/sm_client/app/common/dataservice/domain/gClassCode.model";
import { DefaultCalibrationCommonController } from '../defaultCalibrationCommon.controller';
import { DefaultCalibrationDomain, GtCalCriteriaExtendedType } from '../defaultCalibration.domain';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { SelectionViewType } from '../../../accessControl/acAdministration/acGeneral/motd/motddetail/motdDetail.component';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { GDefectLocation } from 'src/sm_client/app/common/dataservice/domain/gDefectLocation.model';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/gSamplePlans.model';
import { GSampleLevels } from 'src/sm_client/app/common/dataservice/domain/gSampleLevels.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import dxHtmlEditor from 'devextreme/ui/html_editor';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GtCalCriteria } from 'src/sm_client/app/common/dataservice/domain/gtCalCriteria.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { isNullOrEmptyString, isNullOrUndefined, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { Router } from '@angular/router';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

type selectType = {
    label?: string,
    value?: string
}

@Component({
	selector: 'default-calibration-detail',
    templateUrl: './defaultCalibrationDetail.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipTrueFalseValueDirective
    ],})
export class DefaultCalibrationDetail extends DefaultCalibrationCommonController implements OnInit, OnDestroy, AfterViewInit {
    defaultCalibrationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    defaultCalibrationHistoryListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gdtPrimaryList: string[];
    qtyTypeList: string[];
    isDataModified: boolean;
    critRecord: GtCalCriteriaExtendedType;
    isToolNumberDisable: boolean;
    specMinDisable: boolean;
    specMaxDisable: boolean;
    bilateralToleranceDisable: boolean;
    targetDisable: boolean;
    negativeToleranceDisable: boolean;
    positiveToleranceDisable: boolean;
    dataLoading: boolean;
    methodDesc: string;
    classificationCodeDesc: string;
    inspectionLevelDesc: string;
    skillLevelDesc: string;
    numberRowsPerPiece: boolean;
    getValue: Function;
    dmTemplateAttachmentSettings: TipAttachmentSettings
    visibleAttachmentSettings: TipAttachmentSettings;
    EnableDataCapture: Function;
    specificCalibrationQueryWarningMessage: string;
    preloadQtyType: boolean;
    // Tolerance Control radios/inputs are editable when either Measurement Required (measurementReq)
    // OR Show Measurement Limit (allowAttributeSpecs) is checked. Derive on every change-detection pass
    // so we cannot get out of sync with critRecord — previous stored-flag approach got stuck `true`
    // after un-check/re-check cycles, leaving the section locked.
    get toleranceControlDisable(): boolean {
        if (!this.critRecord) {
            return true;
        }
        return !(this.critRecord.measurementReq == "T" || this.critRecord.allowAttributeSpecs == "T");
    }
    measurementReqDisable: boolean;
    measurementShowDisable: boolean;
    critDate: Date;
    skillLevelElementArrayList: SelectionViewType[];
    skillLevelList: GInspSkillLevel[];
    classCodeElementArrayList: selectType[];
    classCodeList: GClassCode[];
    defectLocationList: GDefectLocation[];
    defectLocationElementArrayList: selectType[];
    methodList: GSamplePlans[];
    methodElementArrayList: selectType[];
    levelList: GSampleLevels[];
    inspectionLevelList: GSampleLevels[];
    okExecute: string;
    isScreenReadOnly: boolean;
    htmlEditor: dxHtmlEditor;
    expanded: boolean;
    drawRedBorder: boolean;
    isRequired: boolean;
    defaultCalibrationGridHelper: GridHelper;
    defaultCalibrationGridConfig: TipGridConfig<GtCalCriteria>; 

    @ViewChild(GridComponent) defaultCalibrationDetailDataGrid: GridComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;

    @ViewChild("dmTemplateToolbar") dmTemplateAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("viewTemplateToolbar") visibleAttachmentBar: TipAttachmentBarComponent;
    specificCalibrationHistoryList: GtCalCriteriahstResponseDTO[];
    
    constructor(private defaultCalibrationDetailService: DefaultCalibrationDetailService, public domain: DefaultCalibrationDomain, public tipSharedService: TipSharedService, public defaultCalibrationService: DefaultCalibrationService, router: Router) {
        super("defaultCalibrationDetail", domain, tipSharedService, defaultCalibrationService, router);
        
        this.defaultCalibrationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DEFAULT_CALIBRATION_LIST_GRID_CONTAINER;
        this.defaultCalibrationHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.DEFAULT_CALIBRATION_HISTORY_LIST_GENERIC_NAME;
        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
        this.qtyTypeList = [ "", "P", "L" ];
        this.critRecord = {};

        this.getValue = () => {
            if (this.critRecord && this.critRecord.preloadQtyType == "S") {
                this.numberRowsPerPiece = false;
            } else {
                this.numberRowsPerPiece = true;
            }
        };
        this.EnableDataCapture = () => {
            if (this.critRecord) {
                alert(this.critRecord.measurementType);
            }
        };
        this.critDate = new Date();
        this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            this.loadDataOnScreen();
        } );
        this.updateButtons();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'UPDATE_DOMAIN_OBJ', () => {
            this.updateDomainCritObjectOnTabChange();
        } );

        this.subscribeToEventQueueService(this.domain, 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.isDataModified = false;
            this.emptyDescriptionFields();
            this.loadDataOnScreen();
        } );
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.defaultCalibrationGridHelper = new GridHelper(this.angularDataService, this.defaultCalibrationListGridContainer, this.defaultCalibrationHistoryListGenericName, this.defaultCalibrationDetailDataGrid.getGridInstance());
        this.defaultCalibrationGridConfig = this.listGetGridConfig();
        this.initAttachmentBars();
        this.getEditorConfig();
    }

    initAttachmentBars () {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "IP",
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
            "moduleType":             "IP",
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

        this.setupAttachBars( this.dmTemplateAttachmentSettings );
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.domain.allAttachmentBarSettings = [
            this.dmTemplateAttachmentBar,
            this.visibleAttachmentBar
    ];
        this.domain.dmTemplateAttachmentBar = this.dmTemplateAttachmentBar;
        this.domain.dmTemplateAttachmentSettings = this.dmTemplateAttachmentSettings;
    }

    loadDataOnScreen () {
        let params: GtCalCriteriaSpecificCalibrationRequestDTO = {
            "critCode":     "DFLT",
            "businessUnit": this.userData.businessUnit,
            "active":       true
        };
        this.defaultCalibrationDetailService.getDefaultCalibrationList(params).subscribe(data=>{
            if (data.message) {
                this.specificCalibrationQueryWarningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(this.specificCalibrationQueryWarningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if(!listNullOrEmpty(data.gtCalCriteriaList)) {
                    this.critRecord = data.gtCalCriteriaList[0];
                }
                this.dataLoading = true;
                this.preloadQtyType = true;
                this.measurementReqDisable = true;
                this.measurementShowDisable = false;
                this.specMinDisable = true;
                this.negativeToleranceDisable = true;
                this.targetDisable = true;
                this.bilateralToleranceDisable = true;
                this.specMaxDisable = true;
                this.positiveToleranceDisable = true;
                if ( this.critRecord ) {
                    this.critDate = frmtDateToDate( this.critRecord.critDate );
                    this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                    this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                    this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                    this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                    this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
                    this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
                    this.visibleAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpViewable;
                    this.classCodeChanged();
                    this.skillLevelChanged();
                    this.enableDisableMeasurmentReq();

                    // toleranceControlDisable is now a getter that derives from critRecord — no explicit set needed.
                    this.handleTolearenceTypeSelection();
                    if ( !this.critRecord.isInstTextRevised || this.critRecord.isInstTextRevised == "F" ) {
                        this.loadInstructionMemoText();
                    }
                    this.numberRowsPerPiece = this.critRecord.preloadQtyType == "S" ? false : true;
                }
                this.manageScreenAccess();
                this.getValue();
                setTimeout( () => {
                    this.dataLoading = false;
                }, 300 );
            }
        });
    }

    manageScreenAccess () {
        this.isToolNumberDisable = false;
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = this.domain.modifiedCritRecord || this.isDataModified ? false : true;
        this.domain.accessType = this.userData.menuAccessMap.GTfrmGtDfltCrit477.accessType;
        if ( this.domain.accessType != "E" || isObjectNullOrEmpty(this.critRecord) || (this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            this.preloadQtyType = true;
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
        }
        this.updateButtons();
    }

    changeMeasurementReq () {
        // toleranceControlDisable is a getter — it always reflects current critRecord state, no flag to flip.
        // Both old branches cleared the same three fields, so the if/else collapsed to a single guarded clear.
        if ( !this.dataLoading ) {
            this.critRecord.minimumDecimalPrecision = null;
            this.critRecord.gdtPrimary = null;
            this.critRecord.units2 = null;
        }
        this.dataChanged();
    }

    loadDescriptionListsData () {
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
        let params: DefaultListsForCriteriaRequestDTO = {
            "appliesToModule": "GT"
        };
        return firstValueFrom(this.defaultCalibrationDetailService.getDescriptionListsData(params)).then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.warnClickOK();
                });
                return Promise.reject();
            } else {
                this.classCodeList = data.classCodeList;
                this.skillLevelList = data.skillLevelList;
                this.defectLocationList = data.defectLocationList;
                this.methodList = data.methodList;
                this.levelList = data.inspectionLevelList;
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification" );
                this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel" );
                return Promise.resolve();
            }
        } );
    }

    classCodeChanged () {
        this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        this.dataChanged();
    }

    skillLevelChanged () {
        this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    defaultPreloadDataCaptureInfo () {
        this.critRecord.preloadQtyType = "1";
        this.numberRowsPerPiece = true;
    }

    requiredToolChanged () {
        if ( this.critRecord.toolNumbersRequired == "T" ) {
            this.critRecord.minimumNumberToolsRequired = 1;
            this.isToolNumberDisable = false;
        } else {
            this.critRecord.minimumNumberToolsRequired = 0;
            this.isToolNumberDisable = true;
        }
        this.dataChanged();
    }

    loadInstructionMemoText(): Promise<void> {
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit,
            "useHistory":   'T'
        };
        return new Promise<void>((resolve) => {
            if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
                this.defaultCalibrationDetailService.getMemoText( memoTextReqDto ).subscribe( data => {
                        if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                            this.dataLoading = true;
                            this.critRecord.instText = data.memoHtml;
                        } else {
                            this.critRecord.instText = "";
                        }
                        this.dataLoading = false;
                        resolve();
                    } );
            } else {
                this.critRecord.instText = "";
                resolve();
            }
        });

    }

    generateElementArrayFromObjects ( objectArrayToBeConverted: any, resultElementArrayList: any, fieldName: string ) {
        if ( objectArrayToBeConverted ) {
            resultElementArrayList.length = 0;
            resultElementArrayList.push( "" );
            for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
            }
            resultElementArrayList.sort();
        }
    }

    getFieldValue ( fieldName: string, value: string, indexField: string, listOfObjects: GClassCode[] | GInspSkillLevel[] ) {
        let val = null;
        if ( listOfObjects && value ) {
            let row = listOfObjects.find( ( item ) => {
                return item[indexField] == value;
            } );
            if ( row ) {
                val = row[ fieldName ];
            }
        }
        return val;
    }

    populateDescriptionField ( descToBeSet: string, descProperty: string, codePropertyNeedToBeMatched: string, listOfObjects: GClassCode[] | GInspSkillLevel[] ) {
        let value = this.getFieldValue( descProperty, this.critRecord[codePropertyNeedToBeMatched], codePropertyNeedToBeMatched, listOfObjects );
        this[descToBeSet] = value;
        this.dataChanged();
    }

    visibleAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.dataChanged();
    }

    instAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrp = attachmentGrp;
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            if ( this.isDataModified ) {
                this.domain.modifiedCritRecord = this.critRecord;
            } else {
                this.domain.modifiedCritRecord = this.domain.modifiedCritRecord ? this.domain.modifiedCritRecord : null;
            }
        }
    }

    preloadChanged() {
        if (this.critRecord.preloadQtyType == "1") {
            this.numberRowsPerPiece = true;
            this.critRecord.numberRowsPerPiece = null;
        } else {
            this.numberRowsPerPiece = false;
        }
        this.dataChanged();
    }

    dataChanged () {
        if ( !this.dataLoading ) {
            this.isDataModified = true;
            this.domain.saveDataDisable = false;
        }
    }

    handleTolearenceTypeSelection () {
        if (this.critRecord.toleranceType == "T") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if ( this.critRecord.toleranceType == "D" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "B" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if ( this.critRecord.toleranceType == "U" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
        } else if ( this.critRecord.toleranceType == "N" ) {
            this.specMinDisable = false;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "X" ) {
            this.specMinDisable = true;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "M" ) {
            this.specMinDisable = false;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "R" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = true;
        }
        this.emptyCharecteristicFields();
        this.dataChanged();
    }

    /**
     ** Since input type is "text" in html,
     ** the numeric value is treated as string in browser,
     ** even though we have defined the properties as number.
     ** All the extra logic below is to work around that.
     */
    calculateToleranceFieldValues () {
        if ( !this.dataLoading ) {
            const processedValues = this.handleNumericValues();
            if(!isNaN(processedValues.target)) {
                if(this.critRecord.toleranceType == "B" && !isNaN(processedValues.bilateralTolerance)) {
                    this.critRecord.specMin = this.convertToDecimalPlaces(processedValues.target - processedValues.bilateralTolerance);
                    this.critRecord.specMax = this.convertToDecimalPlaces(processedValues.target + processedValues.bilateralTolerance);
                } else if(this.critRecord.toleranceType == "U" && !isNaN(processedValues.negativeTolerance) && !isNaN(processedValues.positiveTolerance)) {
                    this.critRecord.specMin = this.convertToDecimalPlaces(processedValues.target - processedValues.negativeTolerance);
                    this.critRecord.specMax = this.convertToDecimalPlaces(processedValues.target + processedValues.positiveTolerance);
                }
            }
            this.dataChanged();
        }
    }

    handleNumericValues() {
        //* Number(null) = Number("") = 0
        //* Empty field should not be replaced with 0.
        const processedValues = {
            target              : isNullOrEmptyString(this.critRecord.target) ? NaN : Number(this.critRecord.target),
            bilateralTolerance  : isNullOrEmptyString(this.critRecord.bilateralTolerance) ? NaN : Number(this.critRecord.bilateralTolerance),
            negativeTolerance   : isNullOrEmptyString(this.critRecord.negativeTolerance) ? NaN : Number(this.critRecord.negativeTolerance),
            positiveTolerance   : isNullOrEmptyString(this.critRecord.positiveTolerance) ? NaN : Number(this.critRecord.positiveTolerance)
        }

        this.critRecord.target              = isNaN(processedValues.target) ? this.critRecord.target : this.convertToDecimalPlaces(processedValues.target);
        this.critRecord.bilateralTolerance  = isNaN(processedValues.bilateralTolerance) ? this.critRecord.bilateralTolerance : this.convertToDecimalPlaces(processedValues.bilateralTolerance);
        this.critRecord.negativeTolerance   = isNaN(processedValues.negativeTolerance) ? this.critRecord.negativeTolerance : this.convertToDecimalPlaces(processedValues.negativeTolerance);
        this.critRecord.positiveTolerance   = isNaN(processedValues.positiveTolerance) ? this.critRecord.positiveTolerance : this.convertToDecimalPlaces(processedValues.positiveTolerance);

        return processedValues;
    }

    emptyCharecteristicFields () {
        if ( !this.dataLoading ) {
            this.critRecord.specMin = null;
            this.critRecord.specMax = null;
            this.critRecord.negativeTolerance = null;
            this.critRecord.positiveTolerance = null;
            this.critRecord.bilateralTolerance = null;
            this.critRecord.target = null;
        }
    }

    convertToDecimalPlaces(fieldValue?: number): number {
        if (!isNullOrUndefined(fieldValue) && !isNaN(fieldValue) && this.critRecord.minimumDecimalPrecision != null && this.critRecord.minimumDecimalPrecision > 0 ) {
            return Number(fieldValue.toFixed(this.critRecord.minimumDecimalPrecision));
        }
        return fieldValue;
    }

    openDefaultCalibrationHistory () {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params: GtCalCriteriahstRequestDTO = {
                "critCode":     this.critRecord.critCode,
                "businessUnit": this.critRecord.businessUnit
            };
            this.defaultCalibrationDetailService.getSpecificCalibrationHist(params).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.warnClickOK();
                    });
                } else {
                    showModal( "#specificCalibrationAuditTrailModal" );
                    this.defaultCalibrationGridConfig = this.listGetGridConfig();
                    this.specificCalibrationHistoryList = [];
                    if ( data.gtCalCriteriahst ) {
                        this.specificCalibrationHistoryList = data.gtCalCriteriahst;
                    }
                    setTimeout(() =>{
                        this.defaultCalibrationDetailDataGrid.getGridInstance().refresh();
                    }, 100);
                }
            } );
        }
    }

    listGetGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.defaultCalibrationListGridContainer);
        gridConfig.columns = this.defaultCalibrationDetailService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = this.defaultCalibrationGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.defaultCalibrationGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    cleanup (eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if ( this.checkGoingToStateToSaveModifiedData(transitionInfo) && ( this.isDataModified || this.domain.modifiedCritRecord ) ) {
                    this.warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.warnClickOK();
                    });
                    doLogout = false;
                } else {
                    this.updateDomainCritObjectOnTabChange();
                }

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                doLogout = false;
                break;
        }
        return doLogout;
    }

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    getEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.width = '100%';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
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
        editorConfig.readOnly = this.isScreenReadOnly;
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

    enableDisableMeasurmentReq() {
        this.measurementReqDisable = this.critRecord.measurementType != 'V';
        this.dataChanged();
    }
}// Missing CommonModule export
