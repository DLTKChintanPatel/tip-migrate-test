// LINT_TAG A5A4194B7322583FF1D5830712399F64D325B40E8DF83D639B1CAB56DE7304A2
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../riSpecificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';
import { openDataSegmentFindForm } from './../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';

var thisScope;
class SpecificCriteriaDetailController extends SpecificCriteriaController {
    constructor ( riSpecificCriteriaDetailService, dataService, $state, rispecificcriteriadomain, $stateParams, $q, $scope, $location, $timeout, workinstructiondomain, messageDialogBoxService, $compile) {
        super( 'riSpecificCriteriaDetail', dataService, rispecificcriteriadomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $location);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.rispecificcriteriadomain = rispecificcriteriadomain;
        this.workinstructiondomain = workinstructiondomain;
        this.riSpecificCriteriaDetailService = riSpecificCriteriaDetailService;
        this.riSpecificCriteriaHistoryListGridContainer = this.enums.RI_SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.riSpecificCriteriaHistoryListGenericName = this.enums.RI_SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.riSpecificCriteriaHistoryListGridConfig = this.listGetGridConfig(this);
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;
        this.$compile = $compile;
        this.gdtPrimaryList = [ "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];

        var self = this;
        this.timeout = $timeout;
        this.searchOnAssetType = "assetNumber";
        this.moduleType = "RI";

        this.requiredToolsEdit = false;
        this.requiredToolChanged = false;
        this.customEditField = {};
        this.toolNumberBtnDisable = {
            "add":    true,
            "delete": true,
            "save":   true,
            "cancel": true
        };
        thisScope = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "riSpecificCriteriaDetail tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'UPDATE_DOMAIN_OBJ', function ( event, arg ) {
            self.updateDomainCritObjectOnTabChange();
        } );

        $scope.$on( 'CREATE_NEW_CRIT', function ( event, arg ) {
            self.createNewCrit();
        } );

