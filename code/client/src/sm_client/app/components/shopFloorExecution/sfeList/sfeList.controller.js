// LINT_TAG 235EB1C849402FD2CEC4A9F06EF602CE89154087450C7036095C2B49EA1FE99D
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
import { defaultSFEQueryPopup, openSFEQueryPopup } from '../../common/sfeQueryPopup/sfeQueryPopup.controller';

class SfeListController extends ShopFloorExecutionController {
    constructor ( sfeListService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, tcDetailService ) {
        super( 'sfeList', dataService, shopfloorexecutiondomain, sfeListService, $state, $stateParams, $q, $scope, $timeout, tcDetailService );
        $log.info( "sfeList" );
        this.myScope = $scope;
        this.timeout = $timeout;
        this.hideSideBar();
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.sfeListService = sfeListService;

        this.parentScope = $scope.$parent.$parent.vm;
        super.disableSubMenu( this.parentScope );

        this.sfeListgridCanEdit = false;

        this.loadFunction = this.executeQuery;
        this.clickTimer = null;
        this.domain.tab = 'LST';
        this.domain.listQuery = {
            "loadFunction":    this.executeQuery,
            "refreshFunction": this.refreshData,
            "context":         this
        };
        this.domain.fullScreenDisable = true;
        let self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info( "sfeList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );
        this.vari = this.dataService.returnLanguage();
        if ( this.vari ) {
            let origQueryType = this.domain.getQueryType();
            this.domain.setQueryType( "SFE_WO" );
            this.domain.infoWO.gridConfig = this.listGetGridConfig( this, "SFE_WO" );
            this.domain.setQueryType( "SFE_TI" );
            this.domain.infoTI.gridConfig = this.listGetGridConfig( this, "SFE_TI" );
            this.domain.setQueryType( origQueryType );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                let origQueryType = self.domain.getQueryType();
                self.domain.setQueryType( "SFE_WO" );
                self.domain.infoWO.gridConfig = self.listGetGridConfig( self, "SFE_WO" );
                self.domain.setQueryType( "SFE_TI" );
                self.domain.infoTI.gridConfig = self.listGetGridConfig( self, "SFE_TI" );
                self.domain.setQueryType( origQueryType );
            } );
        }

        super.subMenuDisableAll( this.parentScope );

        $scope.$on( 'QUERYPOP_READY', function ( event, val ) {
            $log.info( "QUERYPOP_READY: " + val );
            let runDefault = 'F';
            //TODO
            if ( self.domain.current.gridData.length > 0 ) {
                self.parentScope.sfSessionVarsPromise.then( function () {
                    self.clockStatePromise.then( function () {
                        defaultSFEQueryPopup( self, runDefault );
                    } );
                } );
            } else {
                self.parentScope.sfSessionVarsPromise.then( function () {
                    self.clockStatePromise.then( function () {
                        $log.info( "QUERYPOP_READY: inside thens" );
                        let clock = self.domain.clockState;
                        if ( clock && clock.transactType === "O" ) {
                            runDefault = 'T';
                        }
                        if ( clock && clock.transactType === "I" ) {
                            // Run query to get work order info and operation info and nav to instructions
                            //TODO
                            self.gotoClockedInTask( self );
                        }
                        defaultSFEQueryPopup( self, runDefault );
                    } );
                } );
            }
        } );

        $scope.$on( 'SFE_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        } );
    }

    gotoClockedInTask ( self ) {
        let clock = self.domain.clockState;
        // run main query
        let params = {};
        let tempCondition = {};
        let crit = [ tempCondition ];
        params.queryType = "SFE_WO";
        tempCondition.columnValue = "165";
        tempCondition.operationValue = "1";
        tempCondition.criteriaValue = [ clock.workOrder ];
        if ( self.domain.current.queryType !== "SFE_WO" ) {
            self.domain.setQueryType( "SFE_WO" );
            self.saveSessionVars();
        }
        let q = {
            "conditions": crit
        };
        params.conditions = JSON.stringify( q );

        self.executeQuery( params );

        self.queryResultPromise.then( function () {
            if ( self.domain.current.gridData && self.domain.current.gridData.length > 0 ) {
                // run operations
                let rowData = self.domain.current.gridData[0];
                let promise = super.setSelectedWorkOrderData( rowData, self.parentScope, false, 0 );

                promise.then( function () {
                    self.parentScope.opListResPromise.then( function () {
                        if ( self.domain.originalOperationGridData && self.domain.originalOperationGridData.length > 0 ) {
                            // set selected operation to match clock
                            let found = false;
                            for ( let i = 0; i < self.domain.originalOperationGridData.length; i++ ) {
                                let opData = self.domain.originalOperationGridData[i];
                                if ( opData.operationCode === clock.operationCode &&
                                    opData.stepOrder === clock.stepOrder &&
                                    opData.stepOrderSub == clock.stepOrderSub ) {
                                    super.setCurrentOperation( opData, self.parentScope );
                                    found = true;
                                    break;
                                }
                            }
                            // go to instructions
                            if ( found ) {
                                self.navigateToInstructionTab( rowData );
                            }
                        }
                    } );
                } );
            }
        } );
    }

