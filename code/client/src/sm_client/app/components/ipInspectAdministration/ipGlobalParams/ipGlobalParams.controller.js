// LINT_TAG D5E60C42D172929984A7CF033E0B1D4DF1D522ECBC8F124E837CF27A18B94C07
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class IpGlobalParamsController extends ComponentController {
    constructor ( name, dataService, ipglobalparamsdomain, ipglobalparamsservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = ipglobalparamsdomain;
        this.Scope = $scope.vm;
        this.critCodeScope = $scope;
        this.$state = $state;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.ipGlobalParamsService = ipglobalparamsservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        // this.getRiSetup();
        // this.gridCanEdit = false
        // this.isCritCreated = false
        this.getAqlSampleListByPlanCode();
    }

    getAqlSampleListByPlanCode () {
        var deferred = this.$q.defer();
        if ( this.domain.selectedListRow && this.domain.selectedListRow.sampMthdDflt && this.domain.selectedListRow.businessUnit ) {
            let params = {
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "planCode":     this.domain.selectedListRow.sampMthdDflt
            };
            this.dataService.getAqlSampleList( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#riCommonCriteriaDetailWarningModal" ).modal( "show" );
                    deferred.reject();
                } else {
                    this.domain.aqlArrayList = [];
                    this.domain.aqlArrayList =  data.data.aqlSampleList;
                    deferred.resolve();
                }
            } );
        }
        return deferred.promise;
    }


}

export default IpGlobalParamsController;
