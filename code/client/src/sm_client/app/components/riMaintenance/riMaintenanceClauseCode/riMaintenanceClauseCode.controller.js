// LINT_TAG 2F569FFD46509EAACAEE555CBE2AD5D18A10033B194AAEC9105A27F2A66F6ECA
'use strict';
import $log from 'hlog';
import RiMaintenanceController from '../riMaintenance.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';

class RiMaintenanceClauseCodeController extends RiMaintenanceController {
    constructor(riMaintenanceClauseCodeService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $location, $timeout, riMaintenanceService, messageDialogBoxService) {
        super("riMaintenanceClauseCode", riMaintenanceClauseCodeService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        super.activate();
        this.riMaintenanceClauseCodeService = riMaintenanceClauseCodeService;
        this.riMaintenanceService = riMaintenanceService
        this.$location = $location;
        this.domain = commoditycodedomain;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.riMaintenanceClauseCodeListGridContainer = this.enums.RI_MAINTENANCE_CLAUSE_CODE_LIST_GRID_CONTAINER;
        this.riMaintenanceClauseCodeListGenericName = this.enums.RI_MAINTENANCE_CLAUSE_CODE_LIST_GENERIC_NAME;
        this.riMaintenanceClauseCodeListData = [];
        //this.gridConfig = this.getGridConfig();
        this.new = false;
        this.selectedKey = null;
        this.clauseCode = null;
        this.gcommCodeToClauseRelPk = 0;
        this.clickOkAction = null;

        this.loadData();
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'UPDATE_LANG', function ( ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self_.loadClauseCodeList();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self_.saveData();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self_.cancelData();
        } );
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self_.domain.recordEdited ) {
                event.preventDefault();
                self_.warningMessage = self_.vari[0].SAVE_DATA_WARNING;
                angular.element('#riMaintenanceClauseCodeWarningModal').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    loadData () {
        this.clauseCodeAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       false
        };
        this.setupAttachBars(this.clauseCodeAttachmentSettings);
        this.getClauseList();
        this.loadRiMaintenanceClauseCodeList();
        this.riMaintenanceClauseCodeListGridConfig = this.riMaintenanceClauseCodeSetGridConfig( this );
    }

    
    riMaintenanceClauseCodeSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getRiMaintenanceClauseCodeGridColumns( this.vari[0] );
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.riMaintenanceClauseCodeListGridContainer);

            if (this.domain.riMaintenanceClauseCodeListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.currentSelectedClauseCode;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    this.riMaintenanceClauseCodeListData = e.component.getSelectedRowsData(0)[0];
                    if (this.riMaintenanceClauseCodeListData) {
                        this.domain.currentSelectedRI = this.riMaintenanceClauseCodeListData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.currentClauseCodeGridResults = this.mapSource.store()._array;

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .done((items) => {
                            $log.info('My filtered datasource', items);
                            this.currentClauseCodeGridResults = items;
                            if (!this.firstLoad) {
                                this.setRecord(this.currentClauseCodeGridResults[0]);
                            } else {
                                this.firstLoad = false;
                            }
                        });
                }
            }
        }; 
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
            } else {
                this.setRecord(e.data);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if(e.selectedRowKeys.length > 0) {
                e.component.byKey(e.selectedRowKeys[0]).then(keyData => { this.loadComment(keyData); });
            } else {
                $("#clauseCodeNotes").html("");
                this.clauseCodeAttachmentSettings.attachmentGrp = 0;
                this.setupAttachBars(this.clauseCodeAttachmentSettings);
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.riMaintenanceClauseCodeListGridContainer, this.riMaintenanceClauseCodeListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.riMaintenanceClauseCodeListGridContainer, this.riMaintenanceClauseCodeListGenericName, this.riMaintenanceClauseCodeListGridConfig, this.vari[0], this.qyeryButton );
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riMaintenanceClauseCodeListGridContainer);
        dataGrid.selectRows(this.currentSelectedClauseCode, false);
    }

    allowFirst(){
        return this.currentClauseCodeIndex != 0 && this.riMaintenanceClauseCodeListData.length;
    }
    
    allowPrev(){
        return this.currentClauseCodeIndex != 0 && this.riMaintenanceClauseCodeListData.length;
    }
    
    allowNext(){
        return this.currentClauseCodeIndex != this.riMaintenanceClauseCodeListData.length-1 && this.riMaintenanceClauseCodeListData.length;
    }

    allowLast() {
        return this.currentClauseCodeIndex != this.riMaintenanceClauseCodeListData.length-1 && this.riMaintenanceClauseCodeListData.length;
    }

    prevRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1 && this.currentClauseCodeIndex > 0) {
            this.currentClauseCodeIndex--;
            this.setRecord(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    nextRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1 && this.currentClauseCodeIndex < this.currentClauseCodeGridResults.length - 1) {
            this.currentClauseCodeIndex++;
            this.setRecord(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    firstRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1) {
            this.currentClauseCodeIndex = 0;
            this.setRecord(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    lastRecord() {
        if (this.currentClauseCodeGridResults && this.currentClauseCodeGridResults.length > 1) {
            this.currentClauseCodeIndex = this.currentClauseCodeGridResults.length - 1;
            this.setRecord(this.currentClauseCodeGridResults[this.currentClauseCodeIndex]);
        }
    }

    setRecord(record) {
        this.currentSelectedClauseCode = record;
        this.currentClauseCodeIndex = this.currentClauseCodeGridResults.indexOf(record);
        this.loadComment(record);
        this.changeSelectedRow();
    }

    loadComment(keyData) {
        let memoRequestDto = {
            "moduleType": "NC",
            "rStatus": "A",
            "mtsn": keyData.clauseMtsn,
            "businessUnit": keyData.businessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.dataService.getMemo(memoRequestDto)
                .then(data => {
                    $("#clauseCodeNotes").html(data.data.memoHtml);
                });
        } else {
            $("#clauseCodeNotes").html("");
        }
        this.clauseCodeAttachmentSettings.attachmentGrp = keyData.attachmentGrp;
        this.setupAttachBars(this.clauseCodeAttachmentSettings);
    }

    loadRiMaintenanceClauseCodeList () {
        if ( this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.commRefNum ) {
            let params = {
                "commRefNum": this.domain.modifiedRiIdentRec.commRefNum,
                "businessUnit": this.domain.modifiedRiIdentRec.businessUnit,
            };
            this.listRiMaintenanceClauseCodes( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#riMaintenanceClauseCodeWarningModal" ).modal( "show" );
                } else {
                    if ( data.relationList ) {
                        this.riMaintenanceClauseCodeListData = data.relationList;
                    } else {
                        this.riMaintenanceClauseCodeListData = [];
                    }
                    this.originalClauseCodeData = angular.copy( this.riMaintenanceClauseCodeListData );
                    getGridInstance(this.riMaintenanceClauseCodeListGridContainer).refresh();
                }
            } );
        }
    }

    getClauseList() {
        let userData = this.dataService.getUser().getUserData();
        let params = {
            "loginId": userData.loginId,
            "businessUnit": userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "rStatus": 'A'
        }
        return this.dataService.getPurchasingDetailClauseList(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#riMaintenanceClauseCodeWarningModal').modal('show');
            } else {
                this.clauseList = data.data;
            }
        });
    }

    warningModalOkClick() {
        let action = this.clickOkAction;
        this.clickOkAction = null;
        if(action) {
            action();
        }
    }

    listRiMaintenanceClauseCodes(params){
        return this.dataService.listRiMaintenanceClauseCodes(params).then(result => result.data);
    }

    saveUpdateRiMaintenanceClauseCode(params){
        return this.dataService.saveUpdateRiMaintenanceClauseCode(params).then(result => result.data);
    }

    listClauseCodes(params) {
        return this.dataService.listClauseCodes(params).then(result => result.data);
    }
    
    getRiMaintenanceClauseCodeGridColumns(lang) {
        let columns = [
            {
                allowEditing: true,
                alignment: 'center',
                dataField: 'clauseCode',
                caption: lang.CLAUSE_ID
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'clauseDesc',
                caption: lang.DESCRIPTION,
                cssClass: 'readonly'
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                cssClass: 'readonly'
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
                cssClass: 'readonly'
            }
        ];
        return columns;
    }
}

export default RiMaintenanceClauseCodeController;