    listGetGridConfig ( self, queryType ) {
        this.domain.current.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.current.gridData,
            "paginate": false
        } );

        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        if ( queryType === 'SFE_TI' ) {
            gridConfig.columns = self.sfeListService.getListGridColumnsTI( self.vari[0] );
        } else {
            if( self.domain.current.showRouteOperations && self.domain.current.gridColumns) {
                gridConfig.columns = self.domain.current.gridColumns;
            } else {
                gridConfig.columns = self.sfeListService.getListGridColumnsWO( self.vari[0] );
            }
        }
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.filterRow = {
            "visible": 'true'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let gridContainer = ( queryType === 'SFE_TI' ? self.domain.infoTI.gridController : self.domain.infoWO.gridController );
            $log.info( "gridContainer: " + gridContainer );
            var dataGrid = getGridInstance( gridContainer );

            if ( self.domain.current.gridData.length > 0 ) {
                // super.enableSerialNumbers(self.parentScope);
                // super.enableViewTime(self.parentScope);

                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource().sort();

                var lastSelectedRow = self.domain.current.recordIndex;
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes ( 0 );
                    self.sfeRowData = e.component.getSelectedRowsData ( 0 )[0];
                    super.setSelectedWorkOrderData ( self.sfeRowData, self.parentScope, false );
                } else if ( lastSelectedRow >= 0 ) {
                    e.component.selectRowsByIndexes ( lastSelectedRow );
                    self.sfeRowData = e.component.getSelectedRowsData ( 0 )[0];
                    super.setSelectedWorkOrderData ( self.sfeRowData, self.parentScope, false );
                }

                self.domain.current.mapSource.filter( filter ? filter : null );
                self.domain.current.mapSource.sort( sortOptions ? sortOptions : null );

                self.domain.setCurrentGridResults( self.domain.current.mapSource.store()._array );

                if ( filter || sortOptions ) {
                    self.domain.current.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self.domain.setCurrentGridResults( items );
                            if ( !self.firstLoad ) {
                                self.domain.current.recordIndex = 0;
                                // self.setRecord((self.domain.getCurrentGridResults()[self.domain.current.recordIndex]), self.parentScope);
                                //self.changeSelectedRow();
                            } else {
                                self.firstLoad = false;
                            }
                        } );
                }
            } else {
                e.component.selectRowsByIndexes( lastSelectedRow );
            }
            // if there is only 1 work order, and that work order does not have any operations
            // if ( self.domain.current.gridData.length == 1 && !( self.domain.selectedWorkOrderData && self.domain.selectedWorkOrderData.routeReleased == "T" ) ) {
            //     $log.info( 'noRoutingModal' );
            //     super.noRoutingModal( self.parentScope );
            // } else {
            //     // logic value for focusing quickQuery box. is only relevant in the 'if' portion.
            //     // is used only during quickEntry query. is set to false after in noRoutingModal in shopFloorExecution.Controller
            //     self.parentScope.isQuickQueryEntry = false;
            // }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (e.key) {
            //     var rowData = e.key;
            //     super.setSelectedWorkOrderData(rowData, self.parentScope);
            // }
            // self.domain.selectedWorkOrderData = rowData;
            // self.domain.currentOperationInfo = {};
            //self.domain.current.recordIndex = self.domain.current.gridData.indexOf(e.data);
            //super.setHeaderInfo(rowData, self.parentScope);
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'sfeList.onRowClick', e );
            if ( this.clickTimer && this.lastRowCLickedId === e.rowIndex ) {
                clearTimeout( this.clickTimer );
                this.clickTimer = null;
                this.lastRowCLickedId = e.rowIndex;
                console.log('double');
                if ( e.key && e.rowType != 'group' ) {
                    let rowData = e.key;
                    let promise1 = self.setSelectedWorkOrderData( rowData, self.parentScope, true, e.dataIndex );
                    promise1.then( result => {
                        if ( result != true ) {
                            self.navigateToInstructionTab( rowData );
                        }
                    } );
                }
            } else {
                this.clickTimer = setTimeout( function () {
                    console.log('single');
                    if ( e.key && e.rowType != 'group' ) {
                        let rowData = e.key;
                        self.setSelectedWorkOrderData( rowData, self.parentScope, true, e.dataIndex );
                    }
                }, 350 );
            }
            this.lastRowCLickedId = e.rowIndex;
        };

        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };

        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.domain.current.gridController, self.domain.current.genericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.domain.current.gridController, self.domain.current.genericName, self.domain.current.gridConfig, self.vari[0], self.qyeryButton );
            //Add search button
            if ( !self.internalUserOrAdmin ) {
                let mr = {
                    "location": "before",
                    "widget":   "dxButton",
                    "options":  {
                        "hint":    self.vari[0].QUERY,
                        "icon":    "search",
                        "onClick": function () {
                            self.openQueryPopup();
                        },
                    },
                    "style": "padding-bottom: 6px"
                };
                e.toolbarOptions.items.unshift( mr );
            }
            //Add checkbox for "Show route operation"
            let mr = {
                "location": "after",
                "widget": "dxCheckBox",
                "options": {
                    "value": self.domain.current.showRouteOperations ? self.domain.current.showRouteOperations : false,
                    "text": "Show Route Operations",
                    "onValueChanged": function( data ) {
                        self.domain.current.showRouteOperations = data.value;
                        self.refreshData();
                    }
                }
            }
            e.toolbarOptions.items.unshift( mr );
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
            if ( e.rowType == 'data' ) {
                if ( e.data.partIsOnHold == 'T' ) {
                    $log.info( 'partIsOnHold', e );
                    e.rowElement.css( 'background', 'red' );
                }
            }
        };
        return gridConfig;
    }

    openQueryPopup () {
        openSFEQueryPopup( this );
    }

    executeQuery ( params ) {
        this.domain.current.lastQuery = params;
        this.domain.current.recordIndex = 0;
        this.domain.originalOperationGridData = [];
        let queryType = this.domain.getQueryType();
        super.subMenuDisableAll( this.parentScope );
        $log.info( "executeQuery: " + queryType );
        let self = this;
        params.showRouteOperations = queryType === 'SFE_WO' ? this.domain.current.showRouteOperations : false;
        this.queryPromise = this.dataService[this.domain.current.query]( params );
        this.queryResultPromise = this.queryPromise.then( data => {
            $log.info( 'Received: ', data );
            if ( data.data.message ) {
                self.warningMessage = data.data.message;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.domain.current.gridData = data.data.list;
                self.domain.current.mapSource = new DevExpress.data.DataSource( {
                    "store":    self.domain.current.gridData,
                    "paginate": false
                } );
                self.domain.current.recordIndex = 0;
                $log.info( "recordIndex: ", self.domain.current.recordIndex );

                let gridContainer = ( queryType === 'SFE_TI' ? self.domain.infoTI.gridController : self.domain.infoWO.gridController );
                var dataGrid = getGridInstance( gridContainer );
                self.addCustomSegmentInGrid(queryType, data.data.customDataFields, dataGrid, self);
                dataGrid.refresh();
            }
        } );
    }

    addCustomSegmentInGrid (queryType, customDataFields, dataGrid, self) {
        //Add custom elements as a column
        if(queryType === 'SFE_WO') {
            //Reset the columns because user may has changed value of "Show Route Operations" check box
            dataGrid._options.columns = self.sfeListService.getListGridColumnsWO( self.vari[0] );
            if(customDataFields) {
                var columns = self.sfeListService.getListGridColumnsWO( self.vari[0] );
                //Add routing info columns
                let routeOperationColumns = self.sfeListService.getRoutingOperationFields( self.vari[0] );
                for( let i=0; i<routeOperationColumns.length; i++) {
                    columns.push( routeOperationColumns[i] );
                }
                var state = dataGrid.state();
                //Add columns for custom elements
                for (var key in customDataFields) {
                    let newColumn = {
                        alignment: 'center',
                        dataField: 'customDataSegments.'+ customDataFields[key].elementId+'.elementValue', 
                        caption: customDataFields[key].displayName
                    }
                    columns.push(newColumn);
                }
                //Update the column in grid
                dataGrid.option("columns", columns);
                //If we don't restore the state of grid then grid will loose the column order and add custom fields randomly between other columns
                dataGrid.state(state);
                self.domain.current.gridColumns = columns;
            }
        }
    }

    refreshData () {
        if ( this.domain.current.lastQuery ) {
            this.executeQuery( this.domain.current.lastQuery );
        }
    }

    navigateToInstructionTab ( rowData ) {
        let params = {
            "rowData":   rowData,
            "fromState": this.fromState
        };
        var hasOriginalOperationSteps = ( this.domain.originalOperationGridData.length > 0 );
        if ( hasOriginalOperationSteps ) {
            $log.info( 'navigateToInstructions', params );
            this.navigateToInstruction( params );
        } else {
            $log.info( 'noRoutingExistsMesssage', params );
            super.noRoutingModal( this.parentScope );
        }
    }

    navigateToInstruction ( params ) {
        this.$state.go( 'app.shopfloorexecution.sfeinstructions', params );
    }

    changeSelectedRow () {
        let dataGrid;

        dataGrid = getGridInstance( this.domain.current.gridController );
        dataGrid.selectRows( this.domain.selectedWorkOrderData, false );

        if ( this.getQuickQueryEntry() && this.domain.current.gridData.length == 1 ) {
            this.setQuickQueryEntry( false );
            this.navigateToInstructionTab( this.sfeRowData );
        }
        this.setQuickQueryEntry( false );
    }
}

export default SfeListController;
