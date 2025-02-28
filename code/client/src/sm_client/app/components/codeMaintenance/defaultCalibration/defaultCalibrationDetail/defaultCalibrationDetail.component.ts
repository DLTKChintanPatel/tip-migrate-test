import $log from 'hlog'
import { GtCalCriteriahstResponseDTO } from './../../../../common/dataservice/dto/gtCalCriteriahstResponseDTO.model';
import { DefaultListsForCriteriaRequestDTO } from './../../../../common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from './../../../../common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { GtCalCriteriahstRequestDTO } from './../../../../common/dataservice/dto/gtCalCriteriahstRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from './../../../common/enums-angular';
import { DefaultCalibrationService } from './../defaultCalibration.service';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { DefaultCalibrationDetailService } from './defaultCalibrationDetail.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GClassCode } from "src/sm_client/app/common/dataservice/domain/gClassCode.model";
import { DefaultCalibrationCommonController } from '../defaultCalibrationCommon.controller';
import { DefaultCalibrationDomain } from '../defaultCalibration.domain';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { SelectionViewType } from '../../../accessControl/acAdministration/acGeneral/motd/motddetail/motdDetail.component';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { GDefectLocation } from 'src/sm_client/app/common/dataservice/domain/gDefectLocation.model';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/GSamplePlans.model';
import { GSampleLevels } from 'src/sm_client/app/common/dataservice/domain/GSampleLevels.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import dxHtmlEditor from 'devextreme/ui/html_editor';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GtCalCriteria } from 'src/sm_client/app/common/dataservice/domain/gtCalCriteria.model';
import { DxHtmlEditorComponent } from 'devextreme-angular';

type selectType = {
    label?: string,
    value?: string
}

@Component({
	selector: 'default-calibration-detail',
    templateUrl: './defaultCalibrationDetail.html'
  })
export class DefaultCalibrationDetail extends DefaultCalibrationCommonController implements OnInit, OnDestroy, AfterViewInit {
    defaultCalibrationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    defaultCalibrationHistoryListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gdtPrimaryList: string[];
    qtyTypeList: string[];
    isDataModified: boolean;
    critRecord: any;       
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
    toleranceControlDisable: boolean;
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
    
