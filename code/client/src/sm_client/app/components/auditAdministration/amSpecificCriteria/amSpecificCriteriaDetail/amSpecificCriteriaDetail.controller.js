// LINT_TAG A022F4178099BBCA89BB566309CB47C295D5A82CDF8D2FCE82B2E7FE9F13F316
'use strict';
import $log from 'hlog';
import AmSpecificCriteriaController from '../amSpecificCriteria.controller';
import GridController from '../../../grid/grid.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class AmSpecificCriteriaListController extends AmSpecificCriteriaController {
    constructor ( amSpecificCriteriaDetailService, dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amSpecificCriteriaDetail', dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.amspecificcriteriadomain = amspecificcriteriadomain;
        this.amSpecificCriteriaDetailService = amSpecificCriteriaDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "amSpecificCriteriaDetail tip:logout" );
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

        this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            if(this.amspecificcriteriadomain.doCreateNew) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();    
            }
        } );

        this.amspecificcriteriadomain.createNewDisable = false;
        this.amspecificcriteriadomain.deleteDisable = false;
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
            "useDmTemplate":       true
        };

        this.setupAttachBars( this.dmTemplateAttachmentSettings );
        this.setupAttachBars( this.instructionAttachSettings );
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.critRecord = this.amspecificcriteriadomain.modifiedCritRecord ? angular.copy( this.amspecificcriteriadomain.modifiedCritRecord ) : angular.copy( this.amspecificcriteriadomain.selectedListRow );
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
            this.amspecificcriteriadomain.deleteDisable = true;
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
        this.amspecificcriteriadomain.saveDataDisable = this.amspecificcriteriadomain.modifiedCritRecord || this.isDataModified ? false : true;
        if ( this.amspecificcriteriadomain.accessType != "E" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
            this.amspecificcriteriadomain.deleteDisable = true;
            if ( this.amspecificcriteriadomain.accessType != "E" ) {
                this.amspecificcriteriadomain.createNewDisable = true;
            }
        } else if ( this.amspecificcriteriadomain.modifiedCritRecord || this.isDataModified ) {
            this.amspecificcriteriadomain.createNewDisable = true;
            this.amspecificcriteriadomain.deleteDisable = true;
        } else if ( this.amspecificcriteriadomain.selectedListRow ) {
            this.amspecificcriteriadomain.createNewDisable = false;
            this.amspecificcriteriadomain.deleteDisable = false;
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
        this.amSpecificCriteriaDetailService.getDescriptionListsData().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#amSpecificCriteriaDetailWarningModal" ).modal( "show" );
                deferred.reject();
            } else {
                this.skillLevelList = data.skillLevelList;
                this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel" );
                deferred.resolve();
            }
        } );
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
                        this.critRecord.inspectionLevel = this.amspecificcriteriadomain.ipSetup.initMinorSampLvl1916;
                        break;
                    case 'Major':
                        this.critRecord.inspectionLevel = this.amspecificcriteriadomain.ipSetup.initMajorSampLvl1916;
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
            return this.amSpecificCriteriaDetailService.getMemoText( memoTextReqDto )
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
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                // this.assignBooleanFieldToStringProperty();
                // this.critRecord.dateExpires = this.dateToFrmtDate( this.critRecord.dateExpires );
                this.amspecificcriteriadomain.modifiedCritRecord = this.critRecord;
            } else {
                this.amspecificcriteriadomain.modifiedCritRecord = this.amspecificcriteriadomain.modifiedCritRecord ? this.amspecificcriteriadomain.modifiedCritRecord : null;
            }
        }
    }

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.amspecificcriteriadomain.saveDataDisable = false;
            this.amspecificcriteriadomain.createNewDisable = true;
            this.amspecificcriteriadomain.deleteDisable = true;
            this.updateButtons();
        }
    }

    createNewCrit () {
        this.amspecificcriteriadomain.doCreateNew = false;
        this.amspecificcriteriadomain.recordCreationInProcess = true;
        this.amspecificcriteriadomain.saveDataDisable = false;
        this.amspecificcriteriadomain.deleteDisable = true;
        this.amspecificcriteriadomain.createNewDisable = true;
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

    openAmSpecificCriteriaHistory () {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params = {
                "critSn":     this.critRecord.critSn,
                "businessUnit": this.critRecord.businessUnit
            };
            this.amSpecificCriteriaDetailService.getAmSpecificCriteriaHistory( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#amSpecificCriteriaDetailWarningModal" ).modal( "show" );
                } else {
                    angular.element( "#amSpecificCriteriaAuditTrailModal" ).modal( "show" );
                    this.amSpecificCriteriaHistoryListGridConfig = this.listGetGridConfig( this );
                    this.amSpecificCriteriaHistoryList = [];
                    if ( data.amCriteriaList ) {
                        this.amSpecificCriteriaHistoryList = data.amCriteriaList;
                    }
                }
            } );
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.amSpecificCriteriaDetailService.getListGridColumns( this.vari[0] );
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
        gridConfig.stateStoring = initGridStateStoring( self, self.amSpecificCriteriaListGridContainer, self.amSpecificCriteriaListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.amSpecificCriteriaListGridContainer, self.amSpecificCriteriaListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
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
                if ( this.checkGoingToStateToSaveModifiedData() && ( this.isDataModified || this.amspecificcriteriadomain.modifiedCritRecord ) ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#amSpecificCriteriaDetailWarningModal' ).modal( 'show' );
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

export default AmSpecificCriteriaListController;
