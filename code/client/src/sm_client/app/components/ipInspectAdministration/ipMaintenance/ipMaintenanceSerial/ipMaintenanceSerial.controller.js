// LINT_TAG 138E2CEDE8D3A1BFBDFA8A4F441AB636E6E03CFD792FD1CC5F5D24BF36E9FB39
'use strict';
import $log from 'hlog';
import IpMaintenanceController from '../ipMaintenance.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class IpMaintenanceSerialController extends IpMaintenanceController {
    constructor ( ipMaintenanceSerialService, dataService, $state, ipmaintenancedomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipMaintenanceSerial', dataService, ipmaintenancedomain, ipMaintenanceSerialService, $state, $stateParams, $q, $scope, $timeout );

        this.$stateParams = $stateParams;

        this.domain = ipmaintenancedomain;
        this.$scope = $scope;

        this.gridContainer = this.enums.IP_SERIAL_GRID_CONTAINER;
        this.ipSerialGenericName = this.enums.IP_SERIAL_GRID_GENERIC_NAME;

        this.parentScope = $scope.$parent.$parent.vm;
        this.ipSerialService = ipMaintenanceSerialService;
        
        this.results = null;
        var self = this;
        if ( this.vari ) {
            this.ipMaintenanceSerialGridConfig = this.getSerialGridConfig( this.vari[0] );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ipMaintenanceSerialGridConfig = self.getSerialGridConfig( self.vari[0] );
            } );
        }

        $scope.$on( 'IP_RECORD_CHANGED', function () {
            self.getInspectionData();
        } );

        $scope.$on( 'IP_RECORD_CANCEL', function () {
            self.getInspectionData();
        } );

        this.activate();
    }

    activate () {
        super.activate();
    }


    getSerialGridConfig ( lang ) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipSerialService.getIpMaintenanceSerialColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.gridContainer );

            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    e.component.selectRowsByIndexes( 0 );
                    
                }
            } else {
                //e.component.selectRowsByIndexes( e.component.getRowIndexByKey( lastSelectedRow ) );
            }

        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if ( e.key ) {
                //self.domain.ipSelectRow = e.key;
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.gridContainer, this.ipSerialGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.gridContainer, this.ipSerialGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    valChanged () {
        this.domain.setFlagChange( true );
    }

    addRemoveSerialNum() {
        this.assignedSerialNumbers = this.domain.inspectDetails.assignedSerialNumbers;
        this.serialNumbers = this.domain.inspectDetails.serialNumbers
        angular.element( '#serialAllocationModal' ).modal( 'show' );
    }


    snAllocationRight() {
        this.valChanged();
        var selectedOpts = $('#unassignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.serialNumbers, this.assignedSerialNumbers, selectedOpts);
    }

    snAllocationRightAll() {
        this.valChanged();
        var selectedOpts = $('#unassignedSerial option');
        this.manageAssignedUnassignedSerials(this.serialNumbers, this.assignedSerialNumbers, selectedOpts);
    }

    snAllocationLeft() {
        this.valChanged();
        var selectedOpts = $('#assignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.assignedSerialNumbers, this.serialNumbers, selectedOpts);
    }

    snAllocationLeftAll() {
        this.valChanged();
        var selectedOpts = $('#assignedSerial option');
        this.manageAssignedUnassignedSerials(this.assignedSerialNumbers, this.serialNumbers, selectedOpts);
    }

    allocateSerialNumbers() {
        this.allocateSerialNumbersAllocation();
    }

    allocateSerialNumbersAllocation() {
        var selectedOpts = $('#assignedSerial option');
        let serialNumberList = [];
        if (selectedOpts && selectedOpts.length > 0) {
            for (let i = 0; i < selectedOpts.length; i++) {
                serialNumberList.push(selectedOpts[i].value);
            }
        }
        if (serialNumberList.length > 0) {
            this.completionQty = serialNumberList.length;
            this.checkForDispositions(serialNumberList);
        }
    }

    manageAssignedUnassignedSerials(arrayFrom, arrayTo, selectedOpts) {
        if (selectedOpts) {
            for (let i = 0; i < selectedOpts.length; i++) {
                let elementIndex = arrayFrom.indexOf(selectedOpts[i].value);
                if (elementIndex > -1) {
                    arrayTo.push(arrayFrom[elementIndex]);
                    arrayFrom.splice(elementIndex, 1);
                }
            }
        }
    }

    checkForDispositions(assignedSerialNumbers) {
    }
}

export default IpMaintenanceSerialController;
