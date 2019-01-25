// LINT_TAG F748BBE9A41268519B10E4A095A0354B7C28AB96735AD70C3275AEA5637A095F
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from '../complainthandling.controller';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';

class ChActionHistoryController extends ComplaintHandlingController {
    constructor ( chActionHistoryService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout ) {
        super( 'chActionHistory', dataService, complainthandlingdomain, chActionHistoryService, $state, $stateParams, $q, $scope, $timeout, $location );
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
    }

    loadData () {
        this.screenIsViewOnly = true;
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

        gridConfig.stateStoring = initGridStateStoring( self, self.chActionHistoryGridContainer, self.chActionHistoryGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.chActionHistoryGridContainer, self.chActionHistoryGenericName, self.chActionHistoryGridConfig, self.vari[0], self.qyeryButton );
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

    drilldownActionBy(index) {
        let datagrid = getGridInstance(this.chActionHistoryGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.actionBy, this.vari[0].ACTION_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }
}

export default ChActionHistoryController;