// LINT_TAG 899BA3883AE40C1435DFCE13A6C287F0BFF2A864ED57744E91EC156C7552E0E5
'use strict';
import $log from 'hlog';
import DepartmentController from '../department.controller'

class DepartmentQueryController extends DepartmentController {
    constructor(departmentQueryService, dataService, $state, departmentDomain, $stateParams, $q, $scope, $location, $timeout, departmentService) {
        super("departmentquery", departmentQueryService, dataService, $state, departmentDomain, $stateParams, $q, $scope)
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
                    this.scope.$emit("SET_WARNING_MESS",data.message);
                    angular.element('#warningMess').modal('show');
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
