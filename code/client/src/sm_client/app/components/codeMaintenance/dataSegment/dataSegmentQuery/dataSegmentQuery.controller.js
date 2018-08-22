// LINT_TAG C555A418A8241F0D263F2F40A2CB468CA76E6B5EFA1ED59814FE16C75CE506FB
'use strict';
import $log from 'hlog';
import DataSegmentController from './../dataSegment.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class DataSegmentQueryController extends DataSegmentController {
    constructor(dataSegmentQueryService, dataService, $state, datasegmentdomain, $stateParams, $q, $scope, $location, $timeout, datasegmentservice) {
        super('dataSegmentQuery', dataService, datasegmentdomain, dataSegmentQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.dataSegmentQueryService = dataSegmentQueryService;
        this.dataSegmentService = datasegmentservice;
        this.parentScope = $scope.$parent.$parent.vm;
        super.activate();
        this.domain = datasegmentdomain;
        this.domain.clear();
        this.warningMessage = ""
        this.initializeVariables();
        let self1= this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
            self1.segmentTypeList = this.dataSegmentService.getSegmentTypeList(self1.vari[0]);
        });
    }

    initializeVariables(){
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.segmentName = "";
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
    }

    performQuery(){
        let params ={
            label: this.segmentName,
            elementType: this.segmentType? this.segmentType.id : "",
            businessUnit: this.userData.businessUnit
        };
        this.dataSegmentQueryService.findCustomElement(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#warningModal").modal("show");
            }
            else{
                if(data.customElements){
                    this.domain.dataSegmentGridData = data.customElements
                }
                else{
                    this.domain.dataSegmentGridData = []
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedDataSegment = {};
                this.$state.go("app.datasegment.datasegmentlist");
            }
        })
    }

    clear(){
        this.initializeVariables();
    }
  
}

export default DataSegmentQueryController;
