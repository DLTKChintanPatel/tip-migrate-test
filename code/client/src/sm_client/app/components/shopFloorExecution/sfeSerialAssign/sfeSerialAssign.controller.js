'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetSelectedRowsData } from '../../grid/grid.controller';

class SfeSerialAssignController extends ShopFloorExecutionController {
    constructor ( sfeSerialAssignService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'sfeSerialAssign', dataService, shopfloorexecutiondomain, sfeSerialAssignService, $state, $stateParams, $q, $scope, $timeout, $location );

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.sfeSerialAssignService = sfeSerialAssignService;
        this.parentScope = $scope.$parent.$parent.vm;

        this.sfeSnAssignGridContainer = this.enums.SFE_SNASSIGN_GRID_CONTAINER;
        this.sfeSnAssignGenericName = this.enums.SFE_SNASSIGN_GENERIC_NAME;
        this.assignGridConfig = this.getAssignGrid( this.vari[0] );
        this.assignGridData = [];
        this.assignGridCanEdit = true;

        this.sfeSnOnlyGridContainer = this.enums.SFE_SNONLY_GRID_CONTAINER;
        this.sfeSnOnlyGenericName = this.enums.SFE_SNONLY_GENERIC_NAME;
        this.snOnlyGridConfig = this.getSnOnlyGrid( this.vari[0] );
        this.snOnlyGridData = [];
        this.snOnlyGridCanEdit = true;

        this.sfeSnReassignGridContainer = this.enums.SFE_SNREASSIGN_GRID_CONTAINER;
        this.sfeSnReassignGenericName = this.enums.SFE_SNREASSIGN_GENERIC_NAME;
        this.reassignGridConfig = this.getReassignGrid( this.vari[0] );
        this.reassignGridData = [];
        this.reassignGridCanEdit = true;

        this.data = {};
        this.choice = "B";
        this.reassignCount = 0;
        this.buildUid = true;

        this.activate();
    }

    activate () {
        super.activate();
        // load data here
        this.loadScreen();
        setTimeout( "angular.element( '#snAssign' ).trigger( 'click' )", 10 );
    }

    uidChange () {
        if ( this.choice === 'B' ) {
            this.getStandardBU();
        } else {
            this.getStandardCU();
        }
        let combinedArrayOfAllSection = [ this.criticalView, this.standardView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
        this.assignViewDataSources( this.criticalView, this.standardView );
    }

    loadScreen () {
        this.getCriticalView();
        this.uidChange();
    }

    assignViewDataSources ( criticalView, standardView ) {
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( standardView );
    }

    getAssignGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sfeSerialAssignService.getAssignListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        return gridConfig;
    }

    getSnOnlyGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sfeSerialAssignService.getSerialColumn( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        return gridConfig;
    }

    getReassignGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sfeSerialAssignService.getReassignListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        return gridConfig;
    }

    getCriticalView () {
        this.criticalView = [

            {
                "id":             "operator",
                "elementType":    "input",
                "displayLabelID": "OPERATOR",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "data",
                "bindValue":      "operator",
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "data",
                "bindValue":         "workOrder",
                "ngClickEventName":  "openWorkOrderFind",
                "ngChangeEventName": "woChanged"
            },
            {
                "id":                "orderQty",
                "elementType":       "input",
                "displayLabelID":    "WO_QUANTITY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "data",
                "bindValue":         "orderQty",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partNumber",
                "elementType":       "input",
                "displayLabelID":    "PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "data",
                "bindValue":         "partNumber",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "partRevision",
                "elementType":       "input",
                "displayLabelID":    "PART_REVISION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "data",
                "bindValue":         "partRevision",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":                "phantomQty",
                "elementType":       "input",
                "displayLabelID":    "PHANTOM_QTY_PER_ASSEMBLY",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "data",
                "bindValue":         "phantomQty",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":             "totAssign",
                "elementType":    "input",
                "displayLabelID": "TOTAL_SERIAL_ASSIGN",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "data",
                "bindValue":      "totAssign"
            },
            {
                "id":             "totPhantomAssign",
                "elementType":    "input",
                "displayLabelID": "TOTAL_PHANTOM_SN_ASSIGN",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "data",
                "bindValue":      "totPhantomAssign"
            }
        ];
    }

    getStandardBU () {
        this.standardView = [
            {
                "id":             "businessUnit",
                "elementType":    "input",
                "displayLabelID": "BUSINESS_UNIT",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "data",
                "bindValue":      "businessUnit"
            },
            {
                "id":             "enterpriseId",
                "elementType":    "input",
                "displayLabelID": "ENTERPRISE_IDENTIFIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "data",
                "bindValue":      "enterpriseId"
            },
            {
                "id":             "agencyCode",
                "elementType":    "input",
                "displayLabelID": "ISSUING_AGENCY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "data",
                "bindValue":      "agencyCode"
            }

        ];
    }

    getStandardCU () {
        this.standardView = [
            {
                "id":                "customer",
                "elementType":       "searchableinput",
                "displayLabelID":    "CUSTOMER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "data",
                "bindValue":         "customer",
                "ngClickEventName":  "openCustomerFind",
                "ngChangeEventName": "valChanged"
            },
            {
                "id":             "enterpriseId",
                "elementType":    "input",
                "displayLabelID": "ENTERPRISE_IDENTIFIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "data",
                "bindValue":      "enterpriseId"
            },
            {
                "id":             "agencyCode",
                "elementType":    "input",
                "displayLabelID": "ISSUING_AGENCY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "data",
                "bindValue":      "agencyCode"
            }

        ];
    }
}

export default SfeSerialAssignController;
