// LINT_TAG 778097AA3791B8648C083F7584EC17AB289E023BC852F9428134783E3C648D33
'use strict';
import $log from 'hlog';
import AmCommonCriteriaController from '../amCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class AmCommonCriteriaListController extends AmCommonCriteriaController {
    constructor ( amCommonCriteriaDetailService, dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amCommonCriteriaDetail', dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.amcommoncriteriadomain = amcommoncriteriadomain;
        this.amCommonCriteriaDetailService = amCommonCriteriaDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "amCommonCriteriaDetail tip:logout" );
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
            if(this.amcommoncriteriadomain.doCreateNew) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();    
            }
        })
        this.amcommoncriteriadomain.createNewDisable = false;
        this.amcommoncriteriadomain.deleteDisable = false;
        this.updateButtons();
    }

    initAttachmentBars () {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "AM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true
        };

        this.instructionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "AM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.dmTemplateAttachmentSettings );
        this.setupAttachBars( this.instructionAttachSettings );
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.critRecord = this.amcommoncriteriadomain.modifiedCritRecord ? angular.copy( this.amcommoncriteriadomain.modifiedCritRecord ) : angular.copy( this.amcommoncriteriadomain.selectedListRow );
        if ( this.critRecord ) {
            this.critDate = this.frmtDateToDate( this.critRecord.critDate );
            this.critRecord.minScore = this.convertToDecimalPlaces( this.critRecord.minScore );
            this.critRecord.maxScore = this.convertToDecimalPlaces( this.critRecord.maxScore );
            this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
            this.instructionAttachSettings.attachmentGrp = this.critRecord.attachmentGrp;
            this.skillLevelChanged();
            this.updateHeaderInfo( this.critRecord );
            this.loadInstructionMemoText();
        } else {
            this.amcommoncriteriadomain.deleteDisable = true;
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
        this.amcommoncriteriadomain.saveDataDisable = this.amcommoncriteriadomain.modifiedCritRecord || this.isDataModified ? false : true;
        if ( this.amcommoncriteriadomain.accessType != "E" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
            this.amcommoncriteriadomain.deleteDisable = true;
            if ( this.amcommoncriteriadomain.accessType != "E" ) {
                this.amcommoncriteriadomain.createNewDisable = true;
            }
        } else if ( this.amcommoncriteriadomain.modifiedCritRecord || this.isDataModified ) {
            this.amcommoncriteriadomain.createNewDisable = true;
            this.amcommoncriteriadomain.deleteDisable = true;
        } else if ( this.amcommoncriteriadomain.selectedListRow ) {
            this.amcommoncriteriadomain.createNewDisable = false;
            this.amcommoncriteriadomain.deleteDisable = false;
        }
        this.updateButtons();
    }

    convertStringToBoolean ( property ) {
        return property == "T" ? true : false;
    }

    loadDescriptionListsData () {
        this.skillLevelElementArrayList = [];
        this.skillLevelList = [];
        let deferred = this.$q.defer();
        this.amCommonCriteriaDetailService.getDescriptionListsData().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#amCommonCriteriaDetailWarningModal" ).modal( "show" );
                deferred.reject();
            } else {
                this.skillLevelList = data.skillLevelList;
                this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel" );
                deferred.resolve();
            }
        } );
        return deferred.promise;
    }
    

    loadInstructionMemoText () {
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "AM",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.amCommonCriteriaDetailService.getMemoText( memoTextReqDto )
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.amspecificcriteriadomain.memoText = data.memoHtml;
                    } else {
                        this.amspecificcriteriadomain.memoText = '';
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            deferred.resolve();
        }

        return deferred.promise;
    }

    skillLevelChanged () {
        this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    dependentListPopulateDefault () {
        // dependent on planCode and classification
        let cls = this.critRecord.classification;
        let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
        let pcode = this.critRecord.planCode;
        let tarr;
        switch ( pcode ) {
            case "1916":
                let tempArray = this.classCodeList.filter( item => item.classCriticalityCode );
                this.generateElementArrayFromObjects( tempArray, this.classCodeElementArrayList, "classification" );
                tarr = this.levelList.filter( item => item.planCode == "1916" );
                this.generateElementArrayFromObjects( tarr, this.inspectionLevelList, "inspectionLevel" );

                switch ( level ) {
                    case 'Minor':
                        this.critRecord.inspectionLevel = this.amcommoncriteriadomain.ipSetup.initMinorSampLvl1916;
                        break;
                    case 'Major':
                        this.critRecord.inspectionLevel = this.amcommoncriteriadomain.ipSetup.initMajorSampLvl1916;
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
            if ( this.amcommoncriteriadomain.ipSetup.lockoutZCritAql == "T" ) {
                this.aqlDisable = true;
                this.critRecord.aql = null;
            } else {
                this.aqlDisable = false;
            }

            if ( this.amcommoncriteriadomain.ipSetup.lockoutZCritInspLevel == "T" ) {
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

    getAqlSampleListByPlanCode () {
        var deferred = this.$q.defer();
        if ( this.critRecord && this.critRecord.planCode && this.critRecord.businessUnit ) {
            let params = {
                "businessUnit": this.critRecord.businessUnit,
                "planCode":     this.critRecord.planCode
            };
            this.amCommonCriteriaDetailService.getAqlSampleList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#amCommonCriteriaDetailWarningModal" ).modal( "show" );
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

    dmTemplateAttachmentSaveEvent ( attachmentGrp ) {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.dataChanged();
    }

    instAttachmentSaveEvent ( attachmentGrp ) {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                // this.assignBooleanFieldToStringProperty();
                // this.critRecord.dateExpires = this.dateToFrmtDate( this.critRecord.dateExpires );
                this.amcommoncriteriadomain.modifiedCritRecord = this.critRecord;
            } else {
                this.amcommoncriteriadomain.modifiedCritRecord = this.amcommoncriteriadomain.modifiedCritRecord ? this.amcommoncriteriadomain.modifiedCritRecord : null;
            }
        }
    }

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.amcommoncriteriadomain.saveDataDisable = false;
            this.amcommoncriteriadomain.createNewDisable = true;
            this.amcommoncriteriadomain.deleteDisable = true;
            this.updateButtons();
        }
    }

    createNewCrit () {
        this.amcommoncriteriadomain.doCreateNew = false;
        this.amcommoncriteriadomain.recordCreationInProcess = true;
        this.amcommoncriteriadomain.saveDataDisable = false;
        this.amcommoncriteriadomain.deleteDisable = true;
        this.amcommoncriteriadomain.createNewDisable = true;
        this.critRecord = {};
        this.critRecord.attachmentGrp = 0;
        this.critRecord.attachmentGrpTemplate = 0;
        this.critRecord.amCommCritPk = 0;
        this.critRecord.critSn = 0;
        this.critRecord.critCode = '';
        this.critRecord.passFailRequired = 'F';
        this.critRecord.businessUnit = this.userData.businessUnit;
        this.critRecord.critDate = null;
        this.critDate = null;
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.emptyDescriptionFields();
        this.updateHeaderInfo( this.critRecord );
        this.updateButtons();
        this.dataChanged();
    }

    convertToDecimalPlaces ( fieldValue ) {
        if ( fieldValue && this.critRecord.minimumDecimalPrecision != null && this.critRecord.minimumDecimalPrecision > 0 ) {
            return parseFloat( fieldValue ).toFixed( this.critRecord.minimumDecimalPrecision );
        }
        return fieldValue;
    }

    openAmCommonCriteriaHistory () {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params = {
                "critSn":     this.critRecord.critSn,
                "businessUnit": this.critRecord.businessUnit
            };
            this.amCommonCriteriaDetailService.getAmCommonCriteriaHistory( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#amCommonCriteriaDetailWarningModal" ).modal( "show" );
                } else {
                    angular.element( "#amCommonCriteriaAuditTrailModal" ).modal( "show" );
                    this.amCommonCriteriaHistoryListGridConfig = this.listGetGridConfig( this );
                    this.amCommonCriteriaHistoryList = [];
                    if ( data.auditCommonCriteriaList ) {
                        this.amCommonCriteriaHistoryList = data.auditCommonCriteriaList;
                    }
                }
            } );
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.amCommonCriteriaDetailService.getListGridColumns( this.vari[0] );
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
        gridConfig.stateStoring = initGridStateStoring( self, self.amCommonCriteriaListGridContainer, self.amCommonCriteriaListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.amCommonCriteriaListGridContainer, self.amCommonCriteriaListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ncListGridData );
        };
        return gridConfig;
    }

    emptyDescriptionFields(){
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc ="";
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.checkGoingToStateToSaveModifiedData() && ( this.isDataModified || this.amcommoncriteriadomain.modifiedCritRecord ) ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#amCommonCriteriaDetailWarningModal' ).modal( 'show' );
                } else {
                    this.updateDomainCritObjectOnTabChange();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default AmCommonCriteriaListController;
