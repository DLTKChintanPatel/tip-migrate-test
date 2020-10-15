// LINT_TAG 2472FA363BAE2E4E07D439AE9D7E09D7649195A4CB4C8915CF3BF90187018BD9
'use strict';
import $log from 'hlog';
import ProgramToNotificationRelationController from '../programToNotificationRelation.controller';
import GridController from '../../../grid/grid.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ProgramToNotificationRelationListController extends ProgramToNotificationRelationController {
    constructor ( programToNotificationRelationDetailService, dataService, programtonotificationrelationdomain, programToNotificationRelationService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'programToNotificationRelationDetail', dataService, programtonotificationrelationdomain, programToNotificationRelationService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.programtonotificationrelationdomain = programtonotificationrelationdomain;
        this.programToNotificationRelationDetailService = programToNotificationRelationDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "programToNotificationRelationDetail tip:logout" );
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
            if (this.programtonotificationrelationdomain.doCreateNew) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();
            }
        } );

        this.programtonotificationrelationdomain.createNewDisable = false;
        this.programtonotificationrelationdomain.deleteDisable = false;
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
            "useDmTemplate":       true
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
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.dmTemplateAttachmentSettings );
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.setupAttachBars( this.instructionAttachSettings );
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.critRecord = this.programtonotificationrelationdomain.modifiedCritRecord ? angular.copy( this.programtonotificationrelationdomain.modifiedCritRecord ) : angular.copy( this.programtonotificationrelationdomain.selectedListRow );
        if ( this.critRecord ) {
            this.critDate = this.frmtDateToDate( this.critRecord.critDate );
            // this.dateExpires = this.critRecord.dateExpires ? this.frmtDateToDate( this.critRecord.dateExpires ) : null;
            // this.prvntIfPriorCritIncmp = this.convertStringToBoolean(this.critRecord.prvntIfPriorCritIncmp);
            // this.requireRevision = this.convertStringToBoolean(this.critRecord.requireRevision);
            // this.firstarticle = this.convertStringToBoolean(this.critRecord.firstarticle);
            // this.rework = this.convertStringToBoolean(this.critRecord.rework);
            // this.engineering = this.convertStringToBoolean(this.critRecord.engineering);
            // this.lotByLot =  this.convertStringToBoolean(this.critRecord.lotByLot);
            // this.measurementReq = this.convertStringToBoolean(this.critRecord.measurementReq);
            // this.allowAttributeSpecs = this.convertStringToBoolean(this.critRecord.allowAttributeSpecs);
            // this.toolNumbersRequired = this.convertStringToBoolean(this.critRecord.toolNumbersRequired);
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
            //this.enableDisableFrequencyFields();
            this.enableDisableMeasurmentReq();
            this.handleTolearenceTypeSelection();
            this.methodChanged();
            this.inspectLevelChanged();
            if ( !this.critRecord.isInstTextRevised || this.critRecord.isInstTextRevised == "F" ) {
                this.loadInstructionMemoText();
            }
            this.updateHeaderInfo( this.critRecord );
        } else {
            this.programtonotificationrelationdomain.deleteDisable = true;
            this.updateHeaderInfo();
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isToolNumberDisable = false;
        this.isScreenReadOnly = false;
        this.programtonotificationrelationdomain.saveDataDisable = this.programtonotificationrelationdomain.modifiedCritRecord || this.isDataModified ? false : true;
        if ( this.programtonotificationrelationdomain.accessType != "E" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
            this.programtonotificationrelationdomain.deleteDisable = true;
            if ( this.programtonotificationrelationdomain.accessType != "E" ) {
                this.programtonotificationrelationdomain.createNewDisable = true;
            }
        } else if ( this.programtonotificationrelationdomain.modifiedCritRecord || this.isDataModified ) {
            this.programtonotificationrelationdomain.createNewDisable = true;
            this.programtonotificationrelationdomain.deleteDisable = true;
        } else if ( this.programtonotificationrelationdomain.selectedListRow ) {
            this.programtonotificationrelationdomain.createNewDisable = false;
            this.programtonotificationrelationdomain.deleteDisable = false;
        }
        this.updateButtons();
    }

    convertStringToBoolean ( property ) {
        return property == "T" ? true : false;
    }

    // enableDisableFrequencyFields () {
    //     if ( this.critRecord.periodType == "N" ) {
    //         this.dateExpiresDisable = true;
    //         this.quantityDisable = true;
    //         this.quantityTypeDisable = true;
    //         this.frequencyDisable = true;
    //         this.frequencyTypeDisable = true;
    //         if ( !this.dataLoading ) {
    //             this.critRecord.dateExpires = null;
    //             this.critRecord.quantity = null;
    //             this.critRecord.quantityType = "";
    //             this.critRecord.frequency = null;
    //             this.critRecord.frequencyType = "";
    //         }
    //     } else if ( this.critRecord.periodType == "S" ) {
    //         this.dateExpiresDisable = true;
    //         this.quantityDisable = true;
    //         this.quantityTypeDisable = true;
    //         this.frequencyDisable = false;
    //         this.frequencyTypeDisable = false;
    //         if ( !this.dataLoading ) {
    //             this.critRecord.dateExpires = null;
    //             this.critRecord.quantity = 0;
    //             this.critRecord.quantityType = "";
    //             this.critRecord.frequency = null;
    //             this.critRecord.frequencyType = "";
    //         }
    //     } else if ( this.critRecord.periodType == "Q" ) {
    //         this.dateExpiresDisable = true;
    //         this.quantityDisable = false;
    //         this.quantityTypeDisable = false;
    //         this.frequencyDisable = true;
    //         this.frequencyTypeDisable = true;
    //         if ( !this.dataLoading ) {
    //             this.critRecord.dateExpires = null;
    //             this.critRecord.quantity = 0;
    //             this.critRecord.quantityType = "";
    //             this.critRecord.frequency = null;
    //             this.critRecord.frequencyType = "";
    //         }
    //     } else if ( this.critRecord.periodType == "E" ) {
    //         this.dateExpiresDisable = false;
    //         this.quantityDisable = false;
    //         this.quantityTypeDisable = false;
    //         this.frequencyDisable = true;
    //         this.frequencyTypeDisable = true;
    //         if ( !this.dataLoading ) {
    //             this.critRecord.dateExpires = null;
    //             this.critRecord.quantity = 0;
    //             this.critRecord.quantityType = "";
    //             this.critRecord.frequency = null;
    //             this.critRecord.frequencyType = "";
    //         }
    //     }
    //     this.dataChanged();
    // }

    enableDisableMeasurmentReq () {
        if ( this.critRecord.measurementType == "A" ) {
            this.toleranceControlDisable = true;
            this.measurementReqDisable = true;
            this.critRecord.measurementReq = "F";
            this.critRecord.allowAttributeSpecs = "F";
            this.emptyCharecteristicFields();
        } else {
            this.measurementReqDisable = false;
            if ( !this.dataLoading ) {
                this.critRecord.measurementReq == "F";
            }
        }
        this.defaultPreloadDataCaptureInfo();
        this.dataChanged();
    }

    changeMeasurementReq () {
        if ( this.critRecord.measurementReq == "T" ) {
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
        this.programToNotificationRelationDetailService.getDescriptionListsData().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#programToNotificationRelationDetailWarningModal" ).modal( "show" );
                deferred.reject();
            } else {
                this.classCodeList = data.classCodeList;
                this.skillLevelList = data.skillLevelList;
                this.defectLocationList = data.defectLocationList;
                this.methodList = data.methodList;
                this.levelList = data.inspectionLevelList;
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification" );
                this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel" );
                this.generateElementArrayFromObjects( this.defectLocationList, this.defectLocationElementArrayList, "defectLocation" );
                this.generateElementArrayFromObjects( this.methodList, this.methodElementArrayList, "planCode" );
                deferred.resolve();
            }
        } );
        return deferred.promise;
    }

    classCodeChanged () {
        this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        if ( this.critRecord.planCode == "1916" ) {
            this.dependentListPopulateDefault();
        }
        this.dataChanged();
    }

    skillLevelChanged () {
        this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    methodChanged () {
        if ( this.critRecord.planCode == "1916" ) {
            if ( !this.critRecord.classification || !this.getFieldValue( "classCriticalityCode", this.critRecord.classification, "classification", this.classCodeList ) ) {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                angular.element( "#programToNotificationRelationDetailWarningModal" ).modal( "show" );
                return;
            }
        }
        this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        this.dataChanged();
    }

    // frequencyChanged ( val ) {
    //     console.log( val );
    //     if ( this.critRecord.frequency < 0 || this.critRecord.frequency > 9999 ) {
    //         return false;
    //     }
    //     this.dataChanged();
    // }

    resetMethod () {
        let sampMethod = this.programtonotificationrelationdomain.ipSetup.sampMthdDflt ? this.programtonotificationrelationdomain.ipSetup.sampMthdDflt : "";
        $log.info( "resetMethod: ", sampMethod );
        this.critRecord.planCode = sampMethod;
        this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
    }

    inspectLevelChanged () {
        $log.info( "inspectLevelChanged" );
        this.populateDescriptionField( "inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList );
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
                this.generateElementArrayFromObjects( tempArray, this.classCodeElementArrayList, "classification" );
                tarr = this.levelList.filter( item => item.planCode == "1916" );
                this.generateElementArrayFromObjects( tarr, this.inspectionLevelList, "inspectionLevel" );

                switch ( level ) {
                    case 'Minor':
                        this.critRecord.inspectionLevel = this.programtonotificationrelationdomain.ipSetup.initMinorSampLvl1916;
                        break;
                    case 'Major':
                        this.critRecord.inspectionLevel = this.programtonotificationrelationdomain.ipSetup.initMajorSampLvl1916;
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter( item => item.inspectionLevel == "1916-VII" );
                        this.generateElementArrayFromObjects( tarr, this.inspectionLevelList, "inspectionLevel" );
                        this.critRecord.inspectionLevel = "1916-VII";
                        break;
                    default:
                        break;
                }

                this.populateDescriptionField( "inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList );
                break;
            }
            case "Z14":
            default:
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification" );
                tarr = this.levelList.filter( item => item.planCode == pcode );
                this.generateElementArrayFromObjects( tarr, this.inspectionLevelList, "inspectionLevel" );
                break;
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
            if ( this.programtonotificationrelationdomain.ipSetup.lockoutZCritAql == "T" ) {
                this.aqlDisable = true;
                this.critRecord.aql = null;
            } else {
                this.aqlDisable = false;
            }

            if ( this.programtonotificationrelationdomain.ipSetup.lockoutZCritInspLevel == "T" ) {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
        } else if ( this.critRecord.planCode == "1916" ) {
            let cls = this.critRecord.classification;
            let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
            switch ( level ) {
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

    defaultPreloadDataCaptureInfo () {
        if ( !this.dataLoading ) {
            if ( this.critRecord.measurementType == "A" ) {
                this.critRecord.preloadQtyType = "1";
            } else if ( this.critRecord.measurementType == "V" ) {
                this.critRecord.preloadQtyType = "M";
            }
        }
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
            "moduleType":   "IP",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.programToNotificationRelationDetailService.getMemoText( memoTextReqDto )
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

    getAqlSampleListByPlanCode () {
        var deferred = this.$q.defer();
        if ( this.critRecord && this.critRecord.planCode && this.critRecord.businessUnit ) {
            let params = {
                "businessUnit": this.critRecord.businessUnit,
                "planCode":     this.critRecord.planCode
            };
            this.programToNotificationRelationDetailService.getAqlSampleList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#programToNotificationRelationDetailWarningModal" ).modal( "show" );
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

    generateElementArrayFromObjects ( objectArrayToBeConverted, resultElementArrayList, fieldName ) {
        if ( objectArrayToBeConverted ) {
            resultElementArrayList.length = 0;
            resultElementArrayList.push( "" );
            for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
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
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                // this.assignBooleanFieldToStringProperty();
                // this.critRecord.dateExpires = this.dateToFrmtDate( this.critRecord.dateExpires );
                this.programtonotificationrelationdomain.modifiedCritRecord = this.critRecord;
            } else {
                this.programtonotificationrelationdomain.modifiedCritRecord = this.programtonotificationrelationdomain.modifiedCritRecord ? this.programtonotificationrelationdomain.modifiedCritRecord : null;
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

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.programtonotificationrelationdomain.saveDataDisable = false;
            this.programtonotificationrelationdomain.createNewDisable = true;
            this.programtonotificationrelationdomain.deleteDisable = true;
            this.updateButtons();
        }
    }

    createNewCrit () {
        this.programtonotificationrelationdomain.doCreateNew = false;
        this.programtonotificationrelationdomain.recordCreationInProcess = true;
        this.programtonotificationrelationdomain.saveDataDisable = false;
        this.programtonotificationrelationdomain.deleteDisable = true;
        this.programtonotificationrelationdomain.createNewDisable = true;
        this.critRecord = {};
        this.critRecord.measurementType = "A";
        this.critRecord.planCode = this.programtonotificationrelationdomain.ipSetup.sampMthdDflt ? this.programtonotificationrelationdomain.ipSetup.sampMthdDflt : "";
        this.critRecord.aql = this.programtonotificationrelationdomain.ipSetup.aqlDflt ? this.programtonotificationrelationdomain.ipSetup.aqlDflt : "";
        this.critRecord.inspectionLevel = this.programtonotificationrelationdomain.ipSetup.inspLevelDflt ? this.programtonotificationrelationdomain.ipSetup.inspLevelDflt : "";
        this.critRecord.units2 = this.programtonotificationrelationdomain.ipSetup.defUnits ? this.programtonotificationrelationdomain.ipSetup.defUnits : "";
        this.critRecord.classification = this.programtonotificationrelationdomain.ipSetup.dfltClassification ? this.programtonotificationrelationdomain.ipSetup.dfltClassification : "";
        this.critRecord.firstarticle = this.programtonotificationrelationdomain.ipSetup.dfltFirstarticle == "T" ? "T" : "F";
        this.critRecord.lotByLot = this.programtonotificationrelationdomain.ipSetup.dfltLotByLot == "T" ? "T" : "F";
        this.critRecord.rework = this.programtonotificationrelationdomain.ipSetup.dfltRework == "T" ? "T" : "F";
        this.critRecord.engineering = this.programtonotificationrelationdomain.ipSetup.dfltEngineering == "T" ? "T" : "F";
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
        this.critRecord.ipCriteriaPk = 0;
        this.critRecord.critSn = 0;
        this.critRecord.measurementReq = "F";
        this.critRecord.businessUnit = this.userData.businessUnit;
        //this.critRecord.periodType = "N";
        this.critRecord.accountability = "C";
        this.critRecord.critStatus = this.getCritStatusBasedOnParams();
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
        this.enableDisableMeasurmentReq();
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();
        this.updateHeaderInfo( this.critRecord );
        if ( this.critRecord.planCode ) {
            this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
            this.getAqlSampleListByPlanCode();
            this.enableDisableBasedOnPlanCode();
            this.dependentListPopulateDefault();
            this.inspectLevelChanged();
        }
        if ( this.critRecord.classification ) {
            this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        }
        this.updateButtons();
        this.dataChanged();
    }

    getCritStatusBasedOnParams () {
        let critStatus = "";
        if ( this.programtonotificationrelationdomain.ipSetup.reqCritApproval === "F" ) {
            critStatus = "A";
        } else {
            if ( this.programtonotificationrelationdomain.ipSetup.reqNewCritReadyAppr === "F" ) {
                critStatus = "W";
                this.critRecord.completedBy = this.userData.loginId;
                this.critRecord.isCompletedByModified = "T";
            } else {
                critStatus = "N";
            }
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

    openProgramToNotificationRelationHistory () {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params = {
                "critCode":     this.critRecord.critCode,
                "businessUnit": this.critRecord.businessUnit
            };
            this.programToNotificationRelationDetailService.getProgramToNotificationRelationHistory( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#programToNotificationRelationDetailWarningModal" ).modal( "show" );
                } else {
                    angular.element( "#programToNotificationRelationAuditTrailModal" ).modal( "show" );
                    this.programToNotificationRelationHistoryListGridConfig = this.listGetGridConfig( this );
                    this.programToNotificationRelationHistoryList = [];
                    if ( data.programToNotificationRelationHistList ) {
                        this.programToNotificationRelationHistoryList = data.programToNotificationRelationHistList;
                    }
                }
            } );
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.programToNotificationRelationDetailService.getListGridColumns( this.vari[0] );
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
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );

            // if ( this.programtonotificationrelationdomain.criteriaGridData && this.programtonotificationrelationdomain.criteriaGridData.length > 0 && this.firstLoad ) {
            //     this.firstLoad = false;
            //     var dataGrid = getGridInstance( self.programToNotificationRelationListGridContainer );
            //     let filter = dataGrid.getCombinedFilter();
            //     $log.info( 'filter', filter );
            //     let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            //     var lastSelectedRow = self.programtonotificationrelationdomain.getSelectedListRow();
            //     var keys = dataGrid.getSelectedRowKeys();
            //     if ( keys.length == 0 && lastSelectedRow == null ) {
            //         e.component.selectRowsByIndexes( 0 );
            //         self.critRowData = e.component.getSelectedRowsData( 0 )[0];
            //         self.programtonotificationrelationdomain.setSelectedListRow( self.critRowData );
            //         self.updateHeaderInfo(self.critRowData);
            //     } else if ( lastSelectedRow ) {
            //         this.changeSelectedRow();
            //     }

            //     self.mapSource.filter( filter ? filter : null );
            //     self.mapSource.sort( sortOptions ? sortOptions : null );

            //     self.programtonotificationrelationdomain.setCurrentGridResults( self.mapSource.store()._array );

            //     let self_ = this;
            //     if ( filter || sortOptions ) {
            //         self_.mapSource.load()
            //             .done( function ( items ) {
            //                 $log.info( 'My filtered datasource', items );
            //                 self_.programtonotificationrelationdomain.setCurrentGridResults( items );
            //                 if ( !self_.firstLoad ) {
            //                     self_.programtonotificationrelationdomain.currentRecordIndex = 0;
            //                     self_.setRecord( ( self.programtonotificationrelationdomain.getCurrentGridResults()[self_.programtonotificationrelationdomain.currentRecordIndex] ), self.parentScope );
            //                     self_.changeSelectedRow();
            //                 // } else {
            //                 //     self_.firstLoad = false;
            //                 }
            //             } );
            //     // } else {
            //     //     self_.firstLoad = false;
            //     }

            //     // if ( Object.keys( self.domain.getNcData() ).length == 0 ) {
            //     //     self.loadSelectedListRow( self.domain.selectedListRow );
            //     // }

            //     if ( self.repaintGrid ) { // grid isn't always loading showing all data
            //         self.repaintGrid = false;
            //         dataGrid.repaint();
            //     }
            // }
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
        gridConfig.stateStoring = initGridStateStoring( self, self.programToNotificationRelationListGridContainer, self.programToNotificationRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.programToNotificationRelationListGridContainer, self.programToNotificationRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ncListGridData );
        };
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
                if ( this.checkGoingToStateToSaveModifiedData() && ( this.isDataModified || this.programtonotificationrelationdomain.modifiedCritRecord ) ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#programToNotificationRelationDetailWarningModal' ).modal( 'show' );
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
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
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
}

export default ProgramToNotificationRelationListController;
