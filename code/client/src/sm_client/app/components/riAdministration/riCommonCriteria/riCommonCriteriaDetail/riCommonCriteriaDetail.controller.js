// LINT_TAG F2EF644AC9494DFA41949320993D3E7A042DE3A5F9AFBFCAA5986958073A0752
'use strict';
import $log from 'hlog';
import RiCommonCriteriaController from '../riCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiCommonCriteriaDetailController extends RiCommonCriteriaController {
    constructor ( riCommonCriteriaDetailService, dataService, $state, ricommoncriteriadomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'riCommonCriteriaDetail', dataService, ricommoncriteriadomain, riCommonCriteriaDetailService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.domain = ricommoncriteriadomain;
        this.riCommonCriteriaDetailService = riCommonCriteriaDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state

        var self = this;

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
            self.isDataModified = false;
            self.emptyDescriptionFields();
            self.loadDataOnScreen();
        } );

        // this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            this.loadDataOnScreen();
        } );

        this.domain.createNewDisable = false
        this.domain.deleteDisable = false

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

        this.riCommonCriteriaHistoryListGridContainer = this.enums.RI_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER
        this.riCommonCriteriaHistoryListGenericName = this.enums.RI_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME
        this.riCommonCriteriaHistoryList = []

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
            "useDmTemplate":       true
        };

        this.visibleAttachmentSettings ={
            "isViewOnly":          false,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes"      : ["png","gif","jpg","jpeg","wmf","tiff","PNG","bmp"]
        }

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
            "allowedFileTypes"      : ["png","gif","jpg","jpeg","wmf","tiff","PNG","bmp"]
        };

        this.setupAttachBars( this.dmTemplateAttachmentSettings );
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.setupAttachBars( this.instructionAttachSettings );
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.accountabilityArray = ["","C","P"];
        // this.critRecord = this.domain.modifiedCritRecord ? angular.copy( this.domain.modifiedCritRecord ) : angular.copy( this.domain.selectedListRow );
        if ( this.domain.selectedListRow ) {
            this.critDate = this.frmtDateToDate( this.domain.selectedListRow.critDate );
            // this.dateExpires = this.critRecord.dateExpires ? this.frmtDateToDate( this.domain.selectedListRow.dateExpires ) : null;
            // this.domain.selectedListRow.specMin = this.convertToDecimalPlaces(this.domain.selectedListRow.specMin);
            // this.domain.selectedListRow.specMax = this.convertToDecimalPlaces(this.domain.selectedListRow.specMax);
            // this.domain.selectedListRow.bilateralTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.bilateralTolerance);
            // this.domain.selectedListRow.bilateralTolerance = this.convertToDecimalPlaces(this.domain.selectedListRow.bilateralTolerance);
            // this.domain.selectedListRow.target = this.convertToDecimalPlaces(this.critRecord.target);
            this.dmTemplateAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrpTemplate;
            this.instructionAttachSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.visibleAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrpViewable
            this.classCodeChanged();
            this.skillLevelChanged();
            // this.enableDisableFrequencyFields();
            this.enableDisableMeasurmentReq();
            this.handleTolearenceTypeSelection();
            this.methodChanged();
            if(!this.domain.selectedListRow.isInstTextRevised || this.domain.selectedListRow.isInstTextRevised == "F"){
                this.loadInstructionMemoText();
            }
            else{
                $("#instructionsMemo").html(this.domain.selectedListRow.instText);
            }
            // this.updateHeaderInfo(this.critRecord)
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isToolNumberDisable = false;
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        if ( this.domain.accessType != "E" || ( this.domain.selectedListRow && this.domain.selectedListRow.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            $('#instructionsMemo').attr('contenteditable',!this.isScreenReadOnly);
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly
            this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly
            this.domain.deleteDisable = true
            if(this.domain.accessType != "E"){
                this.domain.createNewDisable = true
                this.domain.deleteDisable = true
            }
        }
        else if(this.domain.recordCreationInProcess){
            this.domain.createNewDisable = true
            this.domain.deleteDisable = true
        }
    }

    // convertStringToBoolean ( property ) {
    //     return property == "T" ? true : false;
    // }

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
        if ( this.domain.selectedListRow.measurementType == "A" ) {
            this.toleranceControlDisable = true;
            this.measurementReqDisable = true;
            this.domain.selectedListRow.measurementReq = "F";
            this.emptyCharecteristicFields();
        } else {
            this.measurementReqDisable = false;
            if ( !this.dataLoading ) {
                this.domain.selectedListRow.measurementReq == "F";
            }
        }
        this.defaultPreloadDataCaptureInfo();
        this.dataChanged();
    }

    // changeMeasurementReq () {
    //     if ( this.critRecord.measurementReq == "T" ) {
    //         this.toleranceControlDisable = false;
    //         if ( !this.dataLoading ) {
    //             this.critRecord.minimumDecimalPrecision = null;
    //             this.critRecord.gdtPrimary = null;
    //             this.critRecord.units2 = null;
    //         }
    //     } else {
    //         this.toleranceControlDisable = true;
    //         if ( !this.dataLoading ) {
    //             this.critRecord.minimumDecimalPrecision = null;
    //             this.critRecord.gdtPrimary = null;
    //             this.critRecord.units2 = null;
    //         }
    //     }

    //     this.dataChanged();
    // }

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
        this.specificCriteriaDetailService.getDescriptionListsData().then( data =>{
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
        if ( this.domain.selectedListRow.planCode == "1916" ) {
            this.dependentListPopulateDefault();
        }
        this.dataChanged();
    }

    skillLevelChanged () {
        this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    methodChanged () {
        if ( this.domain.selectedListRow.planCode == "1916" ) {
            if ( !this.domain.selectedListRow.classification || !this.getFieldValue( "classCriticalityCode", this.domain.selectedListRow.classification, "classification", this.classCodeList ) ) {
                this.warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                angular.element( "#specCriteriaDetailWarningModal" ).modal( "show" );
                return;
            }
        }
        this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        this.dataChanged();
    }

    // frequencyChanged(val){
    //     console.log(val);
    //     if(this.critRecord.frequency < 0 || this.critRecord.frequency > 9999){
    //         return false
    //     }
    //     this.dataChanged();
    // }

    resetMethod () {
        let sampMethod = this.domain.riSetup.sampMthdDflt ? this.domain.riSetup.sampMthdDflt : "";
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
        let cls = this.domain.selectedListRow.classification;
        let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
        let pcode = this.domain.selectedListRow.planCode;
        let tarr;
        switch ( pcode ) {
            case "1916":
                let tempArray = this.classCodeList.filter( item => item.classCriticalityCode );
                this.generateElementArrayFromObjects( tempArray, this.classCodeElementArrayList, "classification" );
                tarr = this.levelList.filter( item => item.planCode == "1916" );
                this.generateElementArrayFromObjects( tarr, this.inspectionLevelList, "inspectionLevel" );

                switch ( level ) {
                    case 'Minor':
                        this.domain.selectedListRow.inspectionLevel = this.domain.riSetup.initMinorSampLvl1916;
                        break;
                    case 'Major':
                        this.domain.selectedListRow.inspectionLevel = this.domain.riSetup.initMajorSampLvl1916;
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter( item => item.inspectionLevel == "1916-VII" );
                        this.generateElementArrayFromObjects( tarr, this.inspectionLevelList, "inspectionLevel" );
                        this.domain.selectedListRow.inspectionLevel = "1916-VII";
                        break;
                    default:
                        break;
                }

                this.populateDescriptionField( "inspectionLevelDesc", "inspLevelName", "inspectionLevel", this.levelList );
                break;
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
        this.percentageQtyDisable = false;
        if ( this.domain.selectedListRow.planCode == "%" || this.domain.selectedListRow.planCode == "F" ) {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
            this.percentageQtyDisable = false;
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
            let cls = this.domain.selectedListRow.classification;
            let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
            switch ( level ) {
                case 'Minor':
                case 'Major':
                case 'Critical':
                    this.aqlDisable = true;
                    this.percentageQtyDisable = true;
                    break;
                default:
                    this.aqlDisable = false;
                    this.percentageQtyDisable = false;
                    break;
            }
        }
    }

    defaultPreloadDataCaptureInfo () {
        if(!this.dataLoading){
            if ( this.domain.selectedListRow.measurementType == "A" ) {
                this.domain.selectedListRow.preloadQtyType = "1";
            } else if ( this.domain.selectedListRow.measurementType == "V" ) {
                this.domain.selectedListRow.preloadQtyType = "M";
            }
        }
    }

    // requiredToolChanged () {
    //     if ( this.critRecord.toolNumbersRequired == "T" ) {
    //         this.critRecord.minimumNumberToolsRequired = 1;
    //         this.isToolNumberDisable = false;
    //     } else {
    //         this.critRecord.minimumNumberToolsRequired = 0;
    //         this.isToolNumberDisable = true;
    //     }
    //     this.dataChanged();
    // }

    // loadInstructionMemoText () {
    //     var deferred = this.$q.defer();
    //     // crit instruction
    //     let memoTextReqDto = {
    //         "moduleType":   "IP",
    //         "rStatus":      "A",
    //         "mtsn":         this.critRecord.instMtsn,
    //         "businessUnit": this.critRecord.businessUnit
    //     };

    //         if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
    //             return this.specificCriteriaDetailService.getMemoText(memoTextReqDto)
    //                 .then(data => {
    //                     if (data && data.memoHtml !== null && data.memoHtml !== "") {
    //                         this.instructionMemoText = data.memoHtml;
    //                         this.dataLoading = true;
    //                         $("#instructionsMemo").html(this.instructionMemoText);
    //                         this.critRecord.instText = this.instructionMemoText
    //                     }
    //                     else{
    //                         $("#instructionsMemo").html("");
    //                     }
    //                     this.dataLoading = false;
    //                     deferred.resolve();
    //                 });
    //         }
    //         else{
    //             $("#instructionsMemo").html("");
    //             deferred.resolve();
    //         }

    //     return deferred.promise;
    // }

    getAqlSampleListByPlanCode () {
        var deferred = this.$q.defer();
        if ( this.domain.selectedListRow && this.domain.selectedListRow.planCode && this.domain.selectedListRow.businessUnit ) {
            let params = {
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "planCode":     this.domain.selectedListRow.planCode
            };
            this.specificCriteriaDetailService.getAqlSampleList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#riCommonCriteriaDetailWarningModal" ).modal( "show" );
                    deferred.reject();
                } else {
                    this.aqlArrayList = [];
                    this.aqlArrayList =  data.aqlSampleList;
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
    
    // visibleAttachmentSaveEvent(attachmentGrp){
    //     this.critRecord.attachmentGrpViewable = attachmentGrp
    //     this.critRecord.isVisibleAttachmentRevised = "T"
    //     this.dataChanged();
    // }

    // dmTemplateAttachmentSaveEvent ( attachmentGrp ) {
    //     this.critRecord.attachmentGrpTemplate = attachmentGrp;
    //     this.critRecord.isDmAttachmentRevised = "T";
    //     this.dataChanged();
    // }

    // instAttachmentSaveEvent ( attachmentGrp ) {
    //     this.critRecord.attachmentGrp = attachmentGrp;
    //     this.critRecord.isInstAttachmentRevised = "T";
    // }

    // updateDomainCritObjectOnTabChange () {
    //     if ( this.critRecord ) {
    //         if ( this.isDataModified && !this.isScreenReadOnly ) {
    //             // this.assignBooleanFieldToStringProperty();
    //             this.critRecord.dateExpires = this.dateToFrmtDate( this.critRecord.dateExpires );
    //             this.domain.modifiedCritRecord = this.critRecord;
    //         }
    //         else{
    //             this.domain.modifiedCritRecord = this.domain.modifiedCritRecord? this.domain.modifiedCritRecord: null;
    //         }
    //     }
    // }

    // // assignBooleanFieldToStringProperty(){
    // //     this.critRecord.prvntIfPriorCritIncmp = this.convertBooleanPropertiesToString(this.prvntIfPriorCritIncmp);
    // //     this.critRecord.requireRevision = this.convertBooleanPropertiesToString(this.requireRevision);
    // //     this.critRecord.firstarticle = this.convertBooleanPropertiesToString(this.firstarticle);
    // //     this.critRecord.rework = this.convertBooleanPropertiesToString(this.rework);
    // //     this.critRecord.engineering = this.convertBooleanPropertiesToString(this.engineering);
    // //     this.critRecord.lotByLot =  this.convertBooleanPropertiesToString(this.lotByLot);
    // //     this.critRecord.measurementReq = this.convertBooleanPropertiesToString(this.measurementReq);
    // //     this.critRecord.allowAttributeSpecs = this.convertBooleanPropertiesToString(this.allowAttributeSpecs);
    // //     this.critRecord.toolNumbersRequired = this.convertBooleanPropertiesToString(this.toolNumbersRequired);
    // // }

    // convertBooleanPropertiesToString ( property ) {
    //     return property == true ? "T" : "F";
    // }

    instructionsModified(){
        this.critRecord.isInstTextRevised = 'T';
        this.critRecord.instText = $( "#instructionsMemo" ).html();
        this.dataChanged();
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.domain.recordModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true
        }
    }

    createNewCrit (isFromCopyHeader) {
        this.domain.recordCreationInProcess = true;
        // if(isFromCopyHeader){
        //     this.domain.headerDisable = true
        // }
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
        this.domain.selectedListRow.partNumber = this.getPartNumberBasedOnState();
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
        this.domain.selectedListRow.isReviewTextRevised = "F";
        this.domain.selectedListRow.prvntIfPriorCritIncmp = "F";
        this.domain.selectedListRow.ipCriteriaPk = 0;
        this.domain.selectedListRow.critSn = 0;
        this.domain.selectedListRow.measurementReq = "F";
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedListRow.periodType = "N";
        this.domain.selectedListRow.accountability = "C";
        this.domain.selectedListRow.critStatus = this.getCritStatusBasedOnParams();
        this.domain.selectedListRow.toleranceType = "T";
        this.domain.selectedListRow.dateExpires = null;
        this.dateExpires = null;
        this.domain.selectedListRow.critDate = null;
        this.critDate = null;
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.visibleAttachmentSettings.attachmentGrp = 0;
        this.isToolNumberDisable = true;
        if(isFromCopyHeader){
            this.copyHeaderFromCurrentRecord();
        }
        $( "#instructionsMemo" ).html( "" );
        this.emptyDescriptionFields();
        this.enableDisableFrequencyFields();
        this.enableDisableMeasurmentReq();
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();
        // this.updateHeaderInfo( this.critRecord );
        if ( this.domain.selectedListRow.planCode ) {
            this.populateDescriptionField( "methodDesc", "planName", "planCode", this.methodList );
            this.getAqlSampleListByPlanCode();
            this.enableDisableBasedOnPlanCode();
            this.dependentListPopulateDefault();
        }
        if ( this.domain.selectedListRow.classification ) {
            this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        }
        this.dataChanged();
    }

    // copyHeaderFromCurrentRecord(){
    //     this.critRecord.operationCode = this.domain.selectedListRow.operationCode;
    //     this.critRecord.partNumber = this.domain.selectedListRow.partNumber;
    //     this.critRecord.processCode = this.domain.selectedListRow.processCode;
    //     this.critRecord.stepOrder = this.domain.selectedListRow.stepOrder;
    //     this.critRecord.stepOrderSub = this.domain.selectedListRow.stepOrderSub;
    //     this.critRecord.partRevision = this.domain.selectedListRow.partRevision;
    //     this.critRecord.customerNumber = this.domain.selectedListRow.customerNumber;
    // }

    // getCritStatusBasedOnParams () {
    //     let critStatus = "";
    //     if ( this.domain.riSetup.reqCritApproval == "F" ) {
    //         critStatus = "A";
    //     } else {
    //         if ( this.domain.riSetup.reqNewCritReadyAppr == "F" ) {
    //             critStatus = "W";
    //         } else {
    //             critStatus = "N";
    //         }
    //     }

    //     return critStatus;
    // }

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

    // calculateToleranceFieldValues(){
    //     if(!this.dataLoading){
    //         if(this.critRecord.toleranceType == "B" && this.critRecord.target != null){
    //             this.critRecord.specMin = parseFloat(this.critRecord.target) - parseFloat(this.critRecord.bilateralTolerance);
    //             this.critRecord.specMax = parseFloat(this.critRecord.target) + parseFloat(this.critRecord.bilateralTolerance);
    //             this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
    //             this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
    //             this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
    //             this.critRecord.bilateralTolerance = this.convertToDecimalPlaces(this.critRecord.bilateralTolerance);
    //             this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
    //         }
    //         if(this.critRecord.toleranceType == "U" && this.critRecord.target != null){
    //             this.critRecord.specMin = parseFloat(this.critRecord.target) - parseFloat(this.critRecord.negativeTolerance);
    //             this.critRecord.specMax = parseFloat(this.critRecord.target) + parseFloat(this.critRecord.positiveTolerance);
    //             this.critRecord.specMin = this.convertToDecimalPlaces(this.critRecord.specMin);
    //             this.critRecord.specMax = this.convertToDecimalPlaces(this.critRecord.specMax);
    //             this.critRecord.negativeTolerance = this.convertToDecimalPlaces(this.critRecord.negativeTolerance);
    //             this.critRecord.target = this.convertToDecimalPlaces(this.critRecord.target);
    //         }
    //         this.dataChanged();
    //     }
    // }

    emptyCharecteristicFields(){
        if(!this.dataLoading){
            this.domain.selectedListRow.specMin = null;
            this.domain.selectedListRow.specMax = null;
            this.domain.selectedListRow.negativeTolerance = null;
            this.domain.selectedListRow.positiveTolerance = null;
            this.domain.selectedListRow.bilateralTolerance = null;
            this.domain.selectedListRow.target = null;
        }
    }

    // convertToDecimalPlaces(fieldValue){
    //     if(fieldValue && this.critRecord.minimumDecimalPrecision != null && this.critRecord.minimumDecimalPrecision > 0){
    //         return parseFloat(fieldValue).toFixed(this.critRecord.minimumDecimalPrecision)
    //     }
    //     return fieldValue
    // }

    
    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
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
            superOnContentReady(e); 
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.riCommonCriteriaHistoryListGridContainer, self.riCommonCriteriaHistoryListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riCommonCriteriaHistoryListGridContainer, self.riCommonCriteriaHistoryListGenericName, self.gridConfigList, self.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.riCommonCriteriaHistoryList );
        };
        return gridConfig;
    }

    openRiCommonCriteriaHistory(){
        if(this.domain.selectedListRow && this.domain.selectedListRow.riCommCritPk > 0)
        {
            let params = {
                critCode: this.domain.selectedListRow.critCode,
                businessUnit: this.domain.selectedListRow.businessUnit
            }
            this.riCommonCriteriaDetailService.getRiCommCritHistory(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element("#riCommonCriteriaDetailWarningModal").modal("show");
                }
                else{
                    angular.element("#criteriaAuditTrailModal").modal("show");
                    this.riCommonCriteriaHistoryListGridConfig = this.listGetGridConfig(this);
                    this.riCommonCriteriaHistoryList = [];
                    if(data.riCommCritHistList){
                        this.riCommonCriteriaHistoryList = data.riCommCritHistList
                    }
                }
            })
        }
    }
    

    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", super.getGoingToState() );
    //             if ( this.checkGoingToStateToSaveModifiedData()  && (this.isDataModified || this.domain.modifiedCritRecord )) {
    //                 event.preventDefault();
    //                 this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 angular.element( '#specCriteriaDetailWarningModal' ).modal( 'show' );
    //             } else {
    //                 this.updateDomainCritObjectOnTabChange();
    //             }
    //             doLogout = false;

    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //         case "tip:logout":
    //             $log.info( "unloadHandler" );
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }

    // warnClickOK () {
    //     switch ( this.okExecute ) {
    //         case "methodReset":
    //             this.resetMethod();
    //         default:
    //             break;
    //     }
    //     this.okExecute = null;
    // }

    // emptyDescriptionFields(){
    //     this.methodDesc = ""
    //     this.classificationCodeDesc =""
    //     this.skillLevelDesc=""
    //     this.inspectionLevelDesc = ""
    // }

    // getPartNumberBasedOnState(){
    //     let partNumber = null;
    //     if(this.$state.current.name.includes("workinstruction")){
    //         partNumber = (this.workinstructiondomain.workInstructions.header && this.workinstructiondomain.workInstructions.header.partNumber)?  this.workinstructiondomain.workInstructions.header.partNumber : partNumber;
    //     }
    //     return partNumber;
    // }

}

export default RiCommonCriteriaDetailController;
