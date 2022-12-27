// LINT_TAG 9D66CCA86B0AEE07153935BEE6D2FE6F8CF164F7A03C4AFDA6CCB5C4127E9005
'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';

class NcActionHistoryController extends NonconformanceController {
    constructor ( ncActionHistoryService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain ) {
        super( 'ncActionHistory', dataService, nonconformancedomain, ncActionHistoryService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain );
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

        if (this.ncRec) {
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
        }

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

        $scope.$on('NC_RECORD_SAVE', () => {
            self.saveActionHistoryRecord();
        });
        $scope.$on('CANCEL_DATA_ACTION_HISTORY', () => {
            self.domain.isNcUpdating = false;
            self.selectedActionHistory = angular.copy(self.latestActionHistoryRecord);
            self.loadComments(self.selectedActionHistory);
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
                        this.ncActionHistoryData = angular.copy(data.ncActionHistoryList);
                        this.setLatestActionHistoryRecord(data.ncActionHistoryList);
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
                this.selectedActionHistory = selKey;
                self.loadComments(selKey);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.domain.isNcUpdating) {
                let params = {
                    "mtsn":         e.data.agingMtsn,
                    "businessUnit": e.data.businessUnit
                };
                this.selectedActionHistory = e.data;
                this.getActionHistoryComments( params );
                this.getActionHistoryAttachmentSetting(e.data);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (this.domain.isNcUpdating) {
                let visibleRows = e.component.getVisibleRows();
                let index = visibleRows.findIndex(row => row.data.ncAgingPk == this.selectedActionHistory.ncAgingPk);
                if (index != -1) {
                    e.component.selectRowsByIndexes(index);
                }
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            let self = this;
            $log.info( 'onEditorPreparing', e );
            // if (e.dataField) {
            if (e.event.keyCode == 38 || e.event.keyCode == 40) {
                let selKey = e.component.getSelectedRowKeys();
                if (selKey.length && !this.domain.isNcUpdating) {
                    let currentKey = selKey[0];
                    let index = e.component.getRowIndexByKey(currentKey);
                    if (e.event.keyCode == 38) {
                        index--;
                        if (index >= 0) {
                            e.component.selectRowsByIndexes([ index ]);
                            selKey = e.component.getSelectedRowKeys()[0];
                            self.selectedActionHistory = selKey;
                            self.loadComments(selKey);
                        }
                    } else if (e.event.keyCode == 40 ) {
                        index++;
                        if (index < self.ncActionHistoryData.length) {
                            e.component.selectRowsByIndexes([ index ]);
                            selKey = e.component.getSelectedRowKeys()[0];
                            self.selectedActionHistory = selKey;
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
        this.getActionHistoryAttachmentSetting(selKey);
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
            "isViewOnly":          !this.canEditActionHistory(),
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       record && record.attachmentGrp ? record.attachmentGrp : 0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.commentsAttachSettings);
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

    cleanup(eventType, event) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                // Done button is enabled and User is not allowed to change state without clicking the Done button.
                if (this.canClickDone() && !this.domain.isDoneButtonClicked && this.ncRecord && this.ncRecord.ncsn
                    && (this.invalidGoingToStateForSFETestInspection() || this.invalidGoingToStateForSNTestInspection())) {
                    if (event) {
                        event.preventDefault();
                    }
                    let message = this.getVariMessage("PLEASE_COMPLETE_THE_NONCONFORMANCE_PROCESS_BY_HITTING_DONE_BUTTON");
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
                if (this.domain.isNcUpdating) {
                    this.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (event) {
                        event.preventDefault();
                    }
                    doLogout = false;
                    break;
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                let isFromSfeIp = this.domain.previousState && this.domain.previousState.url == "/sfeipinspectresult";
                if (((!super.getGoingToState().includes("app.nonconformance") && !super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance"))
                        || super.getGoingToState().includes("app.nonconformance.nclist") || super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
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
        editorConfig.bindingOptions = {
            "value":    'vm.currentActionHistoryComments',
            "readOnly": '!vm.canEditActionHistory()',
            "disabled": 'false'
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.domain.isNcUpdating = true;
                }
            });
        };
        return editorConfig;
    }

    setLatestActionHistoryRecord(actionHistoryList) {
        actionHistoryList.sort((a, b) => (a.ncAgingPk > b.ncAgingPk) ? -1 : 1);
        this.latestActionHistoryRecord = actionHistoryList.length > 0 ? angular.copy(actionHistoryList[0]) : null;
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        if (this.selectedActionHistory) {
            this.selectedActionHistory.attachmentGrp = attachmentGrp;
            this.domain.isNcUpdating = true;
        }
    }

    canEditActionHistory() {
        return (this.domain.userHasEditAccess
            && this.selectedActionHistory
            && this.domain.selectedListRow
            && this.latestActionHistoryRecord
            && this.domain.selectedListRow.ncStatus != 'CLS'
            && this.latestActionHistoryRecord.afterResp == this.userData.loginId
            && this.latestActionHistoryRecord.ncAgingPk == this.selectedActionHistory.ncAgingPk);
    }

    saveActionHistoryRecord() {
        let params = {
            "ncAging":               this.selectedActionHistory,
            "businessUnit":          this.userData.businessUnit,
            "actionHistoryComments": this.currentActionHistoryComments,
        };
        this.ncActionHistoryService.updateActionHistory(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.isNcUpdating = false;
                this.latestActionHistoryRecord = angular.copy(data.ncAging);
                this.selectedActionHistory.agingMtsn = data.ncAging.agingMtsn;
            }
        });
    }
}

export default NcActionHistoryController;