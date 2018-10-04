// LINT_TAG 460C13120A5E15CC1777796C94E35D6FD94FC4D5A890E8F32CC619EADFD849C5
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
            deptCode: this.domain.queryData.departmentCode,
            deptNumber: this.domain.queryData.departmentNumber,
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
