// LINT_TAG 605F74CB79132EF2C84DB63D7697F4C01F1E990DCA87BCB61EF83B6B19EB87C5
'use strict';
import mdRoutingController from '../mdRouting.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';
import $log from 'hlog';

class mdRoutingListController extends mdRoutingController {
    constructor ( dataService, mdroutingdomain, mdroutingListservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( dataService, mdroutingdomain, mdroutingListservice, $state,$stateParams, $q, $scope, $timeout );
        this.domain = mdroutingdomain;
        this.Scope = $scope;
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

        $scope.$on('ROUTING_CREATE', function(event,arg){
            self.navigateToRouteTab();
        });

        $scope.$on('ROUTING_CHANGED', function(event,arg){
            self.changeSelectedRow();
        });

        this.activate();

    }

    activate(){
        if(this.domain.routingList){
          this.routingListGridData = this.domain.routingList;  
        }
        
    }

    // updateGridRow(){
    //     let dataGrid = getGridInstance( this.gridListContainer );
    //     dataGrid.selectRows(this.domain.selectedRouting, false );
    // }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 &&  self.domain.selectedRouting == null) {
                e.component.selectRowsByIndexes( 0 );
                self.domain.selectedRoutingIndex = 0;
                self.domain.selectedRouting = (self.domain.routingList && self.domain.routingList.length > 0) ? self.domain.routingList[0]: {};
                self.getRouteCodeData(self.domain.selectedRouting,false);
            }else{
                e.component.selectRowsByIndexes(self.domain.routingList.indexOf(self.domain.selectedRouting));
                self.domain.selectedRoutingIndex = self.domain.routingList.indexOf(self.domain.selectedRouting);
                self.domain.selectedRouting = self.domain.routingList[self.domain.routingList.indexOf(self.domain.selectedRouting)];
                self.getRouteCodeData(self.domain.selectedRouting,false);
                this.changeSelectedRow();
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );  
            self.domain.selectedRoutingIndex = self.domain.routingList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedRouting = self.domain.routingList[self.domain.routingList.indexOf(e.selectedRowsData[0])];         
            self.getRouteCodeData(self.domain.selectedRouting,false);  
            if(self.domain.selectedRouting && self.domain.selectedRouting.planNumber != null){
                self.domain.screenIsViewOnly = true;
            }else {
                self.domain.screenIsViewOnly = false;
            }          
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );

            self.domain.selectedRoutingIndex = self.domain.routingList.indexOf(e.data);
            self.domain.selectedRouting = e.data;
            if (this.clickTimer && this.lastRowClickedId === e.rowIndex) {
                clearTimeout(this.clickTimer);
                this.clickTimer = null;
                this.lastRowClickedId = e.rowIndex;
                self.getRouteCodeData(self.domain.selectedRouting,true);  
            } else {
                this.lastRowClickedId = e.rowIndex;
                this.clickTimer = setTimeout(function () {
                    // console.log('single');
                    self.getRouteCodeData(self.domain.selectedRouting, false);
                }, 350);
                self.getRouteCodeData(self.domain.selectedRouting,false);  
            }
            
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows( this.domain.selectedRouting, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.selectedRoutingIndex );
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

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'routeCode',
               caption: lang.ROUTE_CODE
           }, 
           {
               alignment: 'center',
               dataField: 'routeDesc',
               caption: lang.DESCRIPTION
           }, 
           {
               alignment: 'center',
               dataField: 'routeRev',
               caption: lang.ROUTING_REVISION
           },
           {
                alignment: 'center',
                dataField: 'routeReleased',
                caption: lang.ROUTING_RELEASED
            },
            {
                alignment: 'center',
                dataField: 'routeNumber',
                caption: lang.ROUTING_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'mrpRouteRev',
                caption: lang.MRP_REVISION
            },
            {
                alignment: 'center',
                dataField: 'routeType',
                caption: lang.ROUTING_TYPE
            },
            {
                alignment: 'center',
                dataField: 'alternate',
                caption: lang.ALTERNATE
            },
            {
                alignment: 'center',
                dataField: 'hostOrganization',
                caption: lang.HOST_ORG
            },
            {
                alignment: 'center',
                dataField: 'routingSequenceId',
                caption: lang.ROUTE_SEQ_ID
            },
            {
                alignment: 'center',
                dataField: 'origRouteCode',
                caption: lang.ORIGINAL_ROUTE_CODE
            },
            {
                alignment: 'center',
                dataField: 'supersedePrev',
                caption: lang.SUPERSEDE_PREVIOUS_REVISIONS
            },
            {
                alignment: 'center',
                dataField: 'ncnumber',
                caption: lang.NC_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'ncsn',
                caption: lang.NCSN
            },
            {
                alignment: 'center',
                dataField: 'ncLetter',
                caption: lang.NC_LETTER
            },
            {
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang.LINE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType : 'date',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'planNumber',
                caption: lang.PLAN_NUMBER
            }
       ];
       return columns;
   }
}

export default mdRoutingListController;