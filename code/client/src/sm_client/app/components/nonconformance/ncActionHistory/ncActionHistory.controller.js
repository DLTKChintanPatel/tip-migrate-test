// LINT_TAG AD296B9FD2EE54AFF676DA65617F3E90CCB9513F87F7F9F91CCCC96FD83D2F80
'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';

class NcActionHistoryController extends NonconformanceController {
    constructor ( ncActionHistoryService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, notificationService ) {
        super( 'ncActionHistory', dataService, nonconformancedomain, ncActionHistoryService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService );
        super.activate();
        this.stateName = $state.current.name;
        this.domain = nonconformancedomain;
        this.ncActionHistoryService = ncActionHistoryService;
        this.warningMessage = "";
        this.$scope = $scope;
        this.$compile = $compile;
        this.parentScope = $scope.$parent.$parent.vm;
        this.ncData = this.domain.getNcData();
        this.ncRec = this.ncData ? this.ncData.ncRecord : {};
        this.ncActionHistoryGridContainer = this.enums.NONCONFORMANCE_ACTION_HISTORY_GRID_CONTAINER;
        this.ncActionHistoryGenericName = this.enums.NONCONFORMANCE_ACTION_HISTORY_GENERIC_NAME;
        this.ncActionHistoryData = [];

        this.count = 0;
        this.currentActionHistoryComments;

        let self = this;
        this.screenIsViewOnly = true;

        this.checkRecordLockStatus(this.ncRec.ncsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( data.isLocked && data.lockedBy != this.userData.loginId) {
                    let warningMessage = self.generateRecordLockInfoMessage(data);
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (self.notificationService) {
                        self.notificationService.subscribe("NC" + self.ncRec.ncsn + self.userData.businessUnit, self);
                    }
                }
            }
        });

        if ( this.userData.suppliers && this.userData.suppliers.length > 0 ) {
            $state.go( this.$state.previousState.name );
        } else {
        //if((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65!='N')){
            if ( this.vari ) {
                this.ncActionHistoryGridConfig = this.getActionHistoryGridConfig( this );
            } else {
                $scope.$on( 'LANGUAGE_READY', function () {
                    self.vari = self.dataService.returnLanguage();
                    self.ncActionHistoryGridConfig = self.getActionHistoryGridConfig( self );
                } );
            }
            this.loadData();
            $scope.$on( 'NC_RECORD_CHANGED', function () {
                self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            } );
        }

        this.getActionHistoryAttachmentSetting(null);

        $scope.$on('tip:logout', () => {
            $log.info("ncActionHistory tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout && window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                this.samlUserLogout();
            } else if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    loadData () {
        this.screenIsViewOnly = true;
        if ( this.domain.selectedListRow ) {
            let params = {
                "ncsn":         this.domain.selectedListRow.ncsn,
                "businessUnit": this.userData.businessUnit
            };
            this.ncActionHistoryService.getActionHistoryList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#warningMessNcAction" ).modal( "show" );
                } else {
                    if ( data.ncActionHistoryList ) {
                        this.ncActionHistoryData = data.ncActionHistoryList;
                    } else {
                        this.ncActionHistoryData = [];
                    }
                }
            } );
            super.setHeaderInfo(this.ncRec, this.parentScope);
        }
    }

    getActionHistoryGridConfig ( self ) {
        this.screenIsViewOnly = true;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.ncActionHistoryService.getActionHistoryGridColumns( this.vari[0], self, self.$scope, self.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let self = this;
            var keys = e.component.getSelectedRowKeys();
            if ( !keys.length ) {
                e.component.selectRowsByIndexes( 0 );
                let selKey = e.component.getSelectedRowKeys()[0];
                self.loadComments(selKey);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let params = {
                    "mtsn":         e.data.agingMtsn,
                    "businessUnit": e.data.businessUnit
                };
                this.getActionHistoryComments( params );
                this.getActionHistoryAttachmentSetting(e.data);
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            let self = this;
            $log.info( 'onEditorPreparing', e );
            // if (e.dataField) {
            if (e.event.keyCode == 38 || e.event.keyCode == 40) {
                let selKey = e.component.getSelectedRowKeys();
                if (selKey.length) {
                    let currentKey = selKey[0];
                    let index = e.component.getRowIndexByKey(currentKey);
                    if (e.event.keyCode == 38) {
                        index--;
                        if (index >= 0) {
                            e.component.selectRowsByIndexes([ index ]);
                            selKey = e.component.getSelectedRowKeys()[0];
                            self.loadComments(selKey);
                        }
                    } else if (e.event.keyCode == 40 ) {
                        index++;
                        if (index < self.ncActionHistoryData.length) {
                            e.component.selectRowsByIndexes([ index ]);
                            selKey = e.component.getSelectedRowKeys()[0];
                            self.loadComments(selKey);
                        }
                    }
                }
                e.event.preventDefault();
                e.event.stopPropagation();
            }
            // }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.ncActionHistoryGridContainer, self.ncActionHistoryGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ncActionHistoryGridContainer, self.ncActionHistoryGenericName, self.ncActionHistoryGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadComments(selKey) {
        this.currentActionHistoryComments = '';
        if (selKey && selKey.agingMtsn) {
            let params = {
                "mtsn":         selKey.agingMtsn,
                "businessUnit": selKey.businessUnit
            };
            this.getActionHistoryComments( params );
        }
        if (selKey && selKey.attachmentGrp) {
            this.getActionHistoryAttachmentSetting(selKey);
        }
    }

    getActionHistoryComments ( params ) {
        this.currentActionHistoryComments = '';
        this.ncActionHistoryService.getComments( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                }
                this.currentActionHistoryComments = data.text;
                $log.info( 'RESULTS: ', this.currentActionHistoryComments );
            } );
    }

    getActionHistoryAttachmentSetting(record) {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       record && record.attachmentGrp ? record.attachmentGrp : 0,
            "viewingDoc":          false
        };
    }

    drilldownActionBy(index) {
        let datagrid = getGridInstance(this.ncActionHistoryGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.actionBy, this.vari[0].ACTION_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                let isFromSfeIp = this.domain.previousState && this.domain.previousState.url == "/sfeipinspectresult";
                if ((!super.getGoingToState().includes("app.nonconformance" )
                        || super.getGoingToState().includes("app.nonconformance.nclist"))
                    && this.domain.selectedListRow && this.domain.selectedListRow.ncsn && !isFromSfeIp) {
                    super.unlockNc(this.domain.selectedListRow.ncsn, true);
                    this.domain.stateToReturn = null;
                    this.domain.previousState = null;
                }
                doLogout = false;
                break;
            }
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.domain.selectedListRow && this.domain.selectedListRow.ncsn > 0 ) {
                    super.unlockNc(this.domain.selectedListRow.ncsn, true);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.currentActionHistoryComments',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default NcActionHistoryController;