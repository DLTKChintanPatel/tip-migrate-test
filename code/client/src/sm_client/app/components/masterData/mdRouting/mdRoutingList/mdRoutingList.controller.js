// LINT_TAG 592483DE90F0D9A819D0DEE54996F704630339F39E923736703CD3CD4EFA5E4C
'use strict';
import mdRoutingController from '../mdRouting.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import $log from 'hlog';

class mdRoutingListController extends mdRoutingController {
    constructor ( dataService, mdroutingdomain, mdroutingListservice, $state, $stateParams, $q, $scope, $timeout, $compile ) {
        super( dataService, mdroutingdomain, mdroutingListservice, $state, $stateParams, $q, $scope, $timeout, $compile );
        this.domain = mdroutingdomain;
        this.Scope = $scope;
        this.$timeout = $timeout;
        $scope.name = "mdRoutingList";
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingListService = mdroutingListservice;
        this.vari = this.dataService.returnLanguage();

        this.routingListGridData = [];
        this.gridListContainer = 'opRoutingGridListContainer';
        this.routingListGenericName = 'opRoutingListGenericName';
        this.gridListConfig = this.getListGridConfigs(this);

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        var self = this;

        $scope.$on('ROUTING_CREATE', function(event, arg) {
            self.navigateToRouteTab();
        });

        $scope.$on('ROUTING_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });

        this.doubleClicked = false;

        this.activate();
    }

    activate() {
        if (this.domain.routingList) {
            this.routingListGridData = this.domain.routingList;
        }
    }

    // updateGridRow(){
    //     let dataGrid = getGridInstance( this.gridListContainer );
    //     dataGrid.selectRows(this.domain.selectedRouting, false );
    // }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0],  self.isBUOracleERPIntegrated);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };
        const defaultContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            defaultContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 &&  self.domain.selectedRouting == null) {
                e.component.selectRowsByIndexes( 0 );
                self.domain.selectedRoutingIndex = 0;
                self.domain.selectedRouting = (self.domain.routingList && self.domain.routingList.length > 0) ? self.domain.routingList[0] : {};
                self.getRouteCodeData(self.domain.selectedRouting, false);
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
            self.domain.selectedRoutingIndex = self.domain.routingList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedRouting = self.domain.routingList[self.domain.routingList.indexOf(e.selectedRowsData[0])];
            self.domain.isRouteReadOnly = self.domain.selectedRouting.planNumber > 0;
            self.getRouteCodeDataIfNotDoubleClicked();
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.selectedRoutingIndex = self.domain.routingList.indexOf(e.data);
                self.domain.selectedRouting = e.data;

                if (gridDoubleClick(e)) {
                    self.doubleClicked = true;
                    self.getRouteCodeData(self.domain.selectedRouting, true);
                } else {
                    self.getRouteCodeDataIfNotDoubleClicked();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.routingListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.routingListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getRouteCodeDataIfNotDoubleClicked() {
        this.$timeout(() => {
            if (!this.doubleClicked) {
                this.getRouteCodeData(this.domain.selectedRouting, false);
            }
        }, 310); // since double click counts if user clicks twice within 300ms
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows( this.domain.selectedRouting, false );
        // this.scrollToSelectedListRow( dataGrid, this.domain.selectedRoutingIndex );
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

    getListGridColumns(lang, isBUOracleERPIntegrated) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'routeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang.ROUTING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang.ROUTING_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang.ROUTING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORG
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang.ROUTE_SEQ_ID
            },
            {
                "alignment": 'center',
                "dataField": 'origRouteCode',
                "caption":   lang.ORIGINAL_ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'supersedePrev',
                "caption":   lang.SUPERSEDE_PREVIOUS_REVISIONS
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang.NCSN
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.NC_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "format":    'MM/dd/yyyy hh:mm',
                "caption":   lang.DATE_REVISED
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'workCenter',
            //     "caption":   lang.WORK_CENTER
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'workCenterDesc',
            //     "caption":   lang.WORK_CENTER_DESCRIPTION
            // },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang.PLAN_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang.PLAN_REVISION
            }
        ];
        if (!isBUOracleERPIntegrated) {
            columns.push({
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            });
        }
        return columns;
    }
}

export default mdRoutingListController;
