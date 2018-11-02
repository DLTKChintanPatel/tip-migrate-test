// LINT_TAG FC6C0D170983772EA210DB0A42D3F0FAC3167424B0923AFB2BDBBC2CAE42EE8D
'use strict';
import $log from 'hlog';
import PartGroupController from '../partGroup.controller';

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
                    this.domain.originalGridData = data.partGroupList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listPartGroups( params ) {
        return this.dataService.listPartGroups(params).then(result => result.data);
    }
}

export default PartGroupQueryController;
