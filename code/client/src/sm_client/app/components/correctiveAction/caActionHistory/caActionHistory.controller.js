// LINT_TAG F0DE2FAD519DB574802841F2FC22BE5DBB6D8918A9CB34D35E9C0A7951FF45CA
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';

class CaActionHistoryController extends CorrectiveActionController {
    constructor ( caActionHistoryService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService ) {
        super( 'caActionHistory', dataService, correctiveactiondomain, caActionHistoryService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile );
        super.activate();
        this.stateName = $state.current.name;
        this.domain = correctiveactiondomain;
        this.caActionHistoryService = caActionHistoryService;
        this.warningMessage = "";
        this.$scope = $scope;
        this.$compile = $compile;
        this.caData = this.domain.getCaData();
        this.caRecordRec = this.caData ? this.caData.caResults : {};
        this.parentScope = $scope.$parent.$parent.vm;

        this.domain.sName = $state.current.name;

        this.caActionHistoryGridContainer = this.enums.CORRECTIVE_ACTION_ACTION_HISTORY_GRID_CONTAINER;
        this.caActionHistoryGenericName = this.enums.CORRECTIVE_ACTION_ACTION_HISTORY_GENERIC_NAME;
        this.caActionHistoryData = [];

        this.count = 0;
        this.currentActionHistoryComments;
        this.departmentMap = new Map();

        let self = this;
        this.screenIsViewOnly = true;
        if ( this.userData.suppliers && this.userData.suppliers.length > 0 ) {
            $state.go( this.$state.previousState.name );
        }
        //if((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65!='N')){

        if (this.vari) {
            this.caActionHistoryGridConfig = this.getActionHistoryGridConfig(this);
        } else {
            this.$scope.$on('LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.caActionHistoryGridConfig = self.getActionHistoryGridConfig(self);
            });
        }