        $scope.$on( 'COPY_HEADER', function ( event, arg ) {
            self.createNewCrit(true);
        } );

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.requiredToolChanged = false;
            self.domain.customDataEdited = false;
            // self.rispecificcriteriadomain.requiredToolsListNeedsLoading = true;
            self.initializeCustomDataVariables();
            self.emptyDescriptionFields();
            self.loadDataOnScreen();
        } );

        this.frequencyTypeList = [ "", "D", "W", "M", "Y" ];
        this.qtyTypeList = [ "", "P", "L" ];
        this.accountabilityValues = [
            { "label": "", "value": "" },
            { "label": "A - Acceptance Report", "value": "A" },
            { "label": "C - Characteristic", "value": "C" },
            { "label": "F - Functional Test", "value": "F" },
            { "label": "P - Product", "value": "P" }
        ];

        this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            this.loadDataOnScreen();
        } );
        if (!this.rispecificcriteriadomain.recordCreationInProcess) {
            this.rispecificcriteriadomain.createNewDisable = false;
            this.rispecificcriteriadomain.deleteDisable = false;
        }

        // $('#instructionsMemo').on("DOMSubtreeModified",function(){
        //     console.log("DOMSubtreeModified: instructionsMemo")
        //     if(!self.dataLoading){
        //         self.critRecord.isInstTextRevised = 'T';
        //         self.critRecord.instText = $( "#instructionsMemo" ).html();
        //         self.dataChanged();
        //     }
        // } );

        $('#frequency').on('input', function () {
            var value = $(this).val();
            if ((value !== '') && (value.indexOf('.') === -1)) {
                $(this).val(Math.max(Math.min(value, 9999), 0));
                self.dataChanged();
            }
        });

        $('#quantity').on('input', function () {
            var value = $(this).val();
            if ((value !== '')) {
                $(this).val(parseFloat(value).toFixed(4));
                self.dataChanged();
            }
        });

        $('#minDecimalPrecision').on('input', function () {
            var value = $(this).val();
            if ((value !== '') && (value.indexOf('.') === -1)) {
                $(this).val(Math.max(Math.min(value, 6), 1));
                self.dataChanged();
            }
        });

        this.riSpecificCriteriaHistoryListGridContainer = this.enums.SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.riSpecificCriteriaHistoryListGenericName = this.enums.SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.riSpecificCriteriaHistoryList = [];

        if (this.$state.current.name.includes("workinstruction")) {
            $("#workInstructionIpSpecificCriteria").addClass("active");
        }

        this.requiredToolsGridContainer = this.enums.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = this.enums.REQUIRED_TOOLS_GENERIC_NAME;

        // if (this.rispecificcriteriadomain.requiredToolsListNeedsLoading) {
        this.rispecificcriteriadomain.requiredToolsList = [];
        // }
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig(this);

        this.initializeCustomDataVariables();
    }

    initAttachmentBars () {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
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
            "isViewOnly":             true,
            "moduleType":             "RI",
            "canInsertAttachment":    true,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "",
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG" ],
            "insertFileOnly":         true
        };

        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": true,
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

        this.scope.$emit('SET_ATTACHMENT_BARS_TO_SAVE', [ this.dmTemplateAttachmentSettings, this.visibleAttachmentSettings, this.instructionAttachSettings ]);
    }

    loadDataOnScreen (fromExternal) {
        let self = this;
        this.dataLoading = true;
        this.isToleranceTypeCustom = false;
        if (!fromExternal) {
            this.critRecord = this.rispecificcriteriadomain.modifiedCritRecord ? angular.copy( this.rispecificcriteriadomain.modifiedCritRecord ) : angular.copy( this.rispecificcriteriadomain.selectedListRow );
        }
        if ( this.critRecord ) {
            this.oldMethod = this.critRecord.planCode;
            this.oldClassification = this.critRecord.classification;
            this.critDate = this.frmtDateToDate( this.critRecord.critDate );
            this.dateExpires = this.critRecord.dateExpires ? this.frmtDateToDate( this.critRecord.dateExpires ) : null;
            // this.prvntIfPriorCritIncmp = this.convertStringToBoolean(this.critRecord.prvntIfPriorCritIncmp);
            // this.requireRevision = this.convertStringToBoolean(this.critRecord.requireRevision);
            // this.firstarticle = this.convertStringToBoolean(this.critRecord.firstarticle);
            // this.rework = this.convertStringToBoolean(this.critRecord.rework);
            // this.engineering = this.convertStringToBoolean(this.critRecord.engineering);
            // this.lotByLot =  this.convertStringToBoolean(this.critRecord.lotByLot);
            // this.measurementReq = this.convertStringToBoolean(this.critRecord.measurementReq);
            // this.allowAttributeSpecs = this.convertStringToBoolean(this.critRecord.allowAttributeSpecs);
            // this.toolNumbersRequired = this.convertStringToBoolean(this.critRecord.toolNumbersRequired);
            this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
            this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
            this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
            this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
            this.instructionAttachSettings.attachmentGrp = this.critRecord.attachmentGrp;
            this.visibleAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpViewable;
            this.dmTemplateAttachmentSettings.businessUnit = this.critRecord.businessUnit;
            this.instructionAttachSettings.businessUnit = this.critRecord.businessUnit;
            this.visibleAttachmentSettings.businessUnit = this.critRecord.businessUnit;
            this.classCodeChanged();
            this.skillLevelChanged();
            this.enableDisableFrequencyFields();
            this.enableDisableMeasurmentReq();
            this.changeMeasurementReq();
            this.handleTolearenceTypeSelection();
            this.isToleranceControlCustom = this.critRecord.toleranceType == "C";
            this.methodChanged();
            if (!this.rispecificcriteriadomain.recordCreationInProcess && this.critRecord.critSn) {
                if (!this.critRecord.isInstTextRevised || this.critRecord.isInstTextRevised == "F") {
                    this.loadInstructionMemoText();
                }
            }
            this.updateHeaderInfo(this.critRecord);
            // if (this.rispecificcriteriadomain.requiredToolsListNeedsLoading) {
            if (!fromExternal) {
                this.getRequiredToolsGridList(this.critRecord);
            }
            // }
            this.handleRequiredToolChanged (true);
            this.pepareCharDimProperties();
        }
        if (!this.rispecificcriteriadomain.recordCreationInProcess) {
            this.manageScreenAccess(fromExternal);
            setTimeout( function () {
                self.dataLoading = false;
            }, 300 );
        } else {
            this.dataLoading = false;
            this.createNewCrit();
        }
    }

    manageScreenAccess () {
        this.isToolNumberDisable = false;
        this.isScreenReadOnly = false;
        this.rispecificcriteriadomain.saveDataDisable = this.rispecificcriteriadomain.recordCreationInProcess ? false : true;
        if ( !this.critRecord || (!this.externalScope && this.rispecificcriteriadomain.accessType != "E")
            || (this.externalScope && !this.externalScope.charDimEnabled)
            || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            this.isToolNumberDisable = true;
            this.rispecificcriteriadomain.deleteDisable = true;
            if (this.rispecificcriteriadomain.accessType != "E") {
                this.rispecificcriteriadomain.createNewDisable = true;
                this.rispecificcriteriadomain.deleteDisable = true;
            }
        } else if (this.rispecificcriteriadomain.recordCreationInProcess) {
            this.rispecificcriteriadomain.createNewDisable = true;
            this.rispecificcriteriadomain.deleteDisable = true;
        }
        this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
        this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
        this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
    }

    convertStringToBoolean ( property ) {
        return property == "T" ? true : false;
    }

    enableDisableFrequencyFields () {
        if ( this.critRecord.periodType == "N" ) {
            this.dateExpiresDisable = true;
            this.quantityDisable = true;
            this.quantityTypeDisable = true;
            this.frequencyDisable = true;
            this.frequencyTypeDisable = true;

            this.critRecord.frequency = null;
            this.critRecord.frequencyType = "";
            this.critRecord.quantity = null;
            this.critRecord.quantityType = "";
            this.critRecord.dateExpires = null;
            this.dateExpires = null;
        } else if ( this.critRecord.periodType == "S" ) {
            this.dateExpiresDisable = true;
            this.quantityDisable = true;
            this.quantityTypeDisable = true;
            this.frequencyDisable = false;
            this.frequencyTypeDisable = false;
            if ( !this.dataLoading ) {
                this.critRecord.frequency = null;
                this.critRecord.frequencyType = "";
            }
            this.critRecord.quantity = null;
            this.critRecord.quantityType = "";
            this.critRecord.dateExpires = null;
            this.dateExpires = null;
        } else if ( this.critRecord.periodType == "Q" ) {
            this.dateExpiresDisable = true;
            this.quantityDisable = false;
            this.quantityTypeDisable = false;
            this.frequencyDisable = true;
            this.frequencyTypeDisable = true;
            if ( !this.dataLoading ) {
                this.critRecord.quantity = 0;
                this.critRecord.quantityType = "";
            }
            this.critRecord.dateExpires = null;
            this.dateExpires = null;
            this.critRecord.frequency = null;
            this.critRecord.frequencyType = "";
        } else if ( this.critRecord.periodType == "E" ) {
            this.dateExpiresDisable = false;
            this.quantityDisable = false;
            this.quantityTypeDisable = false;
            this.frequencyDisable = true;
            this.frequencyTypeDisable = true;
            if ( !this.dataLoading ) {
                this.critRecord.dateExpires = null;
                this.dateExpires = null;
                this.critRecord.quantity = 0;
                this.critRecord.quantityType = "";
            }
            this.critRecord.frequency = null;
            this.critRecord.frequencyType = "";
        }
        this.dataChanged();
    }

    enableDisableMeasurmentReq () {
        this.measurementReqDisable = this.critRecord.measurementType == 'A';
        this.critRecord.measurementReq = this.critRecord.measurementType == 'A' ? "F" : this.critRecord.measurementReq;
        this.defaultPreloadDataCaptureInfo();
        this.dataChanged();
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
                this.critRecord.machineCapable = 'F';
                this.resetMachineData(this.critRecord);
            }
        }

        this.dataChanged();
    }

    resetMachineData(rec) {
        rec.machineDataTestName = null;
        rec.machineDataRetrievalMethod = "S";
        rec.machineDataDeviceId = null;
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
        this.levelElementArrayList = [];
        this.levelElementArrayList = [];
        let deferred = this.$q.defer();
        this.riSpecificCriteriaDetailService.getDescriptionListsData().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#specCriteriaDetailWarningModal" ).modal( "show" );
                deferred.reject();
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
                // this.generateElementArrayFromObjects( this.levelList, this.levelElementArrayList, "inspectionLevel",  "inspLevelName");
                if (this.critRecord && this.critRecord.planCode) {
                    this.dependentListPopulateDefault();
                }
                deferred.resolve();
            }
        } );
        return deferred.promise;
    }

    isPlanCodeSpecial () {
        switch (this.critRecord.planCode) {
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

    classCodeChanged () {
        // this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        if ( this.critRecord.planCode == "1916" ) {
            if ( this.critRecord.classification && this.getFieldValue( "classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList ) ) {
                this.getAqlSampleListByPlanCode();
                this.enableDisableBasedOnPlanCode();
                this.dependentListPopulateDefault();
                this.oldClassification = this.critRecord.classification;
            } else {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "classCodeReset";
                angular.element( "#specCriteriaDetailWarningModal" ).modal( "show" );
            }
        } else {
            this.oldClassification = this.critRecord.classification;
        }
        this.dataChanged();
    }

    skillLevelChanged () {
        // this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    methodChanged () {
        if ( this.critRecord.planCode == "1916" ) {
            if ( !this.critRecord.classification || !this.getFieldValue( "classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList ) ) {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                angular.element( "#specCriteriaDetailWarningModal" ).modal( "show" );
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

    frequencyChanged(val) {
        console.log(val);
        if (this.critRecord.frequency < 0 || this.critRecord.frequency > 9999) {
            return false;
        }
        this.dataChanged();
    }

    resetClassification () {
        this.critRecord.classification = this.oldClassification;
    }

    resetMethod () {
        $log.info( "resetMethod: ", this.oldMethod );
        this.critRecord.planCode = this.oldMethod;
        // this.critRecord.inspectionLevel = null;
        // this.critRecord.percentQty = null;
        // this.critRecord.aql = null;
        this.getAqlSampleListByPlanCode();
        if (this.critRecord.planCode != '1916') {
            this.enableDisableBasedOnPlanCode();
        }
        this.dependentListPopulateDefault();
        // this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
    }

    inspectLevelChanged () {
        $log.info( "inspectLevelChanged" );
        // this.populateDescriptionField( "inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList );
        this.dataChanged();
    }

    dependentListPopulateDefault () {
        // dependent on planCode and classification
        let cls = this.critRecord.classification;
        let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
        let pcode = this.critRecord.planCode;
        let tarr;
        switch ( pcode ) {
            case "1916": {
                let tempArray = this.classCodeList.filter( item => item.classCriticalityCode );
                this.generateElementArrayFromObjects( tempArray, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList.filter( item => item.planCode == "1916" );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName" );

                if (!tarr.map(item => item.inspectionLevel).includes(this.critRecord.inspectionLevel)) {
                    switch (level) {
                        case 'Minor':
                            this.critRecord.inspectionLevel = this.rispecificcriteriadomain.riSetup.initMinorSampLvl1916;
                            break;
                        case 'Major':
                            this.critRecord.inspectionLevel = this.rispecificcriteriadomain.riSetup.initMajorSampLvl1916;
                            break;
                        case 'Critical':
                            tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                            this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
                            this.critRecord.inspectionLevel = "1916-VII";
                            break;
                        default:
                            break;
                    }
                } else if (level == 'Critical') {
                    tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                    this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
                    this.critRecord.inspectionLevel = "1916-VII";
                }

                // this.populateDescriptionField( "inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList );
                break;
            }
            case "Z14":
            default: {
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList.filter( item => item.planCode == pcode || (!this.isPlanCodeSpecial() && !item.planCode) );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName" );
                break;
            }
        }
    }

    enableDisableBasedOnPlanCode () {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        this.percentQtyDisable = false;
        if ( this.critRecord.planCode == "%" || this.critRecord.planCode == "F" ) {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
            this.percentQtyDisable = false;
        } else if ( this.critRecord.planCode == "Z14" ) {
            if ( this.rispecificcriteriadomain.riSetup.lockoutZCritAql == "T" ) {
                this.aqlDisable = true;
            } else {
                this.aqlDisable = false;
            }

            if ( this.rispecificcriteriadomain.riSetup.lockoutZCritInspLevel == "T" ) {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
            this.percentQtyDisable = true;
        } else if ( this.critRecord.planCode == "1916" ) {
            if ( !this.critRecord.classification || !this.getFieldValue( "classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList ) ) {
                this.aqlDisable = true;
                this.inspectionLevelDisable = true;
                this.percentQtyDisable = true;
            } else {
                let cls = this.critRecord.classification;
                let level = this.getFieldValue("classCriticalityCode", cls, "classification", this.classCodeList);
                switch (level) {
                    case 'Minor':
                    case 'Major':
                    case 'Critical':
                        this.aqlDisable = true;
                        this.percentQtyDisable = true;
                        break;
                    default:
                        this.aqlDisable = false;
                        this.percentQtyDisable = false;
                        break;
                }
            }
        } else if ( this.critRecord.planCode == "AUTO") {
            this.percentQtyDisable = true;
        }
    }

    defaultPreloadDataCaptureInfo () {
        if (!this.dataLoading) {
            if ( this.critRecord.measurementType == "A" ) {
                this.critRecord.preloadQtyType = "1";
            } else if ( this.critRecord.measurementType == "V" ) {
                this.critRecord.preloadQtyType = "M";
            }
        }
    }

    handleRequiredToolChanged (load) {
        if ( this.critRecord.toolNumbersRequired == "T" ) {
            if (!load) {
                this.critRecord.minimumNumberToolsRequired = 1;
            }
            this.isToolNumberDisable = this.isScreenReadOnly;
            this.toolNumberBtnDisable.add = false;
            this.toolNumberBtnDisable.delete = false;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        } else {
            if (!load) {
                this.critRecord.minimumNumberToolsRequired = 0;
            }
            this.isToolNumberDisable = true;
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        }
        this.dataChanged();
    }

    loadInstructionMemoText () {
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            return this.riSpecificCriteriaDetailService.getMemoText(memoTextReqDto)
                .then(data => {
                    if (data && data.memoHtml !== null && data.memoHtml !== "") {
                        this.instructionMemoText = data.memoHtml;
                        this.dataLoading = true;
                        this.critRecord.instText = this.instructionMemoText;
                    } else {
                        this.critRecord.instText = "";
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                });
        } else {
            this.critRecord.instText = "";
            deferred.resolve();
        }

        return deferred.promise;
    }

    getAqlSampleListByPlanCode () {
        var deferred = this.$q.defer();
        if ( this.critRecord && this.critRecord.planCode && this.critRecord.businessUnit ) {
            let params = {
                "businessUnit": this.critRecord.businessUnit,
                "planCode":     this.critRecord.planCode
            };
            this.riSpecificCriteriaDetailService.getAqlSampleList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#specCriteriaDetailWarningModal" ).modal( "show" );
                    deferred.reject();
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
                    deferred.resolve();
                }
            } );
        }
        return deferred.promise;
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted, resultElementArrayList, fieldName, fieldDesc, includeBlank = true ) {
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

    getFieldValue ( fieldName, value, indexField, listOfObjects ) {
        let val = null;
        if ( listOfObjects && value ) {
            let row = listOfObjects.find( function ( item ) {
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

    visibleAttachmentSaveEvent(attachmentGrp) {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.critRecord.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent ( attachmentGrp ) {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.critRecord.isDmAttachmentRevised = "T";
        this.dataChanged();
    }

    instAttachmentSaveEvent ( attachmentGrp ) {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.critRecord.isInstAttachmentRevised = "T";
        this.dataChanged();
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            //update minimum number assets required

            if ( this.isDataModified && !this.isScreenReadOnly ) {
                if (this.critRecord.toolNumbersRequired == "T"  && this.critRecord.minimumNumberToolsRequired == 0) {
                    this.critRecord.minimumNumberToolsRequired = 1;
                }
                if (this.critRecord.toolNumbersRequired == "T" && this.domain.requiredToolsList.length > this.critRecord.minimumNumberToolsRequired) {
                    this.critRecord.minimumNumberToolsRequired = this.domain.requiredToolsList.length;
                }
                // this.assignBooleanFieldToStringProperty();
                this.critRecord.dateExpires = this.dateToFrmtDate( this.critRecord.dateExpires );
                // this.rispecificcriteriadomain.requiredToolsList = this.rispecificcriteriadomain.requiredToolsList;
                this.rispecificcriteriadomain.modifiedCritRecord = this.critRecord;
            } else {
                this.rispecificcriteriadomain.modifiedCritRecord = this.rispecificcriteriadomain.modifiedCritRecord ? this.rispecificcriteriadomain.modifiedCritRecord : null;
            }
            // this.rispecificcriteriadomain.requiredToolsListNeedsLoading = false;
        }
    }

    // assignBooleanFieldToStringProperty(){
    //     this.critRecord.prvntIfPriorCritIncmp = this.convertBooleanPropertiesToString(this.prvntIfPriorCritIncmp);
    //     this.critRecord.requireRevision = this.convertBooleanPropertiesToString(this.requireRevision);
    //     this.critRecord.firstarticle = this.convertBooleanPropertiesToString(this.firstarticle);
    //     this.critRecord.rework = this.convertBooleanPropertiesToString(this.rework);
    //     this.critRecord.engineering = this.convertBooleanPropertiesToString(this.engineering);
    //     this.critRecord.lotByLot =  this.convertBooleanPropertiesToString(this.lotByLot);
    //     this.critRecord.measurementReq = this.convertBooleanPropertiesToString(this.measurementReq);
    //     this.critRecord.allowAttributeSpecs = this.convertBooleanPropertiesToString(this.allowAttributeSpecs);
    //     this.critRecord.toolNumbersRequired = this.convertBooleanPropertiesToString(this.toolNumbersRequired);
    // }

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.rispecificcriteriadomain.saveDataDisable = false;
            this.rispecificcriteriadomain.createNewDisable = true;
            this.rispecificcriteriadomain.deleteDisable = true;
            if (this.externalScope) {
                this.externalScope.critRecordEdited = true;
            }
        }
        this.critRecord.dateExpires = this.dateExpires;
    }

    setDfltMachineDataTestName() {
        if (this.critRecord && this.isNullOrEmpty(this.critRecord.machineDataTestName) && this.critRecord.machineCapable == "T") {
            this.critRecord.machineDataTestName = ( !this.isNullOrEmpty(this.critRecord.critCode) && !this.isNullOrEmpty(this.critRecord.critSn) ) ? this.critRecord.critCode + " - " + this.critRecord.critSn : "";
        } else if (this.critRecord && this.critRecord.machineCapable != "T") {
            this.resetMachineData(this.critRecord);
        }
        this.dataChanged();
    }

    createNewCrit (isFromCopyHeader) {//vm.domain.currentSelectedRevision.inspTypeDflt
        this.rispecificcriteriadomain.recordCreationInProcess = true;
        if (isFromCopyHeader) {
            this.rispecificcriteriadomain.headerDisable = true;
        }
        this.rispecificcriteriadomain.deleteDisable = true;
        this.rispecificcriteriadomain.createNewDisable = true;
        this.critRecord = {};
        this.critRecord.measurementType = "A";
        this.critRecord.planCode = this.rispecificcriteriadomain.riSetup.sampMthdDflt ? this.rispecificcriteriadomain.riSetup.sampMthdDflt : "";
        this.critRecord.aql = this.rispecificcriteriadomain.riSetup.aqlDflt ? this.rispecificcriteriadomain.riSetup.aqlDflt : "";
        this.critRecord.inspectionLevel = this.rispecificcriteriadomain.riSetup.inspLevelDflt ? this.rispecificcriteriadomain.riSetup.inspLevelDflt : "";
        this.critRecord.units2 = this.rispecificcriteriadomain.riSetup.defUnits ? this.rispecificcriteriadomain.riSetup.defUnits : "";
        this.critRecord.classification = this.rispecificcriteriadomain.riSetup.dfltClassification ? this.rispecificcriteriadomain.riSetup.dfltClassification : "";
        this.critRecord.firstarticle = this.rispecificcriteriadomain.riSetup.inspTypeDflt == "F" ? "T" : "F";
        this.critRecord.lotByLot = this.rispecificcriteriadomain.riSetup.inspTypeDflt == "L" ? "T" : "F";
        this.critRecord.periodicInsp = this.rispecificcriteriadomain.riSetup.inspTypeDflt == "P" ? "T" : "F";
        this.critRecord.sourceInsp = "F";
        this.critRecord.appliesToCertify = "F";
        this.critRecord.engineering = this.rispecificcriteriadomain.riSetup.inspTypeDflt == "E" ? "T" : "F";
        this.critRecord.partNumber = this.getPartNumberBasedOnState();
        this.critRecord.operationCode = null;
        this.critRecord.processCode = null;
        this.critRecord.customerNumber = this.userData.restrictCustomer ? this.userData.restrictCustomer : null;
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
        this.critRecord.ipCriteriaPk = 0;
        this.critRecord.critSn = 0;
        this.critRecord.measurementReq = "F";
        this.critRecord.businessUnit = this.userData.businessUnit;
        this.critRecord.periodType = "N";
        this.critRecord.accountability = "C";
        this.critRecord.critStatus = this.getCritStatusBasedOnParams();
        this.critRecord.toleranceType = "T";
        this.critRecord.dateExpires = null;
        this.critRecord.machineCapable = "F";
        this.critRecord.machineDataRetrievalMethod = "S";
        this.dateExpires = null;
        this.critRecord.critDate = null;
        this.critDate = null;
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.visibleAttachmentSettings.attachmentGrp = 0;
        this.dmTemplateAttachmentSettings.businessUnit = this.critRecord.businessUnit;
        this.instructionAttachSettings.businessUnit = this.critRecord.businessUnit;
        this.visibleAttachmentSettings.businessUnit = this.critRecord.businessUnit;
        this.isToolNumberDisable = true;
        this.oldMethod = this.rispecificcriteriadomain.riSetup.sampMthdDflt ? this.rispecificcriteriadomain.riSetup.sampMthdDflt : "";
        this.oldClassification = null;
        this.rispecificcriteriadomain.requiredToolsList = [];
        if (isFromCopyHeader) {
            this.copyHeaderFromCurrentRecord();
        }
        this.critRecord.instText = "";
        this.emptyDescriptionFields();
        this.enableDisableFrequencyFields();
        this.enableDisableMeasurmentReq();
        this.changeMeasurementReq();
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();
        this.updateHeaderInfo( this.critRecord );
        if ( this.critRecord.planCode ) {
            // this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
            this.getAqlSampleListByPlanCode();
            this.enableDisableBasedOnPlanCode();
            this.dependentListPopulateDefault();
        }
        // if ( this.critRecord.classification ) {
        //     this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        // }
        this.manageScreenAccess();
        this.dataChanged();
        this.isToleranceControlCustom = false;
    }

    copyHeaderFromCurrentRecord() {
        this.critRecord.operationCode = this.rispecificcriteriadomain.selectedListRow.operationCode;
        this.critRecord.partNumber = this.rispecificcriteriadomain.selectedListRow.partNumber;
        this.critRecord.processCode = this.rispecificcriteriadomain.selectedListRow.processCode;
        this.critRecord.stepOrder = this.rispecificcriteriadomain.selectedListRow.stepOrder;
        this.critRecord.stepOrderSub = this.rispecificcriteriadomain.selectedListRow.stepOrderSub;
        this.critRecord.partRevision = this.rispecificcriteriadomain.selectedListRow.partRevision;
        this.critRecord.customerNumber = this.rispecificcriteriadomain.selectedListRow.customerNumber;
        this.critRecord.supplier = this.rispecificcriteriadomain.selectedListRow.supplier;
        this.critRecord.siteCode = this.rispecificcriteriadomain.selectedListRow.siteCode;
    }

    getCritStatusBasedOnParams () {
        let critStatus = "";
        if ( this.rispecificcriteriadomain.riSetup.reqCritApproval == "F" ) {
            critStatus = "A";
        } else {
            critStatus = "W";
        }

        return critStatus;
    }

    handleTolearenceTypeSelection () {
        if ( this.critRecord.toleranceType == "T" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
            this.positionDimEnabled = true;
        } else if ( this.critRecord.toleranceType == "D" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
            this.positionDimEnabled = true;
        } else if ( this.critRecord.toleranceType == "B" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
            this.positionDimEnabled = true;
        } else if ( this.critRecord.toleranceType == "U" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
            this.positionDimEnabled = true;
        } else if ( this.critRecord.toleranceType == "N" ) {
            this.specMinDisable = false;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
            this.positionDimEnabled = true;
        } else if ( this.critRecord.toleranceType == "X" ) {
            this.specMinDisable = true;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
            this.positionDimEnabled = true;
        } else if ( this.critRecord.toleranceType == "M" ) {
            this.specMinDisable = false;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
            this.positionDimEnabled = true;
        } else if (this.critRecord.toleranceType == "C") {
            this.specMinDisable = false;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
            this.positionDimEnabled = true;
        } else if (this.critRecord.toleranceType == "P") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
            this.positionDimEnabled = false;
            this.critRecord.gdtPrimary = "#";
        }
        this.emptyCharecteristicFields();
        this.dataChanged();
    }

    calculateToleranceFieldValues() {
        if (!this.dataLoading) {
            if (this.critRecord.toleranceType == "B" && this.critRecord.target != null) {
                this.critRecord.specMin = parseFloat(this.critRecord.target) - parseFloat(this.critRecord.bilateralTolerance);
                this.critRecord.specMax = parseFloat(this.critRecord.target) + parseFloat(this.critRecord.bilateralTolerance);
                this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
                this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
                this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
            }
            if (this.critRecord.toleranceType == "U" && this.critRecord.target != null) {
                this.critRecord.specMin = parseFloat(this.critRecord.target) - parseFloat(this.critRecord.negativeTolerance);
                this.critRecord.specMax = parseFloat(this.critRecord.target) + parseFloat(this.critRecord.positiveTolerance);
                this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
                this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
                this.critRecord.negativeTolerance = this.convertToDecimalPlaces(this.critRecord.negativeTolerance);
                this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
            }
            this.dataChanged();
        }
    }

    emptyCharecteristicFields() {
        if (!this.dataLoading) {
            this.critRecord.specMin = null;
            this.critRecord.specMax = null;
            this.critRecord.negativeTolerance = null;
            this.critRecord.positiveTolerance = null;
            this.critRecord.bilateralTolerance = null;
            this.critRecord.target = null;
            this.critRecord.dimXMax = null;
            this.critRecord.dimXMin = null;
            this.critRecord.dimYMax = null;
            this.critRecord.dimYMin = null;
        }
    }

    convertToDecimalPlaces(fieldValue) {
        let precision = this.critRecord.minimumDecimalPrecision ? this.critRecord.minimumDecimalPrecision : 0;
        let newValue = fieldValue;
        if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && fieldValue !== '' && precision > 0) {
            let power = Math.pow(10, precision);
            newValue = (Math.round(parseFloat(newValue) * power) / power).toFixed(precision);
        } else if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && fieldValue !== '' && precision == 0) {
            let power = Math.pow(10, 6);
            newValue = (Math.round(parseFloat(newValue) * power) / power).toFixed(6);
        }
        return Number(newValue);
    }

    openRiCriteriaHistory() {
        if (this.critRecord && this.critRecord.critSn > 0) {
            let params = {
                "critSn":       this.critRecord.critSn,
                "businessUnit": this.critRecord.businessUnit
            };
            this.riSpecificCriteriaDetailService.getRiSpecificCriteriaHistory(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#specCriteriaDetailWarningModal").modal("show");
                } else {
                    angular.element("#criteriaAuditTrailModal").modal("show");
                    this.auditMemoText = "";
                    this.riSpecificCriteriaHistoryList = [];
                    if (data.riCriteriaRecords) {
                        this.riSpecificCriteriaHistoryList = data.riCriteriaRecords;
                        getGridInstance(this.riSpecificCriteriaHistoryListGridContainer).refresh();
                        getGridInstance(this.riSpecificCriteriaHistoryListGridContainer).repaint();
                    }
                }
            });
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riSpecificCriteriaDetailService.getListGridColumns( this.vari[0] );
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
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.riSpecificCriteriaHistoryListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows(this.riSpecificCriteriaHistoryList[0], false);
                let rowData = e.component.getSelectedRowsData(0)[0];
                if (rowData) {
                    self.loadAuditInstructionMemoText(rowData);
                }
            } else {
                self.loadAuditInstructionMemoText(selectedRows[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.loadAuditInstructionMemoText(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.riSpecificCriteriaHistoryListGridContainer, self.riSpecificCriteriaHistoryListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riSpecificCriteriaHistoryListGridContainer, self.riSpecificCriteriaHistoryListGenericName, self.gridConfigList, self.vari[0], false );
        };
        return gridConfig;
    }

    loadAuditInstructionMemoText (rowData) {
        let memoTextReqDto = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         rowData.instMtsn,
            "businessUnit": rowData.businessUnit
        };
        this.auditTextAttachSettings.attachmentGrp = rowData.attachmentGrp;
        this.auditTextAttachSettings.businessUnit = rowData.businessUnit;
        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.dataService.getMemoText( memoTextReqDto )
                .then( data => {
                    this.auditMemoText = data.data.text;
                } );
        } else {
            this.auditMemoText = "";
        }
    }

    getAuditEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.auditMemoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.requiredToolChanged || this.isDataModified) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#specCriteriaDetailWarningModal' ).modal( 'show' );
                }
                // if (this.requiredToolChanged || (this.checkGoingToStateToSaveModifiedData()  && (this.isDataModified || this.rispecificcriteriadomain.modifiedCritRecord))) {
                //     event.preventDefault();
                //     this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                //     angular.element( '#specCriteriaDetailWarningModal' ).modal( 'show' );
                // } else {
                //     this.updateDomainCritObjectOnTabChange();
                // }
                doLogout = false;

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
                this.resetMethod();
                break;
            case "classCodeReset":
                this.resetClassification();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    getPartNumberBasedOnState() {
        let partNumber = null;
        if (this.$state.current.name.includes("workinstruction")) {
            partNumber = (this.workinstructiondomain.workInstructions.header && this.workinstructiondomain.workInstructions.header.partNumber) ?  this.workinstructiondomain.workInstructions.header.partNumber : partNumber;
        }
        return partNumber;
    }

    toggleSpcCriteria() {
        angular.element("#specCriteriaSpcCritModal").modal("show");
    }

    createSpcCriteria() {
        this.critRecord.spcCritSn = -1;
        this.dataChanged();
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownSn":    fieldData,
                "drilldownValue": "SPEC",
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    instTextEdited() {
        this.critRecord.isInstTextRevised = 'T';
        this.dataChanged();
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (this.critRecord && rowData && rowData[0]) {
            this.critRecord.componentPartNumber = rowData[0].partNumber;
            this.dataChanged();
        }
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        angular.element('#assetNumberQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            if (this.rispecificcriteriadomain.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolNum;
            }).length > 0) {
                this.showWarningMessage("THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolNum;
            this.assetRecordType = 'N';
            this.requiredToolChanged = true;
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        angular.element('#assetFamilyQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            if (this.rispecificcriteriadomain.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolFamily;
            }).length > 0) {
                this.showWarningMessage("THE_SELECTED_ASSET_FAMILY_ALREADY_EXISTS", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolFamily;
            this.assetRecordType = 'F';
        }
    }

    openSearchOnTypeFindForm(showOrHide) {
        if (showOrHide == "hideOkay") {
            angular.element('#assetTypeModal').modal('hide');
            if (this.searchOnAssetType == "assetNumber") {
                angular.element("#assetNumberQuery").modal("show");
                openAssetNumberFindForm(this, false);
            } else {
                angular.element("#assetFamilyQuery").modal("show");
                openAssetFamilyFindForm(this, false);
            }
        } else {
            angular.element('#assetTypeModal').modal(showOrHide);
        }
    }

    handleAssetType() {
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

    requiredToolsListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riSpecificCriteriaDetailService.getrequiredToolsGridColumns( this.vari[0] );
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'assetName') {
                    col.editCellTemplate = (container, options) => {
                        let templtet = `<div class="row"><div class="col-sm-10"><input type="text" class="form-control"`;
                        templtet += `class="form-control input-sm" `;
                        templtet += `ng-model="vm.customEditField.assetName" ng-disabled = "true"/>`;
                        templtet += `</div><div ng-hide="vm.isScreenReadOnly" class="col-sm-1 text-center">`;
                        templtet += `<i class="fa fa-ellipsis-v text-center cell-findform" ng-click = "vm.openSearchOnTypeFindForm('show')">`;
                        templtet += `</i></div>`;
                        container.append(self.$compile(templtet)(self.scope));
                    };
                }
            });
        };

        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        };

        gridConfig['editing'] = {
            "mode": 'column',
        };

        gridConfig.onRowInserted = (e) => {

        };

        gridConfig.onRowRemoved = (e) => {
        };

        gridConfig.onSelectionChanged = (e) => {

        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.reToolsEditRowIndex = e.rowIndex;
                if (this.critRecord.toolNumbersRequired === 'F') return;
                if (gridDoubleClick(e)) {
                    this.requiredToolsEdit = true;
                    self.customEditField.assetName = e.data.assetName;
                    e.component.editRow(e.rowIndex);
                    this.toolNumberBtnDisable.add = true;
                    this.toolNumberBtnDisable.delete = true;
                    this.toolNumberBtnDisable.save = false;
                    this.toolNumberBtnDisable.cancel = false;
                }
            }
        };

        //Setup the data items
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        gridConfig.height = 300;
        gridConfig.pageSize = 10;

        return gridConfig;
    }

    addNewRequiredTool() {
        this.requiredToolChanged = true;
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
        this.customEditField.assetName = "";
        this.searchOnAssetType = "assetNumber";
        let datagrid = getGridInstance(this.requiredToolsGridContainer);
        datagrid.addRow();
    }

    deleteRequiredTool() {
        this.requiredToolChanged = false;
        this.rispecificcriteriadomain.requiredToolsList.splice(this.reToolsEditRowIndex, 1);
        if (this.rispecificcriteriadomain.requiredToolsList.length == 0) this.toolNumberBtnDisable.delete = true;

        this.dataChanged();
    }

    saveRequiredToolRecord() {
        if (!this.requiredToolsEdit) {
            let NewRecord = {};
            NewRecord.assetName = this.customEditField.assetName;
            NewRecord.assetType = this.assetRecordType;
            this.rispecificcriteriadomain.requiredToolsList.push(angular.copy(NewRecord));
            this.customEditField.assetName = '';
            this.assetRecordType = '';
            if (this.critRecord.minimumNumberToolsRequired < this.rispecificcriteriadomain.requiredToolsList.length) {
                this.critRecord.minimumNumberToolsRequired = this.critRecord.minimumNumberToolsRequired + 1;
            }
        } else {
            this.requiredToolsEdit = false;
            this.rispecificcriteriadomain.requiredToolsList[this.reToolsEditRowIndex].assetName = this.customEditField.assetName;
            this.rispecificcriteriadomain.requiredToolsList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
        }
        if (this.externalScope) {
            this.critRecord.requiredToolsList = this.rispecificcriteriadomain.requiredToolsList;
        }

        this.cancelEdit();
        this.dataChanged();
    }

    cancelEdit() {
        let datagrid = getGridInstance(this.requiredToolsGridContainer);
        datagrid.cancelEditData();
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
        this.requiredToolChanged = false;
    }

    disableCustomFunction() {
        return this.critRecord ? this.critRecord.toleranceType == 'C' ?  (this.isScreenReadOnly  ? true : false) : true : true;
    }

    initializeCustomDataVariables() {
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
        this.customDataCalcGridContainer = "riSpecificCritCustomDataGridContainer";
        this.editCustomDataRow = false;
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
        this.numOfCurrentCustomRows = this.customDataCalcGridData.length;
        this.currentCustomGrid = null;
        this.domain.segmentRecord = {};
        this.domain.customDataEdited = false;
    }

    getCustomDataCalcGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "allowEditing": true,
                "caption":      lang.TEST_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing": true,
                "caption":      lang.DISPLAY_ORDER
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang.FINAL,
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'valueDesc',
                "caption":   lang.VALUE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang.RETRIEVAL_METHOD,
                "lookup":    {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang.DEVICE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMin',
                "caption":   lang.TOLERANCE_MIN
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMax',
                "caption":   lang.TOLERANCE_MAX
            },
            {
                "alignment": 'center',
                "dataField": 'formula',
                "caption":   lang.FORMULA,
                "minWidth":  300
            }
        ];
        return columns;
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'true'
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
            var dataGrid = getGridInstance(this.customDataCalcGridContainer);
            this.customDataCalcGridInstance = e.component;
        };
        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.dataIndex ]);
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

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'testName') {
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.testName,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                }
                            });
                    };
                }
            });
        };

        gridConfig.onRowClick = ( e ) => {
        };

        gridConfig['onRowUpdated'] = (e) => {
            self.editCustomDataRow = true;
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    addNewRowToCustomDataCalc() {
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

    clickDelete() {
        let rowKeys = this.customDataCalcGridInstance.getSelectedRowKeys();
        let self = this;
        if (rowKeys.length > 0) {
            let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        angular.forEach(rowKeys, (row, key) => {
                            $log.info('clickDelete row', row);
                            let index = self.customDataCalcGridData.indexOf(row);
                            if (index == self.customDataCalcGridData.length - 1 && self.customDataCalcGridData.length > 1) {
                                self.customDataCalcGridData[self.customDataCalcGridData.length - 2].finalChekbox = "T";
                                self.customDataCalcGridData[self.customDataCalcGridData.length - 2].retrievalMethod = "Formula";
                                self.customDataCalcGridData[self.customDataCalcGridData.length - 2].valueDesc = "Custom Data Calculation";
                            }
                            self.customDataCalcGridData.splice(index, 1);
                            this.editCustomDataRow = true;
                        });
                    }
                });
        }
    }

    cancelCustomDataChanges() {
        this.customDataCalcGridData = angular.copy(this.currentCustomGrid);
        this.editCustomDataRow = false;
    }

    disableCustomDataOp() {
        return this.selectedElementType ? this.selectedElementType.id != 'customDataCalculation' : true;
    }

    loadCustomElements() {
        this.customDataCalcGridData = [];
        this.editCustomDataRow = false;
        let params = {
            "moduleFk":   this.critRecord.riCriteriaPk,
            "moduleRev":  this.critRecord.critRev,
            "moduleName": "RIS",
        };
        this.customDataCaptureView = {};
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            if (!this.currentCustomGrid) {
                this.currentCustomGrid = [];
                return this.dataService.getAllCustomElements(params).then(data => {
                    angular.element("#customDataCalcModal").modal("show");
                    let message = data.data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    } else {
                        if (data.data.elements && data.data.elements.length > 0) {
                            this.customDataCaptureView = data.data.elements[0];
                            this.customDataCaptureView.id = this.customDataCaptureView.elementId;
                            //Convert String to JSON object
                            if (this.customDataCaptureView.attributes) {
                                let lData = JSON.parse(this.customDataCaptureView.attributes);
                                lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
                                lData.tempNumMinValue = angular.copy(lData.numMinValue);
                                lData.numMaxValue = null;
                                lData.numMinValue = null;
                                for (let key in lData) {
                                    this.customDataCaptureView[key] = lData[key];
                                }
                            }
                            if (this.customDataCaptureView.elementType === 'customDataCalculation') {
                                this.customDataCalcGridData = this.customDataCaptureView.customGrid ? this.customDataCaptureView.customGrid : [];
                                this.currentCustomGrid = angular.copy(this.customDataCalcGridData);
                                this.domain.segmentRecord = this.customDataCaptureView;
                            }
                        } else {
                            this.createNewCustomElement();
                        }
                    }
                });
            } else {
                this.customDataCalcGridData = angular.copy(this.currentCustomGrid);
                angular.element("#customDataCalcModal").modal("show");
            }
        }
        return Promise.resolve();
    }

    createNewCustomElement() {
        this.domain.segmentRecord = {
            "guiElementsPk":      0,
            "businessUnit":       this.userData.businessUnit,
            "moduleName":         "RIS",
            "loginId":            this.userData.loginId,
            "elementType":        "customDataCalculation",
            "label":              this.critRecord.critCode + " - " + this.critRecord.critSn,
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

    saveCustomDataChanges() {
        //Attributes for custom data calculation
        let customDataCalcDataGrid = getGridInstance(this.customDataCalcGridContainer);
        customDataCalcDataGrid.saveEditData().then(() => {
            let customAttributes = {};
            if (this.customDataCalcGridData && this.customDataCalcGridData.length > 0) {
                let index = 0;
                for (; index < this.customDataCalcGridData.length ;) {
                    let row = this.customDataCalcGridData[index];
                    if (row.retrievalMethod == "Formula" && row.formula == "") {
                        let warningMessage = this.vari[0].A_FORMULA_IS_MISSING_ON_THE_CUSTOM_DATA_COLLECTION_RECORD;
                        warningMessage = warningMessage.replace("%1%", this.domain.segmentRecord.label);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return;
                    } else if ((row.retrievalMethod == "Static" || row.retrievalMethod == "Polling") && row.testName == "") {
                        let warningMessage = this.vari[0].PLEASE_ENTER_A_TEST_NAME_BEFORE_CONTINUING;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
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
            this.currentCustomGrid = angular.copy(this.customDataCalcGridData);
            this.editCustomDataRow = false;
            this.domain.saveDataDisable = false;
            this.domain.customDataEdited = true;
            this.isDataModified = true;
        });
    }

    customModalClickOk() {
        if (this.editCustomDataRow) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( '#specCriteriaDetailWarningModal' ).modal( 'show' );
        } else {
            angular.element('#customDataCalcModal').modal('hide');
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.width = '100%';
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            self.htmlEditor = instance;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.instTextEdited();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.critRecord.instText',
            "readOnly": 'vm.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '250px');
        }
    }

    testConnection() {
        if (this.vari[0].GET_REQUEST_URL_PREFIX && this.vari[0].GET_REQUEST_URL_PREFIX != null) {
            let url = this.vari[0].GET_REQUEST_URL_PREFIX;
            let params = {
                "deviceId":      this.critRecord.machineDataDeviceId ? this.critRecord.machineDataDeviceId : "",
                "testName":      this.critRecord.machineDataTestName ? this.critRecord.machineDataTestName : "",
                "orderNumber":   "",
                "operationCode": ""
            };
            this.dataService.getInspectMachineFuncResponse(url, params).then(data=>{
                if (data.message) {
                    this.messageDialogBoxService.show(this.vari[0].CONNECTION_FAILED + "\n " + message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.messageDialogBoxService.show(this.vari[0].CONNECTION_SUCCESS, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }, response => {
                this.messageDialogBoxService.show(this.vari[0].CONNECTION_FAILED, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        }
    }

    pepareCharDimProperties() {
        let charDimProperties;
        if (this.isNullOrEmptyString(this.critRecord.charDimensionProperties)) {
            charDimProperties = {};
        } else {
            charDimProperties = JSON.parse(this.critRecord.charDimensionProperties);
            this.critRecord.dimXMax = charDimProperties.dimXMax;
            this.critRecord.dimXMin = charDimProperties.dimXMin;
            this.critRecord.dimYMax = charDimProperties.dimYMax;
            this.critRecord.dimYMin = charDimProperties.dimYMin;
        }
    }

    charDimPropertiesChanged() {
        this.domain.charDimPropertiesChanged = true;
        this.dataChanged();
    }
}

export function openCriteriaFromExternal (pageScope, critRecord) {
    thisScope.externalScope = pageScope;
    thisScope.critRecord = critRecord;
    thisScope.isDataModified = false;
    thisScope.requiredToolChanged = false;
    thisScope.domain.customDataEdited = false;

    if (!thisScope.rispecificcriteriadomain) {
        thisScope.rispecificcriteriadomain = {};
    }

    thisScope.rispecificcriteriadomain.requiredToolsList = critRecord.requiredToolsList ? critRecord.requiredToolsList : [];

    thisScope.initializeCustomDataVariables();
    thisScope.emptyDescriptionFields();
    thisScope.loadDataOnScreen(true);
}

export default SpecificCriteriaDetailController;
