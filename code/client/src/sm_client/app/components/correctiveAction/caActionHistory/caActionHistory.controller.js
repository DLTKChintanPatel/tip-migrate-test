// LINT_TAG 2001FC0C6958860E88D39DFB3B2F66566F9029FB8E9979DDB626A838FAD02FFC
'use strict';
import $log from 'hlog';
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
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let params = {
                    "mtsn":         e.data.agingMtsn,
                    "businessUnit": this.userData.businessUnit
                };
                this.getActionHistoryComments( params );
                this.getActionHistoryAttachmentSetting(e.data);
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
            "isViewOnly":          true,
            "moduleType":          "CA",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       record && record.attachmentGrp ? record.attachmentGrp : 0,
            "viewingDoc":          false
        };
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

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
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
        // editorConfig.readOnly = 'true';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.currentActionHistoryComments',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default CaActionHistoryController;
