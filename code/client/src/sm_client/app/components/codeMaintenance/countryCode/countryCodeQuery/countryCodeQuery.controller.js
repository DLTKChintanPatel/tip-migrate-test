// LINT_TAG CBBB62DFB4A1D5E3E4B9685366C1193CA0D873EC9580A73AC8309074A0B338FC
'use strict';
import $log from 'hlog';
import CountryCodeController from '../countryCode.controller'

class CountryCodeQueryController extends CountryCodeController {
    constructor(countryCodeQueryService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, $location, $timeout) {
        super("countryCodeQuery", countryCodeQueryService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.countryCodeQueryService = countryCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            active: true
        };
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            countryCode: this.domain.queryData.countryCode,
            countryName: this.domain.queryData.countryName,
            rstatus: this.domain.queryData.active == true ? "A" : "I"
        };
        this.countryCodeQueryService.getCountryCodeList( params )
            .then( data => {
                $log.info( 'countryCodeList: ', data );
                if ( data.message ) {
                    this.scope.$emit("SET_WARNING_MESS",data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData;
                    if(data.countryCodeList != null) {
                        modifiedData = data.countryCodeList.map(row => {
                            row.dateModifiedValue = this.dateToFrmtDateDetailed(row.dateModified);
                            return row;
                        });
                    }
                    
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.countrycode.countrycodelist');
                }
            } );
    }
}

export default CountryCodeQueryController;
