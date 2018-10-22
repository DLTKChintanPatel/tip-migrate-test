// LINT_TAG E8DAD2258D26BCFD3B0F65BDDFD8BAEDBCABCA921C316C3A1A99DB6DA6CDD58
'use strict';
import $log from 'hlog';
import PartGroupController from '../partGroup.controller';
import { openClauseCodeFindForm } from '../../../common/clauseCodeFindForm/clauseCodeFindForm.controller';

class PartGroupQueryController extends PartGroupController {
    constructor(partGroupQueryService, dataService, $state, partgroupdomain, $stateParams, $q, $scope, $compile, $location, $timeout, partgroupservice) {
        super(partGroupQueryService, dataService, $state, partgroupdomain, $stateParams, $q, $scope, $compile);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.partGroupQueryService = partGroupQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.partGroupService = partgroupservice;
        this.domain = partgroupdomain;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );

    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            partGroup: this.domain.queryData.partGroup ? this.domain.queryData.partGroup : null,
            partGroupDesc: this.domain.queryData.partGroupDesc ? this.domain.queryData.partGroupDesc : null,
            clauseCode: this.domain.queryData.clauseCode ? this.domain.queryData.clauseCode : null,
            RStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
        };
        this.listPartGroups( params )
            .then( data => {
                $log.info( 'listPartGroups: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessPartGroupQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.commCodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listPartGroups( params ) {
        return this.dataService.listPartGroups(params).then(result => result.data);
    }

    openClauseCodeForm(){
        angular.element("#clauseCodeQuery").modal("show")
        openClauseCodeFindForm(this);
    }

    clauseCodeFindFormGridClickOK(selectedRow){
        angular.element('#clauseCodeQuery').modal('hide');
        if(selectedRow && selectedRow[0].clauseCode){
            this.domain.queryData.clauseCode = selectedRow[0].clauseCode;
        }
    }
}

export default PartGroupQueryController;
