// LINT_TAG 6B723922A73E47F8FCA007DD318DC843FBCF98AADC24D4DB6BBCF557584799DF
'use strict';
import $log from 'hlog';
import DepartmentController from '../department.controller'

class DepartmentQueryController extends DepartmentController {
    constructor(departmentQueryService, dataService, $state, departmentDomain, $stateParams, $q, $scope, $location, $timeout, departmentService, messageDialogBoxService) {
        super("departmentquery", departmentQueryService, dataService, $state, departmentDomain, $stateParams, $q, $scope, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.departmentQueryService = departmentQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.departmentService = departmentService;
        this.domain = departmentDomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );

        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType
        }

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
        this.departmentQueryService.getDepartmentList( params )
            .then( data => {
                $log.info( 'departmentList: ', data );
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.departmentList.map(row => {
                        row.appliesToDmViewer = row.appliesToDmViewer == 'T' ? true: false;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.department.departmentlist');
                }
            } );
    }

}

export default DepartmentQueryController;
