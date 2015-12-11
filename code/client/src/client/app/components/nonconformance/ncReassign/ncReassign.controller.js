'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcReassignController extends NonConformanceController{
    constructor(ncReassignService, dataService, $state, $q) {
        super('ncReassign',dataService, $state, $q);
        this.searchContent="person";
        this.currentlyAssignedTo=dataService.getUser().getLoginId();
        this.ncReassignService = ncReassignService;

        this.queryListTabActive=true;
        this.resultListTabActive=false;
    }

    onClickQueryOk() {
        $log.info('onClickQueryOk()');
        this.resultListTabActive=true;
    }

    onClickQueryCancel(){
        $log.info('onClickQueryCancel()');
        this.$state.go("app.nonconformance.ncclosure");
    }

    onClickResultListOk() {
        $log.info('onClickResultListOk()');
        this.$state.go("app.nonconformance.ncclosure");
    }

    onClickResultListCancel(){
        $log.info('onClickResultListCancel()');
        this.queryListTabActive=true;
    }

    onClickSearchOnPerson(){
        $log.info('onClickSearchOnPerson()');
        angular.element('#gridContainer').dxDataGrid(this.gridConfiguration);
    }

    onClickSearchOnGroup(){
        $log.info('onClickSearchOnGroup()');
        angular.element('#gridContainer').dxDataGrid(this.gridConfigApproval);
    }

}


export default NcReassignController;