    constructor(private defaultCalibrationDetailService: DefaultCalibrationDetailService, public domain: DefaultCalibrationDomain, public tipSharedService: TipSharedService, public defaultCalibrationService: DefaultCalibrationService) {
        super("defaultCalibrationDetail", domain, tipSharedService, defaultCalibrationService);
        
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

        let ls = {
            "cricDate": new Date()
        };
        this.critDate = ls.cricDate;


        this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            if (this.domain.doCreateNew) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();
            }
        } );

        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.updateButtons();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'UPDATE_DOMAIN_OBJ', () => {
            this.updateDomainCritObjectOnTabChange();
        } );

        this.subscribeToEventQueueService(this.domain, 'CREATE_NEW_CRIT', () => {
            this.createNewCrit();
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
            this.visibleAttachmentBar,
        ];
        this.domain.dmTemplateAttachmentBar = this.dmTemplateAttachmentBar;
    }

    loadDataOnScreen () {
        let params: GtCalCriteriaSpecificCalibrationRequestDTO = {
            "critCode":     "DFLT",
            "businessUnit": this.userData.businessUnit,
            "active":       true
        };
        this.defaultCalibrationDetailService.getDefaultCalibrationList(params).subscribe(data=>{
            if (data.message) {
                this.specificCalibrationQueryWarningMessage = this.vari[0][data.message] || data.message;
                this.tipSharedService.messageDialogBoxService.show(this.specificCalibrationQueryWarningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.critRecord = this.getCurrentBURelatedCriteria(data.gtCalCriteriaList);

                this.dataLoading = true;
                this.preloadQtyType = true;
                this.toleranceControlDisable = true;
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

                    if (this.critRecord.measurementReq == "T") {
                        this.toleranceControlDisable = false;
                    }
                    this.handleTolearenceTypeSelection();
                    if ( !this.critRecord.isInstTextRevised || this.critRecord.isInstTextRevised == "F" ) {
                        this.loadInstructionMemoText();
                    }
                    this.updateHeaderInfo( this.critRecord );
                    this.numberRowsPerPiece = this.critRecord.preloadQtyType == "S" ? false : true;
                } else {
                    this.domain.deleteDisable = true;
                    this.updateHeaderInfo();
                }
                this.manageScreenAccess();
                this.getValue();
                setTimeout( () => {
                    this.dataLoading = false;
                }, 300 );
            }
        });
    }

    getCurrentBURelatedCriteria(criteriaList: GtCalCriteria[]) {
        if (!criteriaList || criteriaList.length == 0) {
            return;
        }
        return criteriaList.find((element) => (element.businessUnit == this.userData.businessUnit && element.critCode == "DFLT"));
    }

    manageScreenAccess () {
        this.isToolNumberDisable = false;
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = this.domain.modifiedCritRecord || this.isDataModified ? false : true;
        if ( this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != "E" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            this.preloadQtyType = true;
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.domain.deleteDisable = true;
            if ( this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != "E" ) {
                this.domain.createNewDisable = true;
            }
        } else if ( this.domain.modifiedCritRecord || this.isDataModified ) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        } else if ( this.domain.selectedListRow ) {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
        }
        this.updateButtons();
    }

    changeMeasurementReq () {
        if (this.critRecord.measurementReq == "T" || this.critRecord.allowAttributeSpecs == "T") {
            this.toleranceControlDisable = false;
            if ( !this.dataLoading ) {
                this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
            }
        } else {
            this.toleranceControlDisable = true;
            if ( !this.dataLoading ) {
                this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
            }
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

    loadInstructionMemoText () {
        // crit instruction
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return firstValueFrom(this.defaultCalibrationDetailService.getMemoText( memoTextReqDto ))
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.dataLoading = true;
                        this.critRecord.instText = data.memoHtml;
                    } else {
                        this.critRecord.instText = "";
                    }
                    this.dataLoading = false;
                    return Promise.resolve();
                } );
        } else {
            this.critRecord.instText = "";
            return  Promise.resolve();
        }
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

    getFieldValue ( fieldName: string, value: string, indexField: string, listOfObjects: any[] ) {
        let val = null;
        if ( listOfObjects && value ) {
            let row = listOfObjects.find( ( item ) => {
                return item[indexField] == value;
            } );
            if ( row ) {
                val = row[ fieldName ];
            }
        }
        $log.info( "getFieldValue: ", val );
        return val;
    }

    populateDescriptionField ( descToBeSet, descProperty, codePropertyNeedToBeMatched, listOfObjects ) {
        console.log();
        let value = this.getFieldValue( descProperty, this.critRecord[codePropertyNeedToBeMatched], codePropertyNeedToBeMatched, listOfObjects );
        $log.info( "populateDescriptionField: ", value );
        this[descToBeSet] = value;
        this.dataChanged();
    }

    visibleAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.critRecord.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.critRecord.isDmAttachmentRevised = "T";
        this.dataChanged();
    }

    instAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.critRecord.isInstAttachmentRevised = "T";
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

    createNewCrit () {
        this.domain.doCreateNew = false;
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.critRecord = {};
        this.critRecord.measurementType = "A";
        this.critRecord.units2 = "";
        this.critRecord.classification = "";
        this.critRecord.partNumber = null;
        this.critRecord.operationCode = null;
        this.critRecord.processCode = null;
        this.critRecord.customerNumber = null;
        this.critRecord.preloadQtyType = "1";
        this.critRecord.forceCompReplacementCount = 0;
        this.critRecord.attachmentGrpViewable = 0;
        this.critRecord.attachmentGrp = 0;
        this.critRecord.attachmentGrpTemplate = 0;
        this.critRecord.toolNumbersRequired = "F";
        this.critRecord.minimumNumberToolsRequired = 0;
        this.critRecord.allowAttributeSpecs = "F";
        this.critRecord.requireRevision = "F";
        this.critRecord.isReviewTextRevised = "F";
        this.critRecord.prvntIfPriorCritIncmp = "F";
        this.critRecord.critSn = 0;
        this.critRecord.measurementReq = "F";
        this.critRecord.businessUnit = this.userData.businessUnit;
        this.critRecord.accountability = "C";
        this.critRecord.toleranceType = "T";
        this.critRecord.critDate = null;
        this.critDate = null;
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.visibleAttachmentSettings.attachmentGrp = 0;
        this.isToolNumberDisable = true;
        this.critRecord.instText = "";
        this.emptyDescriptionFields();
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();
        this.updateHeaderInfo( this.critRecord );
        if ( this.critRecord.classification ) {
            this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        }
        this.updateButtons();
        this.dataChanged();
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

    calculateToleranceFieldValues () {
        if ( !this.dataLoading ) {
            if ( this.critRecord.toleranceType == "B" && this.critRecord.target != null ) {
                this.critRecord.specMin = parseFloat( this.critRecord.target ) - parseFloat( this.critRecord.bilateralTolerance );
                this.critRecord.specMax = parseFloat( this.critRecord.target ) + parseFloat( this.critRecord.bilateralTolerance );
                this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            }
            if ( this.critRecord.toleranceType == "U" && this.critRecord.target != null ) {
                this.critRecord.specMin = parseFloat( this.critRecord.target ) - parseFloat( this.critRecord.negativeTolerance );
                this.critRecord.specMax = parseFloat( this.critRecord.target ) + parseFloat( this.critRecord.positiveTolerance );
                this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                this.critRecord.negativeTolerance = this.convertToDecimalPlaces( this.critRecord.negativeTolerance );
                this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            }
            this.dataChanged();
        }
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

    convertToDecimalPlaces ( fieldValue ) {
        if ( fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && fieldValue !== '' && this.critRecord.minimumDecimalPrecision != null && this.critRecord.minimumDecimalPrecision > 0 ) {
            return parseFloat( fieldValue ).toFixed( this.critRecord.minimumDecimalPrecision );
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
        gridConfig.columns = this.defaultCalibrationDetailService.getListGridColumns( this.vari[0] );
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
        gridConfig.height = 300;
        
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };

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
        $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                if ( this.checkGoingToStateToSaveModifiedData(transitionInfo) && ( this.isDataModified || this.domain.modifiedCritRecord ) ) {
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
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
                $log.info( "unloadHandler" );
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
}