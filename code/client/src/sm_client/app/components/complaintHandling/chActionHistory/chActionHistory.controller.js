// LINT_TAG CD6A55373CA132A01D9F080AAE465D811485F9B92B196445464B303EC680B287
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from '../complainthandling.controller';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';

class ChActionHistoryController extends ComplaintHandlingController {
    constructor ( chActionHistoryService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, notificationService ) {
        super( 'chActionHistory', dataService, complainthandlingdomain, chActionHistoryService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService );
        super.activate();
        this.stateName = $state.current.name;
        this.domain = complainthandlingdomain;
        this.chActionHistoryService = chActionHistoryService;
        this.warningMessage = "";
        this.$scope = $scope;
        this.$compile = $compile;

        this.chActionHistoryGridContainer = this.enums.COMPLAINT_HANDLING_ACTION_HISTORY_GRID_CONTAINER;
        this.chActionHistoryGenericName = this.enums.COMPLAINT_HANDLING_ACTION_HISTORY_GENERIC_NAME;
        this.chActionHistoryData = [];

        this.count = 0;
        this.currentActionHistoryComments;

        this.domain.sName = this.lastDotName(this.$state.current.name);

        let self = this;
        this.screenIsViewOnly = true;
        if ( this.userData.suppliers && this.userData.suppliers.length > 0 ) {
            $state.go( this.$state.previousState.name );
        } else {
        //if((this.userData.menuAccessMap.CHfrmChProcess65 && this.userData.menuAccessMap.CHfrmChProcess65!='N')){
            if ( this.vari ) {
                this.chActionHistoryGridConfig = this.getActionHistoryGridConfig( this );
            } else {
                $scope.$on( 'LANGUAGE_READY', function () {
                    self.vari = self.dataService.returnLanguage();
                    self.chActionHistoryGridConfig = self.getActionHistoryGridConfig( self );
                } );
            }
            this.loadData();
            $scope.$on( 'CH_RECORD_CHANGED', function () {
                self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            } );
        }

        $scope.$on('tip:logout', () => {
            $log.info("chActionHistory tip:logout");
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
        if (this.domain && this.domain.selectedListRow && this.domain.selectedListRow.chsn) {
            this.checkRecordLockStatus(this.domain.selectedListRow.chsn);
            this.getActionHistoryAttachmentSetting();
            if ( this.domain.selectedListRow ) {
                let params = {
                    "chsn":         this.domain.selectedListRow.chsn,
                    "businessUnit": this.userData.businessUnit
                };
                this.chActionHistoryService.getActionHistoryList( params ).then( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( "#warningMessChAction" ).modal( "show" );
                    } else {
                        if ( data.chActionHistoryList ) {
                            this.chActionHistoryData = data.chActionHistoryList;
                        } else {
                            this.chActionHistoryData = [];
                        }
                    }
                } );
            }
        } else {
            this.chActionHistoryData = [];
        }
    }

    getActionHistoryGridConfig ( self ) {
        this.screenIsViewOnly = true;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.chActionHistoryService.getActionHistoryGridColumns( this.vari[0], self, self.$scope, self.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "standard"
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

        gridConfig.stateStoring = initGridStateStoring( self, self.chActionHistoryGridContainer, self.chActionHistoryGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.chActionHistoryGridContainer, self.chActionHistoryGenericName, self.chActionHistoryGridConfig, self.vari[0], self.qyeryButton, gridConfig.columns );
        };
        return gridConfig;
    }

    getActionHistoryComments ( params ) {
        this.currentActionHistoryComments = '';
        this.chActionHistoryService.getComments( params )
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
            "moduleType":          "CH",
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
        let datagrid = getGridInstance(this.chActionHistoryGridContainer);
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

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.complainthandling" ) || super.getGoingToState().includes( "app.complainthandling.chlist" ) ) && this.domain.selectedListRow && this.domain.selectedListRow.chsn ) {
                    super.unlockCh( this.domain.selectedListRow.chsn );
                }
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.domain.selectedListRow && this.domain.selectedListRow.ncsn > 0 ) {
                    super.unlockCh(this.domain.selectedListRow.ncsn, true);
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

export default ChActionHistoryController;