// LINT_TAG EE7D62DA87FB10BAFDAFA4476585F913E6B117F7AAF8E3904D1D724B428A0F7C
'use strict';
import $log from 'hlog';
import documentManagementController from '../documentManagement.controller';
import GridController from '../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../../grid/grid.controller';

class dmActionHistoryController extends documentManagementController {
    constructor ( dmActionHistoryService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout ) {
        super( 'dmActionHistory', dataService, documentManagementdomain, dmActionHistoryService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.stateName = $state.current.name;
        this.domain = documentManagementdomain;
        this.ncActionHistoryService = dmActionHistoryService;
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
                this.viewInfoDrilldown(data.actionBy, this.vari[0].ACTION_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }
}

export default dmActionHistoryController;