// LINT_TAG 4D07E68107CF5B6B5A2DFBCE9B6D250B59B2CF0462405AA56C3369A059F13345
'use strict';
import $log from 'hlog';
//import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class WOBOMController extends MasterDataController {
    constructor(woBOMService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('woBOM', dataService, mdworkorderdomain, woBOMService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.userData = dataService.getUser().getUserData();
        this.domain = mdworkorderdomain;
        this.woBOMService = woBOMService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.woBOMGridContainer = 'woBOMGridContainer';
        this.woBOMGridCanEdit = this.gridCanEdit;

        var self = this;
        if ( this.vari ) {
            this.woBOMGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.woBOMGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on( 'tip:logout', () => {
            $log.info("woBOM tip:logout");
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

        $scope.$on('WO_RECORD_CHANGED', function () {
            self.activate();
        });

        $scope.$on('WORK_ORDER_CHANGED', function (event, arg) {
            self.activate();
        });

        this.activate();
    }

    activate() {
        super.activate();
        this.getWoBOM();
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.woBOMService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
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
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e, true);
        };
        gridConfig.onSelectionChanged = ( e ) => {

        };
        gridConfig.onRowClick = ( e ) => {

        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        return gridConfig;
    }

    getWoBOM() {
        if (this.domain.selectedListRow) {
            let request = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "businessUnit": this.userData.businessUnit,
                "partNumber":   this.domain.selectedListRow.partNumber
            };

            this.woBOMService.getWoBOM(request)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        self.$state.go('error', { "data": data.message });
                    } else {
                        this.woBOMGridData = data.snBomLower;
                    }
                });
        }
    }
}

export default WOBOMController;
