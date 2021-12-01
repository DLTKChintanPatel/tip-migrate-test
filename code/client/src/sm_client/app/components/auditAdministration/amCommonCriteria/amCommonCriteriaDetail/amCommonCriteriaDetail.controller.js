// LINT_TAG 71E49412893C72F22AB8D26D7F332FF93B2B64FF7F32E21DDFC9B14F5FEB38F3
'use strict';
import $log from 'hlog';
import AmCommonCriteriaController from '../amCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class AmCommonCriteriaListController extends AmCommonCriteriaController {
    constructor ( amCommonCriteriaDetailService, dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amCommonCriteriaDetail', dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.amCommonCriteriaDetailService = amCommonCriteriaDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        var self = this;

        this.amCommonCriteriaHistoryListGridContainer = this.enums.AM_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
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
            self.domain.modifiedCritRecord = null;
            self.clearRecordChanged();
            self.isDataModified = false;
            self.emptyDescriptionFields();
            self.$state.go('app.amcommoncriteria.amcommoncriteriadetail', {}, { "reload": 'app.amcommoncriteria.amcommoncriteriadetail' });
            // self.loadDataOnScreen();
        } );

        //this.frequencyTypeList = [ "", "D", "W", "M", "Y" ];
        this.qtyTypeList = [ "", "P", "L" ];
        this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            if (this.domain.doCreateNew) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();
            }
        });
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        //this.updateButtons();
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
            "useDmTemplate":       true,
            "excludeDocRev":       true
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
            "excludeDocRev":       true
        };

        this.auditTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AM",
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
        this.setupAttachBars( this.instructionAttachSettings );
        this.setupAttachBars( this.auditTextAttachSettings );
        this.domain.allAttachmentBarSettings = [
            this.dmTemplateAttachmentSettings,
            this.instructionAttachSettings,
            this.auditTextAttachSettings
        ];
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.critRecord = this.domain.modifiedCritRecord ? angular.copy( this.domain.modifiedCritRecord ) : angular.copy( this.domain.selectedListRow );
        if ( this.critRecord ) {
            this.critDate = this.frmtDateToDate( this.critRecord.critDate );
            this.critRecord.minScore = this.convertToDecimalPlaces( this.critRecord.minScore );
            this.critRecord.maxScore = this.convertToDecimalPlaces( this.critRecord.maxScore );
            this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
            this.dmTemplateAttachmentSettings.businessUnit = this.critRecord.businessUnit;
            this.instructionAttachSettings.attachmentGrp = this.critRecord.attachmentGrp;
            this.instructionAttachSettings.businessUnit = this.critRecord.businessUnit;
            this.skillLevelChanged();
            this.updateHeaderInfo( this.critRecord );
            this.loadInstructionMemoText().then( () => {
                self.manageScreenAccess();
                self.dataLoading = false;
            });
        } else {
            this.domain.deleteDisable = true;
            this.updateHeaderInfo();
            self.manageScreenAccess();
            self.dataLoading = false;
        }
    }

    manageScreenAccess () {
        this.isToolNumberDisable = false;
        this.domain.isScreenReadOnly = false;
        this.domain.saveDataDisable = this.domain.modifiedCritRecord || this.isDataModified ? false : true;
        if ( this.domain.accessType != "E" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.domain.isScreenReadOnly = true;
            if (this.edInstance) {
                this.edInstance.option("readOnly", this.domain.isScreenReadOnly);
            }
            this.dmTemplateAttachmentSettings.isViewOnly = this.domain.isScreenReadOnly;
            this.instructionAttachSettings.isViewOnly = this.domain.isScreenReadOnly;
            this.domain.deleteDisable = true;
            if ( this.domain.accessType != "E" ) {
                this.domain.createNewDisable = true;
            }
        } else if ( this.domain.modifiedCritRecord || this.isDataModified ) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        } else if ( this.domain.selectedListRow ) {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
        }
        //this.updateButtons();
    }

    convertStringToBoolean ( property ) {
        return property == "T" ? true : false;
    }

    loadDescriptionListsData () {
        this.skillLevelElementArrayList = [];
        this.skillLevelList = [];
        let deferred = this.$q.defer();
        this.amCommonCriteriaDetailService.getAmCriteriaDropDownInfo().then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#amCommonCriteriaDetailWarningModal" ).modal( "show" );
                deferred.reject();
            } else {
                this.skillLevelList = data.skillLevelList;
                this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel" );
                this.skillLevelElementArrayList.sort();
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
                    $log.info("getMemoText results: ", data);
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.domain.memoText = data.memoHtml;
                    } else {
                        this.domain.memoText = '';
                    }
                    this.dataLoading = false;
                    this.domain.memoTextEdited = false;
                    this.clearRecordChanged();
                    deferred.resolve();
                } );
        } else {
            this.domain.memoText = '';
            this.domain.memoTextEdited = false;
            this.clearRecordChanged();
            deferred.resolve();
        }

        return deferred.promise;
    }

    skillLevelChanged () {
        this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
        this.markRecordChanged();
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
            if ( this.isDataModified && !this.domain.isScreenReadOnly ) {
                // this.assignBooleanFieldToStringProperty();
                // this.critRecord.dateExpires = this.dateToFrmtDate( this.critRecord.dateExpires );
                this.domain.modifiedCritRecord = this.critRecord;
            } else {
                this.domain.modifiedCritRecord = this.domain.modifiedCritRecord ? this.domain.modifiedCritRecord : null;
            }
        }
    }

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    dataChanged () {
        if ( !this.dataLoading && !this.domain.isScreenReadOnly ) {
            this.isDataModified = true;
            this.markRecordChanged();
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            //this.updateButtons();
        }
    }

    createNewCrit () {
        this.domain.doCreateNew = false;
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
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
        this.dmTemplateAttachmentSettings.businessUnit = this.userData.businessUnit;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.instructionAttachSettings.businessUnit = this.userData.businessUnit;
        this.emptyDescriptionFields();
        this.updateHeaderInfo( this.critRecord );
        // this.updateButtons();
        this.dataChanged();
        this.domain.memoText = '';
        this.domain.memoTextEdited = true;
        this.domain.isScreenReadOnly = this.domain.accessType !== "E";
    }

    convertToDecimalPlaces ( fieldValue ) {
        if ( fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && fieldValue !== '' && this.critRecord.minimumDecimalPrecision != null && this.critRecord.minimumDecimalPrecision > 0 ) {
            return parseFloat( fieldValue ).toFixed( this.critRecord.minimumDecimalPrecision );
        }
        return fieldValue;
    }

    openAmCommonCriteriaHistory () {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params = {
                "critSn":       this.critRecord.critSn,
                "businessUnit": this.critRecord.businessUnit
            };
            this.amCommonCriteriaDetailService.getAmCommonCriteriaHistory( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#amCommonCriteriaDetailWarningModal" ).modal( "show" );
                } else {
                    angular.element( "#amCommonCriteriaAuditTrailModal" ).modal( "show" );
                    this.auditMemoText = "";
                    this.amCommonCriteriaHistoryListGridConfig = this.listGetGridConfig( this );
                    this.amCommonCriteriaHistoryListGenericName = this.enums.AM_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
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
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let dataGrid = getGridInstance( self.amCommonCriteriaHistoryListGridContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && self.amCommonCriteriaHistoryList && self.amCommonCriteriaHistoryList.length > 0 ) {
                e.component.selectRowsByIndexes( 0 );
                let rowData = e.component.getSelectedRowsData(0)[0];
                if (rowData) {
                    self.loadAuditInstructionMemoText(rowData);
                }
            } else {
                self.loadAuditInstructionMemoText(keys[0]);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.loadAuditInstructionMemoText(e.data);
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.amCommonCriteriaHistoryListGridContainer, self.amCommonCriteriaHistoryListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.amCommonCriteriaHistoryListGridContainer, self.amCommonCriteriaHistoryListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadAuditInstructionMemoText (rowData) {
        let memoTextReqDto = {
            "moduleType":   "AM",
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
                if ( this.checkGoingToStateToSaveModifiedData() && ( this.isDataModified || this.domain.modifiedCritRecord || this.domain.recordChanged ) ) {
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
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    updateTextFlags() {
        this.markRecordChanged();
        this.domain.memoTextEdited = true;
        this.isDataModified = true;
    }

    getEditorConfig() {
        $log.info("getEditorConfig");
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        editorConfig.width = '100%';
        editorConfig.readOnly = this.domain.isScreenReadOnly;
        // editorConfig.readOnly = 'vm.screenIsViewOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            self.edInstance = e.component;
            let quillInstance = self.edInstance.getQuillInstance();
            quillInstance.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateTextFlags();
                }
            });
        };
        editorConfig.bindingOptions = {
            "value": 'vm.domain.memoText'
        };
        return editorConfig;
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.edInstance.option('height', '1000px');
        } else {
            this.edInstance.option('height', '150px');
        }
    }
}

export default AmCommonCriteriaListController;
