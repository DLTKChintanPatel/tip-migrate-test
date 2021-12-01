// LINT_TAG 6A8234F27C01D8E68AD4D161746EF2113A5A7D46CBC24CE8ACF127959E87CE07
'use strict';
import $log from 'hlog';
import DefaultCalibrationController from '../defaultCalibration.controller';
import GridController from '../../../grid/grid.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

// class DefaultCalibrationListController extends DefaultCalibrationController {
//     constructor ( defaultCalibrationDetailService, dataService,defaultcalibrationdomain, specificcalibrationdomain, defaultCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout ) {
//         super( 'defaultCalibrationDetail', dataService,defaultcalibrationdomain, specificcalibrationdomain, defaultCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout );
class DefaultCalibrationListController extends DefaultCalibrationController {
    constructor(defaultCalibrationDetailService, dataService, defaultcalibrationdomain, $state, $stateParams, $q, $scope, $location, $timeout) {
        super('defaultCalibrationDetail', dataService, defaultcalibrationdomain, defaultCalibrationDetailService, $state, $stateParams, $q, $scope, $location, $timeout);
        this.defaultcalibrationdomain = defaultcalibrationdomain;
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.defaultcalibrationdomain = defaultcalibrationdomain;
        this.defaultCalibrationDetailService = defaultCalibrationDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.defaultCalibrationListGridContainer = "defaultCalibrationListGridContainer";
        this.defaultCalibrationHistoryListGenericName = "defaultCalibrationHistoryListGenericName";
        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
        if ($stateParams && $stateParams.accessType) {
            this.defaultcalibrationdomain.accessType = $stateParams.accessType;
        }
        //this.critRecord.preloadQtyType=true;
        var self = this;
        this.getValue = function() {
            if (this.critRecord && this.critRecord.preloadQtyType == "S") {
                this.numberRowsPerPiece = false;
            } else {
                this.numberRowsPerPiece = true;
            }
        };
        this.EnableDataCapture = function() {
            if (this.critRecord) {
                alert(this.critRecord.measurementType);
            }
        };
        // this.critRecord.critCode="DFLT";
        // if(this.critRecord.critRev!=undefined)
        //     this.critRecord.critRev=this.critRecord.critRev+1;
        let ls = {
            "cricDate": new Date()
        };
        this.critRecord = ls.cricDate;
        // this.critRecord.whoModified="mjk";
        $scope.$on( 'tip:logout', () => {
            $log.info( "defaultCalibrationDetail tip:logout" );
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

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.emptyDescriptionFields();
            self.loadDataOnScreen();
        } );

        //this.frequencyTypeList = [ "", "D", "W", "M", "Y" ];
        this.qtyTypeList = [ "", "P", "L" ];

        this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            if (this.defaultcalibrationdomain.doCreateNew) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();
            }
        } );

        this.defaultcalibrationdomain.createNewDisable = false;
        this.defaultcalibrationdomain.deleteDisable = false;
        this.updateButtons();

        // $( '#frequency' ).on( 'input', function () {
        //     var value = $( this ).val();
        //     if ( ( value !== '' ) && ( value.indexOf( '.' ) === -1 ) ) {
        //         $( this ).val( Math.max( Math.min( value, 9999 ), 0 ) );
        //         self.dataChanged();
        //     }
        // } );

        // $( '#quantity' ).on( 'input', function () {
        //     var value = $( this ).val();
        //     if ( ( value !== '' ) ) {
        //         $( this ).val( parseFloat( value ).toFixed( 4 ) );
        //         self.dataChanged();
        //     }
        // } );

        $( '#minimumDecimalPrecision' ).on( 'input', function () {
            var value = $( this ).val();
            if ( ( value !== '' ) && ( value.indexOf( '.' ) === -1 ) ) {
                $( this ).val( Math.max( Math.min( value, 6 ), 1 ) );
                self.dataChanged();
            }
        } );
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

        this.instructionAttachSettings = {
            "isViewOnly":          false,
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

        this.setupAttachBars( this.dmTemplateAttachmentSettings );
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.setupAttachBars( this.instructionAttachSettings );
        this.domain.allAttachmentBarSettings = [
            this.dmTemplateAttachmentSettings,
            this.visibleAttachmentSettings,
            this.instructionAttachSettings
        ];
    }

    loadDataOnScreen () {
        let self = this;
        let params = {
            "critCode":     "DFLT",
            "businessUnit": this.userData.businessUnit
        };
        this.defaultCalibrationDetailService.getDefaultCalibrationList(params).then(data=>{
            if (data.message) {
                this.specificCalibrationQueryWarningMessage = this.vari[0][data.message] || data.message;
                angular.element('#specificCalibrationQueryWarningMess').modal('show');
            } else {
                this.critRecord = this.getCurrentBURelatedCriteria(data.gtCalCriteriaList);

                this.dataLoading = true;this.preloadQtyType = true;this.toleranceControlDisable = true;
                this.measurementReqDisable = true;this.measurementShowDisable = false;
                this.specMinDisable = true;this.negativeToleranceDisable = true;this.targetDisable = true;
                this.bilateralToleranceDisable = true;this.specMaxDisable = true;this.positiveToleranceDisable = true;
                if ( this.critRecord ) {
                    this.critDate = this.frmtDateToDate( this.critRecord.critDate );
                    this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                    this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                    this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                    this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                    this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
                    this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
                    this.instructionAttachSettings.attachmentGrp = this.critRecord.attachmentGrp;
                    this.visibleAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpViewable;
                    this.classCodeChanged();
                    this.skillLevelChanged();
                    this.enableDisableMeasurmentReq();
                    //this.enableDisableFrequencyFields();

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
                    this.defaultcalibrationdomain.deleteDisable = true;
                    this.updateHeaderInfo();
                }
                this.manageScreenAccess();
                this.getValue();
                setTimeout( function () {
                    self.dataLoading = false;
                }, 300 );
            }
        });
    }

    getCurrentBURelatedCriteria(criteriaList) {
        if (!criteriaList || criteriaList.length == 0) {
            return;
        }
        return criteriaList.find((element) => (element.businessUnit == this.userData.businessUnit && element.critCode == "DFLT"));
    }

    manageScreenAccess () {
        this.isToolNumberDisable = false;
        this.isScreenReadOnly = false;
        //this.critRecord.preloadQtyType=true;
        this.defaultcalibrationdomain.saveDataDisable = this.defaultcalibrationdomain.modifiedCritRecord || this.isDataModified ? false : true;
        if ( this.defaultcalibrationdomain.accessType != "E" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;this.preloadQtyType = true;
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
            this.defaultcalibrationdomain.deleteDisable = true;
            if ( this.defaultcalibrationdomain.accessType != "E" ) {
                this.defaultcalibrationdomain.createNewDisable = true;
            }
        } else if ( this.defaultcalibrationdomain.modifiedCritRecord || this.isDataModified ) {
            this.defaultcalibrationdomain.createNewDisable = true;
            this.defaultcalibrationdomain.deleteDisable = true;
        } else if ( this.defaultcalibrationdomain.selectedListRow ) {
            this.defaultcalibrationdomain.createNewDisable = false;
            this.defaultcalibrationdomain.deleteDisable = false;
        }
        this.updateButtons();
    }

    convertStringToBoolean ( property ) {
        return property == "T" ? true : false;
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
        let deferred = this.$q.defer();
        let params = {
            "appliesToModule": "GT"
        };
        this.defaultCalibrationDetailService.getDescriptionListsData(params).then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#defaultCalibrationDetailWarningModal" ).modal( "show" );
                deferred.reject();
            } else {
                this.classCodeList = data.classCodeList;
                this.skillLevelList = data.skillLevelList;
                this.defectLocationList = data.defectLocationList;
                this.methodList = data.methodList;
                this.levelList = data.inspectionLevelList;
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification" );
                this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel" );
                deferred.resolve();
            }
        } );
        return deferred.promise;
    }

    classCodeChanged () {
        this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        this.dataChanged();
    }

    skillLevelChanged () {
        this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    resetMethod () {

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
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.defaultCalibrationDetailService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.dataLoading = true;
                        this.critRecord.instText = data.memoHtml;
                    } else {
                        this.critRecord.instText = "";
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            this.critRecord.instText = "";
            deferred.resolve();
        }

        return deferred.promise;
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted, resultElementArrayList, fieldName ) {
        if ( objectArrayToBeConverted ) {
            resultElementArrayList.length = 0;
            resultElementArrayList.push( "" );
            for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
            }
            resultElementArrayList.sort();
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

    visibleAttachmentSaveEvent ( attachmentGrp ) {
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
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            //if ( this.isDataModified && !this.isScreenReadOnly ) {
            if ( this.isDataModified ) {
                // this.assignBooleanFieldToStringProperty();
                // this.critRecord.dateExpires = this.dateToFrmtDate( this.critRecord.dateExpires );
                this.defaultcalibrationdomain.modifiedCritRecord = this.critRecord;
            } else {
                this.defaultcalibrationdomain.modifiedCritRecord = this.defaultcalibrationdomain.modifiedCritRecord ? this.defaultcalibrationdomain.modifiedCritRecord : null;
            }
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
        //if ( !this.dataLoading && !this.isScreenReadOnly ) {
        if ( !this.dataLoading ) {
            this.isDataModified = true;
            this.defaultcalibrationdomain.saveDataDisable = false;
            // this.defaultcalibrationdomain.createNewDisable = true;
            // this.defaultcalibrationdomain.deleteDisable = true;
            // this.updateButtons();
        }
    }

    createNewCrit () {
        this.defaultcalibrationdomain.doCreateNew = false;
        this.defaultcalibrationdomain.recordCreationInProcess = true;
        this.defaultcalibrationdomain.saveDataDisable = false;
        this.defaultcalibrationdomain.deleteDisable = true;
        this.defaultcalibrationdomain.createNewDisable = true;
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
        //this.critRecord.periodType = "N";
        this.critRecord.accountability = "C";
        this.critRecord.toleranceType = "T";
        // this.critRecord.dateExpires = null;
        // this.dateExpires = null;
        this.critRecord.critDate = null;
        this.critDate = null;
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.visibleAttachmentSettings.attachmentGrp = 0;
        this.isToolNumberDisable = true;
        this.critRecord.instText = "";
        this.emptyDescriptionFields();
        //this.enableDisableFrequencyFields();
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
        //if ( this.critRecord.toleranceType == "T" ) {
        if (this.critRecord.toleranceType == "T") {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        //} else if ( this.critRecord.toleranceType == "D" ) {
        } else if ( this.critRecord.toleranceType == "D" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        //} else if ( this.critRecord.toleranceType == "B" ) {
        } else if ( this.critRecord.toleranceType == "B" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        //} else if ( this.critRecord.toleranceType == "U" ) {
        } else if ( this.critRecord.toleranceType == "U" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
        //} else if ( this.critRecord.toleranceType == "N" ) {
        } else if ( this.critRecord.toleranceType == "N" ) {
            this.specMinDisable = false;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        //} else if ( this.critRecord.toleranceType == "X" ) {
        } else if ( this.critRecord.toleranceType == "X" ) {
            this.specMinDisable = true;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        //} else if ( this.critRecord.toleranceType == "M" ) {
        } else if ( this.critRecord.toleranceType == "M" ) {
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

    // openDefaultCalibrationHistory () {
    //     if ( this.critRecord && this.critRecord.critCode ) {
    //         let params = {
    //             "critCode":     this.critRecord.critCode,
    //             "businessUnit": this.critRecord.businessUnit
    //         };
    //         this.defaultCalibrationDetailService.( params ).then( data =>{
    //             if ( data.message ) {
    //                 this.warningMessage = data.message;
    //                 angular.element( "#defaultCalibrationDetailWarningModal" ).modal( "show" );
    //             } else {
    //                 angular.element( "#defaultCalibrationAuditTrailModal" ).modal( "show" );
    //                 this.defaultCalibrationHistoryListGridConfig = this.listGetGridConfig( this );
    //                 this.defaultCalibrationHistoryList = [];
    //                 if ( data.defaultCalibrationHistList ) {
    //                     this.defaultCalibrationHistoryList = data.defaultCalibrationHistList;
    //                 }
    //             }
    //         } );
    //     }
    // }

    openDefaultCalibrationHistory () {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params = {
                "critCode":     this.critRecord.critCode,
                "businessUnit": this.critRecord.businessUnit
            };
            this.defaultCalibrationDetailService.getSpecificCalibrationHist( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#defaultCalibrationDetailWarningModal" ).modal( "show" );
                } else {
                    angular.element( "#specificCalibrationAuditTrailModal" ).modal( "show" );
                    this.specificCalibrationHistoryListGridConfig = this.listGetGridConfig( this );
                    this.specificCalibrationHistoryList = [];
                    if ( data.gtCalCriteriahst ) {
                        this.specificCalibrationHistoryList = data.gtCalCriteriahst;
                    }
                    setTimeout(() =>{
                        getGridInstance(this.defaultCalibrationListGridContainer).refresh();
                    }, 100);
                }
            } );
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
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
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {

        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        // gridConfig.stateStoring = initGridStateStoring( self, self.defaultCalibrationListGridContainer, self.defaultCalibrationListGenericName );
        // gridConfig.onToolbarPreparing = ( e ) => {
        //     getToolBarConfig( e, self, self.defaultCalibrationListGridContainer, self.defaultCalibrationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        // };
        return gridConfig;
    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.checkGoingToStateToSaveModifiedData() && ( this.isDataModified || this.defaultcalibrationdomain.modifiedCritRecord ) ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#defaultCalibrationDetailWarningModal' ).modal( 'show' );
                } else {
                    this.updateDomainCritObjectOnTabChange();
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
            default:
                break;
        }
        this.okExecute = null;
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
                    self.critRecord.isInstTextRevised = 'T';
                    self.dataChanged();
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

    enableDisableMeasurmentReq() {
        this.measurementReqDisable = this.critRecord.measurementType != 'V';
        this.dataChanged();
    }
}

export default DefaultCalibrationListController;
