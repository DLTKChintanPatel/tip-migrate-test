// LINT_TAG 61B69EFA43A71303BF1F2827F212EF137F550AC937083AD44C0973DC872E9DBA
'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import TreeListController from '../../treeList/treeList.controller';
import NodeViewController from '../../nodeView/nodeView.controller';

class TcManageIndentureController extends TraceableConfigurationController {
    constructor (tcManageIndentureService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'tcManageIndenture', dataService, traceableconfigurationdomain, tcManageIndentureService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.state = $state;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.tcManageIndentureService = tcManageIndentureService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.traceableconfigurationdomain = traceableconfigurationdomain;
        this.treeViewListGridContainer = 'treeViewListGridContainer';
        var self = this;

        //dynamic setting of column width
        this.chartWidth = "col-md-12";
        this.pageWidth = "hide";
        this.showChartView = "true";

        this.tcIndenturedGridContainer = "tcIndenturedGridContainer";               
        this.tcIndenturedGridList = traceableconfigurationdomain.manageIndenturedList.traceableIndenturedTreeView;
        this.tcIndenturedNodeList = traceableconfigurationdomain.manageIndenturedList.traceableIndenturedChartView;

        this.treeListOptions = this.getTreeListGridConfig();
         this.nodeView = new NodeViewController();
        if(this.tcIndenturedNodeList){
            this.removeNcNode(this.tcIndenturedNodeList);
        }
        this.showNc = "hide";

        $scope.$on( 'tip:logout', () => {
            $log.info( "tcManageIndenture tip:logout" );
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
    }

    ncNodeView(value){
        if(value == "show"){
            
            this.nodeView.nodeViewConfig(this.tcIndenturedNodeList, this.state, true);
            $(".hasNc").css("background-color", "#ff3333");
            $(".isNc").addClass("ncOrgchart");
        }else{
            if(this.tcIndenturedNodeList){
                this.removeNcNode(this.tcIndenturedNodeList);
            }
            $(".hasNc").css("background-color", "steelblue");

        }
    }

    removeNcNode(listData){
        let tcIndenturedNodeListWithoutNc = [];
        tcIndenturedNodeListWithoutNc = angular.copy(listData);
        // var filtered = tcIndenturedNodeListWithoutNc.children.filter(function(value, index, arr){
        //     return value.ncnumber == null;
        // });
        // tcIndenturedNodeListWithoutNc.children = angular.copy(filtered);
        this.nodeView.nodeViewConfig(tcIndenturedNodeListWithoutNc, this.state, true);
    }

    getTreeListGridConfig(){
        let gridConfig = new TreeListController().getGridDefaultConfig();
        gridConfig['columns'] = this.tcManageIndentureService.getIndentureGridColumns(this.vari[0]);
        gridConfig['height'] = 550
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['keyExpr'] = "keyId";
        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;    
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.traceableIndenturedListsData(e.selectedRowsData[0]);
            this.traceableconfigurationdomain.manageIndenturedSelectedRow = e.selectedRowsData[0]

        }
        gridConfig['onRowClick'] = (e) => {
                $log.info( 'onRowClick', e );

            }

        return gridConfig;
    }

    traceableIndenturedListsData(data){
        let params = [];
        if(data.ulsn){
           params = {
                ulsn: data.ulsn,
                businessUnit: this.userData.businessUnit
            } 
        }else{
            params = {
                llPartNumber: data.llPartNumber,
                llSerialNumber: data.llSerialNumber,
                lotCode: data.lotCode,
                heatCode: data.heatCode,
                dateCode: data.dateCode,
                businessUnit: data.businessUnit,
            }
        }
        
        this.tcManageIndentureService.getTraceableIndenturedLists(params)
        .then(data1 => {
            if (data1.message) {
                this.warningMessage = data1.message;
                angular.element('#warningMessageTcDetail').modal('show');
            } else {
                this.traceableconfigurationdomain.manageIndenturedListsData = data1;
                if(data1.serialRelation){
                    this.getMemoData();
                }else{
                    this.traceableconfigurationdomain.manageIndenturedMemoText = "";
                    this.scope.$broadcast('tcManageIndentureRowChange');
                }
            }
        });
    }

    getMemoData(){
        let params = {
            moduleType: "SN",
            rStatus: "A",
            mtsn: this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation.custSnMtsn,
            businessUnit: this.traceableconfigurationdomain.manageIndenturedListsData.serialRelation.businessUnit
        }
        this.tcManageIndentureService.getMemoText(params)
        .then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessageTcDetail').modal('show');
            } else {
                this.traceableconfigurationdomain.manageIndenturedMemoText = data;
                this.scope.$broadcast('tcManageIndentureRowChange');
            }
        });


    }

    //toggle widths
    toggleCharts(){
        if(this.pageWidth == "hide"){
            this.pageWidth = "col-md-8";
            this.chartWidth = "col-md-4";
        }else{
            this.pageWidth = "hide";
            this.chartWidth = "col-md-12";
        }
    }

    //sets tab width when tab is selected
    openPage(){
        this.pageWidth = "col-md-8";
        this.chartWidth = "col-md-4";
    }
}

export default TcManageIndentureController;