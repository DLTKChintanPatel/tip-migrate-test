// LINT_TAG D57FF8B1492AD08247941A3BE7E1619704EDEFB10169EEDC93BF493CAECA444B
'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';

class NcActionHistoryController extends NonconformanceController {
    constructor ( ncActionHistoryService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService ) {
        super( 'ncActionHistory', dataService, nonconformancedomain, ncActionHistoryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        super.activate();
        this.stateName = $state.current.name;
        this.domain = nonconformancedomain;
        this.ncActionHistoryService = ncActionHistoryService;
        this.warningMessage = "";
        this.$scope = $scope;
        this.$compile = $compile;

        this.ncActionHistoryGridContainer = this.enums.NONCONFORMANCE_ACTION_HISTORY_GRID_CONTAINER;
        this.ncActionHistoryGenericName = this.enums.NONCONFORMANCE_ACTION_HISTORY_GENERIC_NAME;
        this.ncActionHistoryData = [];

        this.count = 0;
        this.currentActionHistoryComments;

        let self = this;
        this.screenIsViewOnly = true;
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

        $scope.$on('tip:logout', () => {
            $log.info("ncActionHistory tip:logout");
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
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            let params = {
                "mtsn":         e.data.agingMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.getActionHistoryComments( params );
        };

        gridConfig.stateStoring = initGridStateStoring( self, self.ncActionHistoryGridContainer, self.ncActionHistoryGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ncActionHistoryGridContainer, self.ncActionHistoryGenericName, self.ncActionHistoryGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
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

    drilldownActionBy(index) {
        let datagrid = getGridInstance(this.ncActionHistoryGridContainer);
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
                if ( ( !super.getGoingToState().includes( "app.nonconformance" ) || super.getGoingToState().includes( "app.nonconformance.nclist" ) ) && this.domain.selectedListRow && this.domain.selectedListRow.ncsn ) {
                    super.unlockNc(this.domain.selectedListRow.ncsn, true);
                }
                doLogout = false;
                break;
            case "unloadHandler":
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
        // editorConfig.readOnly = 'true';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                
            });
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

export default NcActionHistoryController;