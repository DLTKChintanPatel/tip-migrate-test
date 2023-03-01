// LINT_TAG 1663CA8D324F9EA5671B285C79C677F0E9D7F34422782B66AECF2305FBB328FF
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../../grid/grid.controller';

class dmActionHistoryController extends dmProcessController {
    constructor (dmActionHistoryService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService ) {
        super( 'dmActionHistory', dmActionHistoryService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService );
        this.stateName = $state.current.name;
        super.activate();
        this.stateName = $state.current.name;
        this.domain = dmprocessdomain;
        this.dmActionHistoryService = dmActionHistoryService;
        this.warningMessage = "";
        this.$scope = $scope;
        this.$compile = $compile;
        this.disObsoleteBtn(true);
        this.domain.sName = $state.current.name;

        this.dmActionHistoryGridContainer = this.enums.DM_ACTION_HISTORY_GRID_CONTAINER;
        this.dmActionHistoryGenericName = this.enums.DM_ACTION_HISTORY_GENERIC_NAME;
        this.dmActionHistoryData = [];

        this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    let warningMessage = this.generateRecordLockInfoMessage(data);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.notificationService) {
                        this.notificationService.subscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
                    }
                }
            }
        });

        this.count = 0;
        this.currentActionHistoryComments = '';

        let self = this;
        this.screenIsViewOnly = true;
        if ( this.userData.suppliers && this.userData.suppliers.length > 0 ) {
            $state.go( this.$state.previousState.name );
        } else {
        //if((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65!='N')){
            if ( this.vari ) {
                this.dmActionHistoryGridConfig = this.getActionHistoryGridConfig( self );
            } else {
                $scope.$on( 'LANGUAGE_READY', function () {
                    self.vari = self.dataService.returnLanguage();
                    self.dmActionHistoryGridConfig = self.getActionHistoryGridConfig( self );
                } );
            }
            this.loadData();
            $scope.$on('SELECTED_ROW_CHANGED', () => {
                self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            });
        }

        $scope.$on('SELECTED_ROW_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });

        $scope.$on('tip:logout', () => {
            $log.info("dmActionHist tip:logout");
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

    loadData () {
        this.screenIsViewOnly = true;
        this.getActionHistoryAttachmentSetting();
        if ( this.domain.dmData.dmRecord ) {
            let params = {
                "dmsn":         this.domain.dmData.dmRecord.dmsn,
                "businessUnit": this.userData.businessUnit
            };
            this.dmActionHistoryService.getDmDocumentActionList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#warningMessDmAction" ).modal( "show" );
                } else {
                    if ( data.dmDocumentActionList ) {
                        this.dmActionHistoryData = data.dmDocumentActionList;
                    } else {
                        this.dmActionHistoryData = [];
                    }
                    this.firstLoad = true;
                    this.repaintGrid = true;
                }
            } );
        }
    }

    getActionHistoryGridConfig ( self ) {
        this.screenIsViewOnly = true;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.dmActionHistoryService.getActionHistoryGridColumns( this.vari[0], self, self.$scope, self.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = "300px";
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);

            if (this.dmActionHistoryData.length > 0 && this.firstLoad) {
                this.firstLoad = false;
                var dataGrid = getGridInstance(self.dmActionHistoryGridContainer);
                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    self.dmRowData = e.component.getSelectedRowsData(0)[0];
                    self.domain.setSelectedListRow(self.dmRowData);
                    this.selectedListRow = self.dmRowData;
                    self.getActionHistoryComments( this.selectedListRow );
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                    self.selectedListRow = lastSelectedRow;
                    self.getActionHistoryComments( self.selectedListRow );
                }

                if (self.repaintGrid) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.selectedListRow = e.data;
                self.getActionHistoryComments( self.selectedListRow );
                self.getActionHistoryAttachmentSetting(self.selectedListRow);
            }
        };

        gridConfig.stateStoring = initGridStateStoring( self, self.dmActionHistoryGridContainer, self.dmActionHistoryGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.dmActionHistoryGridContainer, self.dmActionHistoryGenericName, self.dmActionHistoryGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.dmActionHistoryGridContainer);
        dataGrid.selectRows(this.selectedListRow, false);
        this.scrollToSelectedListRow(dataGrid, this.currentDmHistRecordIndex);
    }

    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    getActionHistoryComments ( rowData ) {
        this.currentDmHistRecordIndex = this.domain.dmResults.indexOf(rowData);
        this.domain.selectedListRow = this.domain.dmResults[this.currentDmHistRecordIndex];
        this.domain.setSelectedListRow(rowData);
        this.changeSelectedRow();
        let params = {
            "mtsn":         rowData.agingMtsn,
            "businessUnit": this.userData.businessUnit
        };
        this.currentActionHistoryComments = '';
        this.dmActionHistoryService.getComments( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.currentActionHistoryComments = data.text;
                }
            } );
    }

    getActionHistoryAttachmentSetting(record) {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "DM",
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
        let datagrid = getGridInstance(this.dmActionHistoryGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.actionBy, this.vari[0].ACTION_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.$state.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("dmprocess") || super.getGoingToState().includes("dmprocess.dmlist")) {
                    this.unlockDocument();
                }
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = "250px";
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.currentActionHistoryComments',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default dmActionHistoryController;