        this.getActionHistoryAttachmentSetting(null);
        this.applyMenuItemAccess();
        this.loadData();
        if (this.domain.selectedListRow && this.domain.selectedListRow.casn > 0) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.domain.selectedListRow.casn).then( data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMessCaClo').modal('show');
                    } else if ( data.isLocked && this.domain.lockedByOther) {
                        this.setScreenViewOnly(true);
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            angular.element('#warningMessCaClo').modal('show');
                        }
                    } else {
                        if (this.notificationService) {
                            this.notificationService.subscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                        }
                    }
                }
            });
        }

        $scope.$on( 'CA_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        } );

        $scope.$on( 'CA_REASSIGNED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        } );

        $scope.$on('CA_RECORD_SAVE', () => {
            self.saveActionHistoryRecord();
        });

        $scope.$on('CANCEL_DATA_ACTION_HISTORY', () => {
            self.selectedActionHistory = lodash.cloneDeep(self.latestActionHistoryRecord);
            self.loadComments(self.selectedActionHistory);
        });

        $scope.$on('tip:logout', () => {
            $log.info("caActionHistory tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if (super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAfrmCaProcess1)) {
            this.domain.userHasEditAccess = true;
        }
    }

    loadData () {
        this.screenIsViewOnly = true;
        if ( this.domain.selectedListRow ) {
            $log.info("loadData with row");
            let params = {
                "casn":         this.domain.selectedListRow.casn,
                "businessUnit": this.userData.businessUnit
            };
            this.caActionHistoryService.getActionHistoryList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#warningMessCaAction" ).modal( "show" );
                } else {
                    if ( data.caActionHistoryList ) {
                        this.caActionHistoryData = data.caActionHistoryList;
                        this.setLatestActionHistoryRecord(data.caActionHistoryList);
                    } else {
                        this.caActionHistoryData = [];
                    }
                    this.departmentMap = new Map();
                    let params1 = {
                        "businessUnit": this.userData.businessUnit,
                    };
                    this.dataService.getDepartmentList(params1).then(data1 => {
                        if (data1.data.message) {
                            this.warningMessage = data1.data.message;
                            angular.element( "#warningMessCaAction" ).modal( "show" );
                        } else {
                            for (let entry of data1.data.departmentList) {
                                this.departmentMap.set(entry.deptNumber, entry.deptName);
                            }
                        }
                    });
                }
            } );
            super.setHeaderInfo(this.caRecordRec, this.parentScope);
        } else {
            //log.info("loadData no row");
            this.caActionHistoryData = [];
        }
    }

    getActionHistoryGridConfig ( self ) {
        this.screenIsViewOnly = true;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.caActionHistoryService.getActionHistoryGridColumns( this.vari[0], self, self.$scope, self.$compile, self.departmentMap );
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
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if ( !keys.length ) {
                e.component.selectRowsByIndexes( 0 );
                let selKey = e.component.getSelectedRowKeys()[0];
                self.selectedActionHistory = selKey;
                self.loadComments(selKey);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !self.domain.getIsCaUpdating()) {
                let params = {
                    "mtsn":         e.data.agingMtsn,
                    "businessUnit": e.data.businessUnit
                };
                self.selectedActionHistory = e.data;
                self.getActionHistoryComments( params );
                self.getActionHistoryAttachmentSetting(e.data);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.domain.getIsCaUpdating()) {
                let visibleRows = e.component.getVisibleRows();
                let index = visibleRows.findIndex(row => row.data.caAgingPk == self.selectedActionHistory.caAgingPk);
                if (index != -1) {
                    e.component.selectRowsByIndexes(index);
                }
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if (e.event.keyCode == 38 || e.event.keyCode == 40) {
                let selKey = e.component.getSelectedRowKeys();
                if (selKey.length && !self.domain.getIsCaUpdating()) {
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
                        if (index < self.caActionHistoryData.length) {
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
        };

        gridConfig.stateStoring = initGridStateStoring( self, self.caActionHistoryGridContainer, self.caActionHistoryGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.caActionHistoryGridContainer, self.caActionHistoryGenericName, self.caActionHistoryGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    getActionHistoryComments ( params ) {
        this.currentActionHistoryComments = '';
        this.caActionHistoryService.getComments( params )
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
            "moduleType":          "CA",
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

    drilldownAfterResp(index) {
        let datagrid = getGridInstance(this.caActionHistoryGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.afterResp, this.vari[0].AFTER_RESP, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownActionBy(index) {
        let datagrid = getGridInstance(this.caActionHistoryGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.actionBy, this.vari[0].ACTION_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (this.domain.getIsCaUpdating()) {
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
                if ( ( !super.getGoingToState().includes( "app.correctiveaction" ) || super.getGoingToState().includes( "app.correctiveaction.calist" ) ) && this.domain.selectedListRow && this.domain.selectedListRow.casn > 0 ) {
                    super.unlockCa( this.domain.selectedListRow.casn );
                    this.domain.setCaReturnState(null);
                }
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.domain.selectedListRow && this.domain.selectedListRow.casn > 0 ) {
                    super.unlockCa(this.domain.selectedListRow.casn, true);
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
                    self.domain.setIsCaUpdating(true);
                }
            });
        };

        return editorConfig;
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

    setLatestActionHistoryRecord(actionHistoryList) {
        actionHistoryList.sort((a, b) => (a.caAgingPk > b.caAgingPk) ? -1 : 1);
        this.latestActionHistoryRecord = actionHistoryList.length > 0 ? lodash.cloneDeep(actionHistoryList[0]) : null;
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        if (this.selectedActionHistory) {
            this.selectedActionHistory.attachmentGrp = attachmentGrp;
            this.domain.setIsCaUpdating(true);
        }
    }

    canEditActionHistory() {
        return (this.domain.userHasEditAccess
            && this.selectedActionHistory
            && this.domain.selectedListRow
            && this.latestActionHistoryRecord
            && this.domain.selectedListRow.caStatus != 'CLS'
            && this.latestActionHistoryRecord.afterResp == this.userData.loginId
            && this.latestActionHistoryRecord.caAgingPk == this.selectedActionHistory.caAgingPk);
    }

    saveActionHistoryRecord() {
        let params = {
            "caAging":               this.selectedActionHistory,
            "businessUnit":          this.userData.businessUnit,
            "actionHistoryComments": this.currentActionHistoryComments,
        };
        this.caActionHistoryService.updateActionHistory(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.setIsCaUpdating(false);
                this.latestActionHistoryRecord = lodash.cloneDeep(data.caAging);
                this.selectedActionHistory.agingMtsn = data.caAging.agingMtsn;

                // Updating the Action History list.
                let index = this.caActionHistoryData.filter(row => row.caAgingPk == data.caAging.caAgingPk);
                this.caActionHistoryData[index] = lodash.cloneDeep(data.caAging);
            }
        });
    }
}

export default CaActionHistoryController;
