// LINT_TAG 21E73184F847FE057FD6E8832D020ED12196B3EC82B92E476F29C59116605445
'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';

class NcListController extends NonconformanceController {
    constructor ( ncListService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, shopfloorexecutiondomain ) {
        super( 'ncList', dataService, nonconformancedomain, ncListService, $state, $stateParams, $q, $scope, $timeout, $location );

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.ncListService = ncListService;
        this.ncListGridContainer = 'ncListGridContainer';
        this.ncListGenericName = this.enums.NONCONFORMANCE_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = ( this.userData.restrictSupplier == null ? true : false );
        this.parentScope = $scope.$parent.$parent.vm;
        this.pivotGridConfig = null;
        this.ncPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled( false );
        this.selectedCheckedStatus = null;
        this.repaintGrid = false;
        this.clickTimer = null;
        this.lastRowCLickedId = null;
        this.$scope = $scope;
        this.$compile = $compile;

        // Need to handle loading of grid differently when we're in sfeNonconformance vs nonconformance.
        //   In sfeNonconformance we want to load all NC's with the WO # on the current SFE WorkOrder.
        // Also want to force a reload of NC list when we switch back to NC from SFE
        let prevState = this.$state.previousState.name;
        if ( this.domain.listGridLoadModule != this.getCurrentModule( this.$state.current.name ) || !prevState.includes( "nonconformance" ) ) {
            this.domain.setNcList( [] );
            this.domain.query = '';
            this.domain.sfeWorkOrder = {};
            this.domain.sfeOperation = {};
        }

        // as we add in more external links, we'll want to conditional assign of externalDomain
        if ( this.domain.isShopFloorNc ) {
            this.domain.externalDomain = shopfloorexecutiondomain;
            if ( this.domain.externalDomain ) {
                this.domain.externalDomain.tab = 'NC';
            }
        } else {
            this.domain.externalDomain = null;
        }

        if ( this.domain.isShopFloorNc && this.domain.externalDomain ) {
            this.loadSfeQuery ( this.domain.externalDomain.selectedWorkOrderData );
        }

        this.firstLoad = true;
        this.listViewType = 'summary';

        this.qyeryButton = false;
        let self = this;
        if ( this.vari ) {
            this.ncListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ncListGridConfig = self.listGetGridConfig( self );
            } );
        }
        $scope.$on( 'tip:logout', () => {
            $log.info( "nclist tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.queryArg = {
            "queryType":    'NC',
            "accessName":   '',
            "useDefault":   false,
            "loadFunction": this.loadNcListGrid,
            "autoLoad":     this.domain.getNcList().length > 0 ? false : true,
            "ctx":          this
        };

        if ( this.internalUserOrAdmin && this.userData.suppliers.length == 0 ) {
            this.queryArg.autoLoad = false;
            this.ncListGridData = [];
        }

        if ( this.domain.getNcList().length > 0 ) {
            this.ncListGridData = this.domain.getNcList();
            this.pivotGridConfig = updatePivotGridConfig( this.ncListGridData );
            this.mapSource = new DevExpress.data.DataSource( {
                "store":    this.ncListGridData,
                "paginate": false
            } );
        } else {
            var params;
            if ( this.domain.query ) {
                this.queryArg.autoLoad = false;
                params = this.domain.query;
                this.loadNcListGrid( params );
            }
        }

        this.ncListgridCanEdit = this.gridCanEdit;
        this.userData = dataService.getUser().getUserData();
        this.domain.setIsStateFromNcUIConfig( false );

        //this.loadNcListGrid();

        $( '#ncDisposition' ).show();

        $scope.$on( 'SEND_QB_PREP', function () {
            $log.info( "Broadcast for prep_querybuilder" );
            $scope.$broadcast( "PREP_QUERYBUILDER", self.queryArg );
        } );

        $scope.$on( 'NC_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        } );

        $scope.$on( 'SFE_RECORD_CHANGED', function () {
            self.loadSfeQuery ( self.domain.externalDomain.selectedWorkOrderData );
            self.domain.setSelectedListRow( null );
            self.loadNcListGrid( self.domain.query );
        } );
    }

    drilldownAssignedTo(index) {
        let datagrid = getGridInstance(this.ncListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.ncWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO)
            });
        }
    }

    drilldownAuthor(index) {
        let datagrid = getGridInstance(this.ncListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.ncInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO)
            });
        }
    }

    drilldownCheckedOutBy(index) {
        let datagrid = getGridInstance(this.ncListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.checkedOutBy, this.vari[0].CHECKED_OUT_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO)
            });
        }
    }

    drilldownCheckedInBy(index) {
        let datagrid = getGridInstance(this.ncListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.checkedInBy, this.vari[0].CHECKED_IN_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO)
            });
        }
    }

    drilldownReleasedBy(index) {
        let datagrid = getGridInstance(this.ncListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.releasedBy, this.vari[0].RELEASED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO)
            });
        }
    }

    getCurrentModule ( current ) {
        // looking for root routing (nonconformance vs shopfloorexecution )
        //  ie. app.nonconformance.nclist to app.shopfloorexecution.sfenonconformance.sfenclist
        let s1 = current.split( '.' );
        return s1[1];
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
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
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 

            if ( this.domain.getNcList().length > 0 && this.firstLoad ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.ncListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource().sort();

                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.ncRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.setSelectedListRow( self.ncRowData );
                    if ( self.ncPwAdmin.allowViewWdPriorToWcl == 'F' && self.isLowerThanWCL( self.ncRowData ) ) {
                        $( '#ncDisposition' ).hide();
                    } else {
                        $( '#ncDisposition' ).show();
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );

                self.domain.setCurrentGridResults( self.mapSource.store()._array );

                let self_ = this;
                if ( filter || sortOptions ) {
                    self_.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.domain.setCurrentGridResults( items );
                            if ( !self_.firstLoad ) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord( ( self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex] ), self.parentScope );
                                self_.changeSelectedRow();
                            // } else {
                            //     self_.firstLoad = false;
                            }
                        } );
                // } else {
                //     self_.firstLoad = false;
                }

                if ( Object.keys( self.domain.getNcData() ).length == 0 ) {
                    self.loadSelectedListRow( self.domain.selectedListRow );
                }

                if ( self.repaintGrid ) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if ( e.currentDeselectedRowKeys.length > 0 ) {
                super.unlockNc( e.currentDeselectedRowKeys[0].ncsn );
            }
            self.domain.clear();
            self.setPhysAcctButtons( e );
        };
        gridConfig.onRowClick = ( e ) => {
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
            if ( this.clickTimer && this.lastRowCLickedId === e.rowIndex ) {
                clearTimeout( this.clickTimer );
                this.clickTimer = null;
                this.lastRowCLickedId = e.rowIndex;
                // console.log('double');
                self.listGridSelect( e, true );
            } else {
                this.clickTimer = setTimeout( function () {
                    // console.log('single');
                    self.listGridSelect( e, false );
                }, 350 );
            }
            this.lastRowCLickedId = e.rowIndex;
            // $log.info('onRowClick', e);
            // if ( gridDoubleClick(e) ) {
            //     $log.info('gridDoubleClick', e);
            //     this.listGridSelect(e, true);
            // } else {
            //     this.listGridSelect(e, false);
            // }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.ncListGridContainer, self.ncListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ncListGridContainer, self.ncListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": () => {
                        self.refreshData();
                    }
                }
            };
            e.toolbarOptions.items.push( mr );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ncListGridData );
        };
        return gridConfig;
    }

    loadNcListGrid ( params ) {
        this.domain.lastQuery = params;
        var self = this;
        this.ncListGridData = this.dataService.queryNcList( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.data.message ) {
                    self.$state.go( 'error', { "data": data.data.message } );
                } else {
                    self.ncListGridData = data.data.ncList;
                    self.pivotGridConfig = updatePivotGridConfig( self.ncListGridData );
                    self.mapSource = new DevExpress.data.DataSource( {
                        "store":    self.ncListGridData,
                        "paginate": false
                    } );
                    self.domain.pwAdmin = data.data.ncPwadmin;
                    self.ncPwAdmin = data.data.ncPwadmin;
                    self.domain.setNcList( data.data.ncList );
                    self.domain.currentRecordIndex = 0;
                    self.firstLoad = true;
                    self.repaintGrid = true;
                }
                self.domain.listGridLoadModule = self.getCurrentModule( self.$state.current.name );
                // var dataGrid = getGridInstance(self.ncListGridContainer);
                // dataGrid.refresh();
                $log.info( 'RESULTS: ', data );
            } );
    }

    refreshData () {
        if ( this.domain.lastQuery ) {
            this.loadNcListGrid( this.domain.lastQuery );
        }
    }

    listGridSelect ( e, navigateToPage ) {
        $log.info( 'listGridSelect', e );
        if ( e.key ) {
            var rowData = e.key;
            self = this;
            this.domain.currentNcRecordIndex = this.domain.currentGridResults.indexOf( e.data );
            this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentNcRecordIndex];
            self.domain.setSelectedListRow( rowData );
            self.changeSelectedRow();
            self.domain.setNcType( {} );

            let request = {
                "loginId":        self.userData.loginId,
                "businessUnit":   self.userData.businessUnit,
                "ncsn":           rowData.ncsn,
                "ncnumber":       rowData.ncNumber,
                "securityGroups": self.userData.securityGroups,
                "siteCode":       self.userData.restrictSupplierSite,
                "supplierNumber": self.userData.restrictSupplier,
                "isNcViewOnly":   navigateToPage ? rowData.isNcViewOnly : true
            };
            this.dataService.getNcRecord( request )
                .then( data => {
                    if ( !data.message || data.messageType === 'INFO' ) {
                        self.domain.setNcData( data.data );
                        super.setHeaderInfo( data.data.ncRecord, this.parentScope );
                        if ( navigateToPage ) {
                            self.navigateToIdentificationTab( rowData );
                        }
                    }
                } );
        }
    }

    loadSelectedListRow ( selectedListRow ) {
        // self.ncsn = nonconformancedomain.selectedListRow.ncsn;
        if ( selectedListRow ) {
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           selectedListRow.ncsn,
                "ncnumber":       selectedListRow.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly":   true
            };
            this.dataService.getNcRecord( request )
                .then( data => {
                    if ( !data.message || data.messageType === 'INFO' ) {
                        this.domain.setNcData( data.data );
                        super.setHeaderInfo( data.data.ncRecord, this.parentScope );
                    }
                } );
        }
    }

    setPhysAcctButtons ( e ) {
        // ncList.html uses selectedCheckedStatus == [x] to enable/disable buttons.
        //  All selected rows must match status or nothing is enabled
        this.selectedCheckedStatus = null;
        let elStatus = "";
        e.selectedRowsData.forEach( element => {
            elStatus = ( element.checkedStatus == null ) ? "" : element.checkedStatus.toUpperCase();
            if ( this.selectedCheckedStatus == null && element.physicalAccountability ) {
                this.selectedCheckedStatus = elStatus;
            } else if ( elStatus != this.selectedCheckedStatus || !element.physicalAccountability ) {
                this.selectedCheckedStatus = "";
            }
        } );
    }

    checkOutDisabled () {
        return ( this.selectedCheckedStatus != 'I' || this.ncPwAdmin.allowPhysicalAccountProcess != 'T' );
    }

    checkInDisabled () {
        return ( this.selectedCheckedStatus != 'O' || this.ncPwAdmin.allowPhysicalAccountProcess != 'T' );
    }

    unReleaseDisabled () {
        return ( this.selectedCheckedStatus != 'R' || this.ncPwAdmin.allowPhysicalAccountProcess != 'T' );
    }

    checkOutSelected () {
        $log.info( "checkOutSelected" );
        this.massUpdatePhysAcct( "O" );
    }

    checkInSelected () {
        $log.info( "checkInSelected" );
        this.massUpdatePhysAcct( "I" );
    }

    releaseSelected () {
        $log.info( "releaseSelected" );
        this.massUpdatePhysAcct( "R" );
    }

    unReleaseSelected () {
        $log.info( "unReleaseSelected" );
        this.massUpdatePhysAcct( "U" );
    }

    massUpdatePhysAcct ( status ) {
        let rows = gridGetSelectedRowsDataAll( this.ncListGridContainer );

        if ( rows.length > 0 ) {
            let params = {
                "loginId":       this.userData.loginId,
                "businessUnit":  this.userData.businessUnit,
                "checkedStatus": status,
                "ncsn":          [],
            };

            rows.forEach( element => {
                params.ncsn.push( element.ncsn );
            } );

            this.dataService.updateNcPhysicalAccountability( params )
                .then( data => {
                    if ( data.data.message ) {
                        this.warningMessage = data.data.message;
                        angular.element( '#warningMessNcList' ).modal( 'show' );
                    } else {
                        this.refreshData();
                    }
                } );
        }
    }

    navigateToIdentificationTab ( rowData ) {
        if ( this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL( rowData ) ) {
            $( '#ncDisposition' ).hide();
        } else {
            $( '#ncDisposition' ).show();
        }
        let params = { "ncDTO": rowData, "fromState": this.fromState };
        $log.info( 'navigateToCaIdentification', params );
        this.navigateToIdentification( params );
    }

    isLowerThanWCL ( rowData ) {
        if ( rowData.ncStatus != 'WCL' && rowData.ncStatus != 'CLS' ) {
            return true;
        }
        return false;
    }

    changeSelectedRow () {
        if ( this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL( this.domain.selectedListRow ) ) {
            $( '#ncDisposition' ).hide();
        } else {
            $( '#ncDisposition' ).show();
        }
        let dataGrid = getGridInstance( this.ncListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentNcRecordIndex );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    updateListView () {
        this.isDetailView = ( this.listViewType == 'detail' );
    }

    loadSfeQuery ( workOrder ) {
        if ( this.domain.sfeWorkOrder != workOrder ) {
            this.domain.sfeWorkOrder = workOrder;
            let params = {};
            let tempCondition = {};
            let crit = [ tempCondition ];

            params.queryType = "NC";
            tempCondition.columnValue = 121;
            tempCondition.operationValue = "1";
            tempCondition.criteriaValue = [ this.domain.sfeWorkOrder.workOrder ];
            let q = {
                "conditions": crit
            };
            params.conditions = JSON.stringify( q );
            params.ignoreSupplierRestriction = true;

            this.domain.setNcList( {} );
            this.domain.currentGridResults = [];
            this.domain.query = params;
        }
        this.domain.sfeOperation = this.domain.externalDomain.currentOperationInfo;
        this.domain.externalCreateFlag = ( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType == 'N' && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C' ) ? true : false;
        this.domain.sfeClockState = this.domain.externalDomain.clockState;
        this.domain.externalCreateFlag = ( this.domain.externalDomain.currentOperationInfo.woOperationStepRecord && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType == 'N' && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C' ) ? true : false;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'ncSupplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'ncNumber',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.SUPPLIER_NAME
            },
            {
                alignment: 'center',
                dataField: 'ncType',
                caption: lang.TYPE
            },
            {
                alignment: 'center',
                dataField: 'ncStatus',
                caption: lang.STATUS
            },
            {
                alignment: 'center',
                dataField: 'ncPartNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partDescription',
                caption: lang.PART_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'ncDateCreated',
                dataType: "date",
                caption: lang.DATE_CREATED
            },
            {
                alignment: 'center',
                dataField: 'ncDateClosed',
                dataType: "date",
                caption: lang.NC_DATE_CLOSED
            },
            {
                alignment: 'center',
                dataField: 'ncSummary',
                caption: lang.NC_SUMMARY
            },
            {
                alignment: 'center',
                dataField: 'ncPo',
                caption: lang.NC_PO
            },
            {
                alignment: 'center',
                dataField: 'ncLn',
                caption: lang.NC_PO_LN
            },
            {
                alignment: 'center',
                dataField: 'releaseNum',
                caption: lang.RELEASE_NUM
            },

            {
                alignment: 'center',
                dataField: 'dateCheckedOut',
                caption: lang.DATE_CHECKED_OUT,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'checkedOutBy',
                caption: lang.CHECKED_OUT_BY,
                visible: false,
                cellTemplate: (container, options) => {
                    if(options.data.checkedOutBy) {
                        container.append(`${options.data.checkedOutBy} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownCheckedOutBy(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                alignment: 'center',
                dataField: 'dateCheckedIn',
                caption: lang.DATE_CHECKED_IN,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'checkedInBy',
                caption: lang.CHECKED_IN_BY,
                visible: false,
                cellTemplate: (container, options) => {
                    if(options.data.checkedInBy) {
                        container.append(`${options.data.checkedOutBy} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownCheckedInBy(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                alignment: 'center',
                dataField: 'dateReleased',
                caption: lang.DATE_RELEASED,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'releasedBy',
                caption: lang.RELEASED_BY,
                visible: false,
                cellTemplate: (container, options) => {
                    if(options.data.releasedBy) {
                        container.append(`${options.data.checkedOutBy} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownReleasedBy(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                alignment: 'center',
                dataField: 'checkedStatus',
                caption: lang.PHYSICAL_ACCOUNTABILITY_STATUS,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'physicalAccountability',
                caption: lang.PHYSICAL_ACCOUNTABILITY,
                visible: false,
            },
            {
                alignment: 'center',
                dataField: 'ncLotQty',
                caption: lang.LOT_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'ncQtyNc',
                caption: lang.QUANTITY_NC
            },
            {
                alignment: 'center',
                dataField: 'ncWhoResp',
                caption: lang.ASSIGNED_TO,
                cellTemplate: (container, options) => {
                    if(options.data.ncWhoResp) {
                        container.append(`${options.data.ncWhoResp} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAssignedTo(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                alignment: 'center',
                dataField: 'assignedToName',
                caption: lang.ASSIGNED_TO_NAME
            },
            {
                alignment: 'center',
                dataField: 'ncInspector',
                caption: lang.AUTHOR,
                cellTemplate: (container, options) => {
                    if(options.data.ncInspector) {
                        container.append(`${options.data.ncInspector} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownAuthor(${options.rowIndex})"></i>`)(this.$scope));
                    }
                }
            },
            {
                alignment: 'center',
                dataField: 'authorName',
                caption: lang.AUTHOR_NAME
            },
            {
                alignment: 'center',
                dataField: 'ncPnRev',
                caption: lang.PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'ncBuyer',
                caption: lang.Buyer
            },
            {
                alignment: 'center',
                dataField: 'ncRecNum',
                caption: lang.RECEIVER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'ncCommodity',
                caption: lang.COMMODITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'ncFactoryCode',
                caption: lang.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'ncLocation',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'ncContract',
                caption: lang.CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'ncProject',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'ncPriority',
                caption: lang.PRIORITY_RATING
            },
            {
                alignment: 'center',
                dataField: 'ncProgramcode',
                caption: lang.PROGRAM_CODE
            },
            {
                alignment: 'center',
                dataField: 'ncRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'planner',
                caption: lang.PLANNER
            },
            {
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.MANUFACTURER
            },
            {
                alignment: 'center',
                dataField: 'lastEscLoginid',
                caption: lang.LAST_ESC_ID
            },
            {
                alignment: 'center',
                dataField: 'nextEscDate',
                dataType: "date",
                caption: lang.DATE_NEXT_ESC_DUE
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang.CUSTOMER_NUM
            },
            {
                alignment: 'center',
                dataField: 'customerName',
                caption: lang.CUSTOMER_NAME
            },
            {
                alignment: 'center',
                dataField: 'ncDateCca',
                dataType: "date",
                caption: lang.DATE_NC_CCA
            },
            {
                alignment: 'center',
                dataField: 'ncDatePre',
                dataType: "date",
                caption: lang.DATE_NC_PRE
            },
            {
                alignment: 'center',
                dataField: 'ncDateAppr',
                dataType: "date",
                caption: lang.DATE_APPROVED
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: "date",
                caption: lang.DATE_MODIFIED
            },
            {
                alignment: 'center',
                dataField: 'dueDate',
                dataType: "date",
                caption: lang.DUE_DATE
            },
            {
                alignment: 'center',
                dataField: 'ncDocumentPriority',
                caption: lang.NC_DOCUMENT_PRIORITY
            },
            {
                alignment: 'center',
                dataField: 'customerNcnumber',
                caption: lang.CUSTOMER_NC_NUMBER
            },
        ];
        return columns;
    }
}

export default NcListController;