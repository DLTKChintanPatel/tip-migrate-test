// LINT_TAG 687DE8439E67ABC434998A31455A94439F0065318F290E09DAC2979E0D1C076A
'use strict';
import $log from 'hlog';
import RiCommonCriteriaController from '../riCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';
import { openDataSegmentFindForm } from './../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';

class RiCommonCriteriaDetailController extends RiCommonCriteriaController {
    constructor ( riCommonCriteriaDetailService, dataService, $state, ricommoncriteriadomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, $compile ) {
        super( 'riCommonCriteriaDetail', dataService, ricommoncriteriadomain, riCommonCriteriaDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.domain = ricommoncriteriadomain;
        this.riCommonCriteriaDetailService = riCommonCriteriaDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;
        this.$compile = $compile;
        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];

        var self = this;
        this.timeout = $timeout;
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

        $scope.$on( 'tip:logout', () => {
            $log.info( "specificCriteriaDetail tip:logout" );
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

        // $scope.$on( 'CHECK_DATA_MODIFIED', function ( event, arg ) {
        //     self.checkIfDataChanged();
        // } );

        $scope.$on( 'CREATE_NEW_CRIT', function ( event, arg ) {
            self.createNewCrit();
        } );

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            // self.domain.requiredToolsListNeedsLoading = true;
            self.isDataModified = false;
            self.requiredToolChanged = false;
            self.emptyDescriptionFields();
            self.loadDataOnScreen();
        } );

        this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            this.loadDataOnScreen();
        } );
        if (!this.domain.recordCreationInProcess) {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
        }

        // $('#instructionsMemo').on("DOMSubtreeModified",function(){
        //     console.log("DOMSubtreeModified: instructionsMemo")
        //     if(!self.dataLoading){
        //         self.critRecord.isInstTextRevised = 'T';
        //         self.critRecord.instText = $( "#instructionsMemo" ).html();
        //         self.dataChanged();
        //     }
        // } );

        // $('#frequency').on('input', function () {
        //     var value = $(this).val();
        //     if ((value !== '') && (value.indexOf('.') === -1)) {
        //         $(this).val(Math.max(Math.min(value, 9999), 0));
        //         self.dataChanged();
        //     }
        // });

        // $('#quantity').on('input', function () {
        //     var value = $(this).val();
        //     if ((value !== '')) {
        //         $(this).val(parseFloat(value).toFixed(4));
        //         self.dataChanged();
        //     }
        // });

        $('#minDecimalPrecision').on('input', function () {
            var value = $(this).val();
            if ((value !== '') && (value.indexOf('.') === -1)) {
                $(this).val(Math.max(Math.min(value, 6), 1));
                self.dataChanged();
            }
        });

        this.initializeCustomDataVariables();

        this.riCommonCriteriaHistoryListGridContainer = this.enums.RI_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.riCommonCriteriaHistoryListGenericName = this.enums.RI_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.riCommonCriteriaHistoryList = [];
        this.riCommonCriteriaHistoryListGridConfig = this.listGetHistoryGridConfig(this);

        this.requiredToolsGridContainer = this.enums.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = this.enums.REQUIRED_TOOLS_GENERIC_NAME;

        // if (this.domain.requiredToolsListNeedsLoading) {
        this.domain.requiredToolsList = [];
        // }
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig(this);
        this.isToleranceTypeCustom = false;
    }

    initAttachmentBars () {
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
            // "allowedFileTypes":    [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "PNG", "bmp" ]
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
        this.domain.allAttachmentBarSettings = [
            this.dmTemplateAttachmentSettings,
            this.visibleAttachmentSettings,
            this.instructionAttachSettings,
            this.auditTextAttachSettings
        ];
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.isToleranceTypeCustom = false;
        this.accountabilityValues = [
            { "label": "", "value": "" },
            { "label": "A - Acceptance Report", "value": "A" },
            { "label": "C - Characteristic", "value": "C" },
            { "label": "F - Functional Test", "value": "F" },
            { "label": "P - Product", "value": "P" }
        ];
        // this.critRecord = this.domain.modifiedCritRecord ? angular.copy( this.domain.modifiedCritRecord ) : angular.copy( this.domain.selectedListRow );
        if ( this.domain.selectedListRow ) {
            this.oldMethod = this.domain.selectedListRow.planCode;
            this.oldClassification = this.domain.selectedListRow.classification;
            this.critDate = this.frmtDateToDate( this.domain.selectedListRow.critDate );
            // this.dateExpires = this.domain.selectedListRow.dateExpires ? this.frmtDateToDate( this.domain.selectedListRow.dateExpires ) : null;
            // this.domain.selectedListRow.specMin = this.convertToDecimalPlaces(this.domain.selectedListRow.specMin);
            // this.domain.selectedListRow.specMax = this.convertToDecimalPlaces(this.domain.selectedListRow.specMax);
            // this.domain.selectedListRow.bilateralTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.bilateralTolerance);
            // this.domain.selectedListRow.bilateralTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.bilateralTolerance);
            // this.domain.selectedListRow.target = this.convertToDecimalPlaces(this.domain.selectedListRow.target);
            this.dmTemplateAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrpTemplate;
            this.dmTemplateAttachmentSettings.businessUnit = this.domain.selectedListRow.businessUnit;
            this.instructionAttachSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.instructionAttachSettings.businessUnit = this.domain.selectedListRow.businessUnit;
            this.visibleAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrpViewable;
            this.visibleAttachmentSettings.businessUnit = this.domain.selectedListRow.businessUnit;
            this.classCodeChanged();
            this.skillLevelChanged();
            // this.enableDisableFrequencyFields();
            this.enableDisableMeasurmentReq();
            this.changeMeasurementReq();
            this.handleTolearenceTypeSelection();
            this.isToleranceTypeCustom = this.domain.selectedListRow.toleranceType == "C";
            this.methodChanged();
            if (!this.domain.recordCreationInProcess) {
                if (!this.domain.selectedListRow.isInstTextRevised || this.domain.selectedListRow.isInstTextRevised == "F") {
                    this.loadInstructionMemoText();
                } else {
                    this.instructionMemoText = this.domain.selectedListRow.instText;
                }
            }
            // this.updateHeaderInfo(this.domain.selectedListRow)
            // if (this.domain.requiredToolsListNeedsLoading) {
            this.getRequiredToolsGridList(this.domain.selectedListRow);
            // }
            this.handleRequiredToolChanged ();
        }
        if (!this.domain.recordCreationInProcess) {
            this.manageScreenAccess();
            setTimeout( function () {
                self.dataLoading = false;
            }, 300 );
        } else {
            this.dataLoading = false;
            this.createNewCrit();
        }
    }

    manageScreenAccess () {
        // this.isToolNumberDisable = false;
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

    enableDisableMeasurmentReq () {
        this.measurementReqDisable = this.domain.selectedListRow.measurementType == 'A';
        this.domain.selectedListRow.measurementReq = this.domain.selectedListRow.measurementType == 'A' ? "F" : this.domain.selectedListRow.measurementType;
        this.defaultPreloadDataCaptureInfo();
        this.setDfltMachineDataTestName();
        this.dataChanged();
    }

    changeMeasurementReq() {
        if (this.domain.selectedListRow.measurementReq != "T" && this.domain.selectedListRow.allowAttributeSpecs != "T") {
            this.toleranceControlDisable = true;
            this.domain.selectedListRow.machineCapable = 'F';
            this.resetMachineData(this.domain.selectedListRow);
        } else {
            this.toleranceControlDisable = false;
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
        let deferred = this.$q.defer();
        this.riCommonCriteriaDetailService.getCommCritDescriptionListsData().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#riCommonCriteriaDetailWarningModal" ).modal( "show" );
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
                if (this.domain.selectedListRow && this.domain.selectedListRow.planCode) {
                    this.dependentListPopulateDefault();
                }
                deferred.resolve();
            }
        } );
        return deferred.promise;
    }

    isPlanCodeSpecial () {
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

    classCodeChanged () {
        // this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        if ( this.domain.selectedListRow.planCode == "1916" ) {
            if ( this.domain.selectedListRow.classification && this.getFieldValue( "classCriticalityCode", this.domain.selectedListRow.classification, "classification", this.classCodeList ) ) {
                this.getAqlSampleListByPlanCode();
                this.enableDisableBasedOnPlanCode();
                this.dependentListPopulateDefault();
                this.oldClassification = this.domain.selectedListRow.classification;
            } else {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "classCodeReset";
                angular.element( "#riCommonCriteriaDetailWarningModal" ).modal( "show" );
            }
        } else {
            this.oldClassification = this.domain.selectedListRow.classification;
        }
        this.dataChanged();
    }

    skillLevelChanged () {
        // this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    methodChanged () {
        if ( this.domain.selectedListRow.planCode == "1916" ) {
            if ( !this.domain.selectedListRow.classification || !this.getFieldValue( "classCriticalityCode", this.domain.selectedListRow.classification, "classification", this.classCodeList ) ) {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                angular.element( "#riCommonCriteriaDetailWarningModal" ).modal( "show" );
                return;
            } else {
                this.oldMethod = this.domain.selectedListRow.planCode;
            }
        } else {
            this.oldMethod = this.domain.selectedListRow.planCode;
        }
        // this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        this.dataChanged();
    }

    resetClassification () {
        this.domain.selectedListRow.classification = this.oldClassification;
    }

    resetMethod () {
        $log.info( "resetMethod: ", this.oldMethod );
        this.domain.selectedListRow.planCode = this.oldMethod;
        // this.domain.selectedListRow.inspectionLevel = null;
        // this.domain.selectedListRow.percentQty = null;
        // this.domain.selectedListRow.aql = null;
        this.getAqlSampleListByPlanCode();
        if (this.domain.selectedListRow.planCode != '1916') {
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
                            this.domain.selectedListRow.inspectionLevel = this.domain.riSetup.initMinorSampLvl1916;
                            break;
                        case 'Major':
                            this.domain.selectedListRow.inspectionLevel = this.domain.riSetup.initMajorSampLvl1916;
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

                // this.populateDescriptionField( "inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList );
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

    enableDisableBasedOnPlanCode () {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        this.percentQtyDisable = false;
        if ( this.domain.selectedListRow.planCode == "%" || this.domain.selectedListRow.planCode == "F" ) {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
            this.percentQtyDisable = false;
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
            this.percentQtyDisable = true;
        } else if ( this.domain.selectedListRow.planCode == "1916" ) {
            if ( !this.domain.selectedListRow.classification || !this.getFieldValue( "classCriticalityCode", this.domain.selectedListRow.classification, "classification", this.classCodeList ) ) {
                this.aqlDisable = true;
                this.inspectionLevelDisable = true;
                this.percentQtyDisable = true;
            } else {
                let cls = this.domain.selectedListRow.classification;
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
        }
    }

    defaultPreloadDataCaptureInfo () {
        if (!this.dataLoading) {
            if ( this.domain.selectedListRow.measurementType == "A" ) {
                this.domain.selectedListRow.preloadQtyType = "1";
            } else if ( this.domain.selectedListRow.measurementType == "V" ) {
                this.domain.selectedListRow.preloadQtyType = "M";
            }
        }
    }

    handleRequiredToolChanged () {
        if ( this.domain.selectedListRow.toolNumbersRequired == "T" ) {
            if (!this.domain.selectedListRow.minimumNumberToolsRequired || this.domain.selectedListRow.minimumNumberToolsRequired < 1) {
                this.domain.selectedListRow.minimumNumberToolsRequired = 1;
            }
            // this.isToolNumberDisable = false;
            this.toolNumberBtnDisable.add = false;
            this.toolNumberBtnDisable.delete = false;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        } else {
            this.domain.selectedListRow.minimumNumberToolsRequired = 0;
            // this.isToolNumberDisable = true;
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
            "mtsn":         this.domain.selectedListRow.instMtsn,
            "businessUnit": this.domain.selectedListRow.businessUnit
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            return this.riCommonCriteriaDetailService.getMemoText(memoTextReqDto)
                .then(data => {
                    if (data && data.memoHtml !== null && data.memoHtml !== "") {
                        this.instructionMemoText = data.memoHtml;
                        this.dataLoading = true;
                        this.domain.selectedListRow.instText = this.instructionMemoText;
                    } else {
                        this.instructionMemoText = "";
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                });
        } else {
            this.instructionMemoText = "";
            deferred.resolve();
        }

        return deferred.promise;
    }

    getAqlSampleListByPlanCode () {
        var deferred = this.$q.defer();
        if ( this.domain.selectedListRow && this.domain.selectedListRow.planCode && this.domain.selectedListRow.businessUnit ) {
            let params = {
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "planCode":     this.domain.selectedListRow.planCode
            };
            this.riCommonCriteriaDetailService.getAqlSampleList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#riCommonCriteriaDetailWarningModal" ).modal( "show" );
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
        let value = this.getFieldValue( descProperty, this.domain.selectedListRow[codePropertyNeedToBeMatched], codePropertyNeedToBeMatched, listOfObjects );
        $log.info( "populateDescriptionField: ", value );
        this[descToBeSet] = value;
        this.dataChanged();
    }

    visibleAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.attachmentGrpViewable = attachmentGrp;
        this.domain.selectedListRow.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent ( attachmentGrp ) {
        this.domain.selectedListRow.attachmentGrpTemplate = attachmentGrp;
        this.domain.selectedListRow.isDmAttachmentRevised = "T";
        this.dataChanged();
    }

    instAttachmentSaveEvent ( attachmentGrp ) {
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.domain.selectedListRow.isInstAttachmentRevised = "T";
        this.dataChanged();
    }

    // updateDomainCritObjectOnTabChange () {
    //     if ( this.critRecord ) {
    //         if ( this.isDataModified && !this.isScreenReadOnly ) {
    //             // this.assignBooleanFieldToStringProperty();
    //             this.domain.selectedListRow.dateExpires = this.dateToFrmtDate( this.domain.selectedListRow.dateExpires );
    //             this.domain.modifiedCritRecord = this.critRecord;
    //         }
    //         else{
    //             this.domain.modifiedCritRecord = this.domain.modifiedCritRecord? this.domain.modifiedCritRecord: null;
    //         }
    //     }
    // }

    // // assignBooleanFieldToStringProperty(){
    // //     this.domain.selectedListRow.prvntIfPriorCritIncmp = this.convertBooleanPropertiesToString(this.prvntIfPriorCritIncmp);
    // //     this.domain.selectedListRow.requireRevision = this.convertBooleanPropertiesToString(this.requireRevision);
    // //     this.domain.selectedListRow.firstarticle = this.convertBooleanPropertiesToString(this.firstarticle);
    // //     this.domain.selectedListRow.rework = this.convertBooleanPropertiesToString(this.rework);
    // //     this.domain.selectedListRow.engineering = this.convertBooleanPropertiesToString(this.engineering);
    // //     this.domain.selectedListRow.lotByLot =  this.convertBooleanPropertiesToString(this.lotByLot);
    // //     this.domain.selectedListRow.measurementReq = this.convertBooleanPropertiesToString(this.measurementReq);
    // //     this.domain.selectedListRow.allowAttributeSpecs = this.convertBooleanPropertiesToString(this.allowAttributeSpecs);
    // //     this.domain.selectedListRow.toolNumbersRequired = this.convertBooleanPropertiesToString(this.toolNumbersRequired);
    // // }

    // convertBooleanPropertiesToString ( property ) {
    //     return property == true ? "T" : "F";
    // }

    instructionsModified() {
        this.domain.selectedListRow.isInstTextRevised = 'T';
        this.domain.selectedListRow.instText = this.instructionMemoText;
        this.dataChanged();
    }

    dataChanged () {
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

    setDfltMachineDataTestName() {
        if (this.domain.selectedListRow && this.isNullOrEmpty(this.domain.selectedListRow.machineDataTestName) && this.domain.selectedListRow.machineCapable == "T") {
            this.domain.selectedListRow.machineDataTestName = ( !this.isNullOrEmpty(this.domain.selectedListRow.critCode) ) ? 'RI - ' + this.domain.selectedListRow.critCode : "";
        } else if (this.domain.selectedListRow && this.domain.selectedListRow.machineCapable != "T") {
            this.resetMachineData(this.domain.selectedListRow);
        }
        this.dataChanged();
    }

    createNewCrit () {
        this.domain.recordCreationInProcess = true;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.selectedListRow = {};
        this.domain.selectedListRow.measurementType = "A";
        this.domain.selectedListRow.planCode = this.domain.riSetup.sampMthdDflt ? this.domain.riSetup.sampMthdDflt : "";
        this.domain.selectedListRow.aql = this.domain.riSetup.aqlDflt ? this.domain.riSetup.aqlDflt : "";
        this.domain.selectedListRow.inspectionLevel = this.domain.riSetup.inspLevelDflt ? this.domain.riSetup.inspLevelDflt : "";
        this.domain.selectedListRow.units2 = this.domain.riSetup.defUnits ? this.domain.riSetup.defUnits : "";
        this.domain.selectedListRow.classification = this.domain.riSetup.dfltClassification ? this.domain.riSetup.dfltClassification : "";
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
        // this.isToolNumberDisable = true;
        this.instructionMemoText = "";
        this.emptyDescriptionFields();
        this.enableDisableMeasurmentReq();
        this.changeMeasurementReq();
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();
        // this.updateHeaderInfo( this.critRecord );
        if ( this.domain.selectedListRow.planCode ) {
            // this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
            this.getAqlSampleListByPlanCode();
            this.enableDisableBasedOnPlanCode();
            this.dependentListPopulateDefault();
        }
        if ( this.domain.selectedListRow.classification ) {
            // this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        }
        this.manageScreenAccess();
        this.dataChanged();
        this.isToleranceTypeCustom = false;
    }

    getCritStatusBasedOnParams () {
        let critStatus = "";
        if ( this.domain.riSetup.reqCritApproval == "F" ) {
            critStatus = "A";
        } else {
            if ( this.domain.riSetup.reqNewCritReadyAppr == "F" ) {
                critStatus = "W";
            } else {
                critStatus = "N";
            }
        }

        return critStatus;
    }

    handleTolearenceTypeSelection () {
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

    calculateToleranceFieldValues() {
        if (!this.dataLoading) {
            if (this.domain.selectedListRow.toleranceType == "B" && !this.isNullOrEmpty(this.domain.selectedListRow.target)
                && !this.isNullOrEmpty(this.domain.selectedListRow.bilateralTolerance)) {
                this.domain.selectedListRow.specMin = parseFloat(this.domain.selectedListRow.target) - parseFloat(this.domain.selectedListRow.bilateralTolerance);
                this.domain.selectedListRow.specMax = parseFloat(this.domain.selectedListRow.target) + parseFloat(this.domain.selectedListRow.bilateralTolerance);
                this.domain.selectedListRow.specMin = this.convertToDecimalPlaces(this.domain.selectedListRow.specMin);
                this.domain.selectedListRow.specMax = this.convertToDecimalPlaces(this.domain.selectedListRow.specMax);
                this.domain.selectedListRow.bilateralTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.bilateralTolerance);
                this.domain.selectedListRow.bilateralTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.bilateralTolerance);
                this.domain.selectedListRow.target = this.convertToDecimalPlaces(this.domain.selectedListRow.target);
            }
            if (this.domain.selectedListRow.toleranceType == "U" && !this.isNullOrEmpty(this.domain.selectedListRow.target)) {
                this.domain.selectedListRow.specMin = parseFloat(this.domain.selectedListRow.target) - parseFloat(this.domain.selectedListRow.negativeTolerance);
                this.domain.selectedListRow.specMax = parseFloat(this.domain.selectedListRow.target) + parseFloat(this.domain.selectedListRow.positiveTolerance);
                this.domain.selectedListRow.specMin = this.convertToDecimalPlaces(this.domain.selectedListRow.specMin);
                this.domain.selectedListRow.specMax = this.convertToDecimalPlaces(this.domain.selectedListRow.specMax);
                this.domain.selectedListRow.negativeTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.negativeTolerance);
                this.domain.selectedListRow.positiveTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.positiveTolerance);
                this.domain.selectedListRow.target = this.convertToDecimalPlaces(this.domain.selectedListRow.target);
            }
            this.dataChanged();
        }
    }

    emptyCharecteristicFields() {
        if (!this.dataLoading) {
            this.domain.selectedListRow.specMin = null;
            this.domain.selectedListRow.specMax = null;
            this.domain.selectedListRow.negativeTolerance = null;
            this.domain.selectedListRow.positiveTolerance = null;
            this.domain.selectedListRow.bilateralTolerance = null;
            this.domain.selectedListRow.target = null;
        }
    }

    convertToDecimalPlaces(fieldValue) {
        let precision = this.domain.selectedListRow.minimumDecimalPrecision ? this.domain.selectedListRow.minimumDecimalPrecision : 0;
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

    listGetHistoryGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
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
            let dataGrid = getGridInstance(this.riCommonCriteriaHistoryListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows(this.riCommonCriteriaHistoryList[0], false);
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
        gridConfig.stateStoring = initGridStateStoring( self, self.riCommonCriteriaHistoryListGridContainer, self.riCommonCriteriaHistoryListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riCommonCriteriaHistoryListGridContainer, self.riCommonCriteriaHistoryListGenericName, self.gridConfigList, self.vari[0], false );
        };
        return gridConfig;
    }

    openRiCommonCriteriaHistory() {
        if (this.domain.selectedListRow && this.domain.selectedListRow.riCommCritPk > 0) {
            let params = {
                "critCode":     this.domain.selectedListRow.critCode,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            this.riCommonCriteriaDetailService.getRiCommCritHistory(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
                } else {
                    angular.element("#riCommonCriteriaAuditTrailModal").modal("show");
                    this.auditMemoText = "";
                    this.riCommonCriteriaHistoryList = [];
                    if (data.riCommCritHistList) {
                        this.riCommonCriteriaHistoryList = data.riCommCritHistList;
                    }
                    getGridInstance(this.riCommonCriteriaHistoryListGridContainer).refresh();
                    getGridInstance(this.riCommonCriteriaHistoryListGridContainer).repaint();
                }
            });
        }
    }

    closeRiCommonCriteriaHistory() {
        getGridInstance(this.riCommonCriteriaHistoryListGridContainer).hideColumnChooser();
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
            return this.dataService.getMemoHistText( memoTextReqDto )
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
                if (this.isDataModified || this.requiredToolChanged) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#riCommonCriteriaDetailWarningModal' ).modal( 'show' );
                }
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

    toggleSpcCriteria() {
        angular.element("#commonCriteriaSpcCritModal").modal("show");
    }

    createSpcCriteria() {
        this.domain.selectedListRow.spcCritSn = -1;
        this.dataChanged();
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownSn":    fieldData,
                "drilldownValue": "COM",
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        angular.element('#assetNumberQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            if (this.domain.requiredToolsList.filter((data)=> {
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
            if (this.domain.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolFamily;
            }).length > 0) {
                this.showWarningMessage("THE_SELECTED_ASSET_FAMILY_ALREADY_EXISTS", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolFamily;
            this.assetRecordType = 'F';
            this.requiredToolChanged = true;
        }
    }

    openSearchOnTypeFindForm(showOrHide) {
        if (showOrHide == "hideOkay") {
            if (this.searchOnAssetType == "assetNumber") {
                angular.element("#assetNumberQuery").modal("show");
                openAssetNumberFindForm(this, false);
            } else {
                angular.element("#assetFamilyQuery").modal("show");
                openAssetFamilyFindForm(this, false);
            }

            angular.element('#assetTypeModal').modal('hide');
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
        gridConfig.columns = this.riCommonCriteriaDetailService.getrequiredToolsGridColumns( this.vari[0] );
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
                        templtet += `</div><div class="col-sm-1 text-center">`;
                        templtet += `<i class="fa fa-ellipsis-v text-center cell-findform" ng-click = "vm.openSearchOnTypeFindForm('show')">`;
                        templtet += `</i></div>`;
                        container.append(self.$compile(templtet)(self.scope));
                    };
                }
            });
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
                if (this.domain.selectedListRow.toolNumbersRequired === 'F') return;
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
        this.domain.requiredToolsList.splice(this.reToolsEditRowIndex, 1);
        if (this.domain.requiredToolsList.length == 0) this.toolNumberBtnDisable.delete = true;

        this.dataChanged();
    }

    saveRequiredToolRecord() {
        if (!this.requiredToolsEdit) {
            let NewRecord = {};
            NewRecord.assetName = this.customEditField.assetName;
            NewRecord.assetType = this.assetRecordType;
            this.domain.requiredToolsList.push(angular.copy(NewRecord));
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
        return this.domain.selectedListRow.toleranceType == 'C' ? (this.isScreenReadOnly  ? true : false) : true;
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
        this.customDataCalcGridContainer = "riCommonCritCustomDataGridContainer";
        this.editCustomDataRow = false;
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
        this.numOfCurrentCustomRows = this.customDataCalcGridData.length;
        this.currentCustomGrid = angular.copy(this.customDataCalcGridData);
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

    loadCustomElements() {
        this.domain.segmentRecord = {};
        this.customDataCalcGridData = [];
        this.editCustomDataRow = false;
        let params = {
            "moduleFk":   this.domain.selectedListRow.riCommCritPk,
            "moduleRev":  this.domain.selectedListRow.critRev,
            "moduleName": "RIC",
        };
        this.customDataCaptureView = {};
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.dataService.getAllCustomElements(params).then(data => {
                angular.element("#customDataCalcModal").modal("show");
                let message = data.data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        }
    }

    createNewCustomElement() {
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
            this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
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
                    self.instructionsModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.instructionMemoText',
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
                "deviceId":      this.domain.selectedListRow.machineDataDeviceId ? this.domain.selectedListRow.machineDataDeviceId : "",
                "testName":      this.domain.selectedListRow.machineDataTestName ? this.domain.selectedListRow.machineDataTestName : "",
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

    validateNumberValue(field) {
        switch (field) {
            case "specMin":
                this.domain.selectedListRow.specMin = this.getValidFloatingNumber(this.domain.selectedListRow.specMin);
                break;
            case "specMax":
                this.domain.selectedListRow.specMax = this.getValidFloatingNumber(this.domain.selectedListRow.specMax);
                break;
            case "target":
                this.domain.selectedListRow.target = this.getValidFloatingNumber(this.domain.selectedListRow.target);
                break;
            case "positiveTolerance":
                this.domain.selectedListRow.positiveTolerance = this.getValidFloatingNumber(this.domain.selectedListRow.positiveTolerance);
                break;
            case "negativeTolerance":
                this.domain.selectedListRow.negativeTolerance = this.getValidFloatingNumber(this.domain.selectedListRow.negativeTolerance);
                break;
            case "bilateralTolerance":
                this.domain.selectedListRow.bilateralTolerance = this.getValidFloatingNumber(this.domain.selectedListRow.bilateralTolerance);
                break;
        }
        this.dataChanged();
    }

    getValidFloatingNumber(val) {
        if (this.isNullOrEmpty(val)) {
            return val;
        } else if (val == '.') {
            return '0' + val;
        } else {
            while (val.length > 0) {
                let tmp = parseFloat(val);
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

export default RiCommonCriteriaDetailController;
