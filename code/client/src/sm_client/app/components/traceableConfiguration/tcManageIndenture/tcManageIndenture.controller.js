'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';

class TcManageIndentureController extends TraceableConfigurationController {
    constructor (tcManageIndentureService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'tcManageIndenture', dataService, traceableconfigurationdomain, tcManageIndentureService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.tcManageIndentureService = tcManageIndentureService;
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        this.chartWidth = "col-md-4";
        this.pageWidth = "col-md-8";
        this.showChartView = "true";

        this.tcIndenturedGridContainer = "tcIndenturedGridContainer";               
        //this.tcIndenturedGridConfig = this.getListGridConfig(this.vari);
        this.tcIndenturedGridList = [];
        this.getListData();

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

    //todo setup tree view
    getListGridConfig ( vari ) {
        let gridConfig = {
            dataSource: this.tcIndenturedGridList,
            keyExpr: "keyId",
            parentIdExpr: "parentId",
            columnAutoWidth: true,
            wordWrapEnabled: true,
            selection: {
                mode: "single"
            },
            showRowLines: true,
            columns: this.tcManageIndentureService.getIndentureGridColumns( vari[0] ),
        }

        return gridConfig;
    }

    getListData(){
        let params = {
            businessUnit: this.userData.businessUnit,
            ulsn: 39
        }

        this.tcManageIndentureService.getTcManageIndentureList(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.tcIndenturedGridList = data.traceableIndenturedTreeView;
                    this.tcIndenturedNodeList = data.traceableIndenturedChartView
                    this.tcIndenturedGridConfig = this.getListGridConfig(this.vari);
                    this.treeListOptions = this.getListGridConfig(this.vari);
                    this.chartConfig();
                }
            });
    }

    chartConfig(){

        $('#chart-container').orgchart({
            'data' : this.tcIndenturedNodeList,
            'nodeTitle': 'description',
            //'visibleLevel': 2,
            'pan': true,
            'zoom': true
          });
    }

    toggleCharts(){
        if(this.pageWidth == "hide"){
            this.pageWidth = "col-md-8";
            this.chartWidth = "col-md-4";
        }else{
            this.pageWidth = "hide";
            this.chartWidth = "col-md-12";
        }
    }

    openPage(){

    }
}

export default TcManageIndentureController;