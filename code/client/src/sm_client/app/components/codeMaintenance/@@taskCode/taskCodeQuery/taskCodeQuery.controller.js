// LINT_TAG 4AD5151E1C64B4F0EAB8317B9A269F0BC4D574B710CBF72AAB607C8173A9CC05
'use strict';
import $log from 'hlog';
import TaskCodeController from '../taskCode.controller'

class TaskCodeQueryController extends TaskCodeController {
    constructor(taskCodeQueryService, dataService, $state, taskCodeDomain, $stateParams, $q, $scope, $location, $timeout, taskCodeService, messageDialogBoxService) {
        super("taskcodequery", taskCodeQueryService, dataService, $state, taskCodeDomain, $stateParams, $q, $scope, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.taskCodeQueryService = taskCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.taskCodeService = taskCodeService;
        this.domain = taskCodeDomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );

    }

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {};
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            deptCode: this.domain.queryData.deptCode,
            deptNumber: this.domain.queryData.deptNumber,
            deptName: this.domain.queryData.deptName,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.includeChild
        };
        this.taskCodeQueryService.getTaskCodeList( params )
            .then( data => {
                $log.info( 'taskCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.taskCodeList.map(row => {
                        row.appliesToDmViewer = row.appliesToDmViewer == 'T' ? true: false;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.taskCode.taskCodelist');
                }
            } );
    }

}

export default TaskCodeQueryController;
