// LINT_TAG 87E5F9CC253915B440E7080AFC63A763FAAD41B81AE2B68C10F9796557FF6682
'use strict';
import $log from 'hlog';
import SerialNumAssignmentsController from '../serialNumAssignments.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../../grid/grid.controller';

class SerialNumAssignmentsTransController extends SerialNumAssignmentsController {
    constructor(serialNumAssignmentsTransService, dataService, $state, serialnumassignmentsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('serialNumAssignmentsTrans', dataService, serialnumassignmentsdomain,serialNumAssignmentsTransService, $state, $stateParams, $q, $scope, $timeout);

        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = serialnumassignmentsdomain;
        this.serialNumAssignmentsTransService = serialNumAssignmentsTransService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.serialNumAssignmentsTransGridContainer = this.enums.VIEW_DPM_RESULTS_IP_RECORD_LIST_GRID_CONTAINER;
        this.serialNumAssignmentsTransGenericName = this.enums.VIEW_DPM_RESULTS_IP_RECORD_LIST_GENERIC_NAME;
        this.serialNumAssignmentsTrans = []
        this.gridCanEdit = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("serialNumAssignmentsTrans tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if ( this.vari ) {
            this.serialNumAssignmentsTransGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.serialNumAssignmentsTransGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED', function(event,arg){
            self.loadListData();
         });

        this.loadListData()
    }

    loadListData(){
        if(this.domain.selectedListRow && this.domain.selectedListRow.serialnum && this.domain.selectedListRow.partNumber){
            let params ={
                serialNumber: this.domain.selectedListRow.serialnum,
                businessUnit: this.domain.selectedListRow.businessUnit,
                partNumber: this.domain.selectedListRow.partNumber
            }
            this.serialNumAssignmentsTransService.getSnTransactionsList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message;
                    angular.element("#serialNumAssignmentsTransWarningModal").modal("show");
                }
                else{
                    this.serialNumAssignmentsTrans = data.snTransHistList || [];
                }
            })
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.serialNumAssignmentsTransService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { mode: 'single' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.serialNumAssignmentsTransGridContainer, self.serialNumAssignmentsTransGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.serialNumAssignmentsTransGridContainer, self.serialNumAssignmentsTransGenericName, self.gridConfigList, self.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.serialNumAssignmentsTrans );
        };
        return gridConfig;
    }

  
}

export default SerialNumAssignmentsTransController;
