// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
// import { Logger } from "tslog";
import CountryCodeController from '../countryCode.controller'

class CountryCodeQueryController extends CountryCodeController {
    location: any;
    countryCodeQueryService: any;
    parentScope: any;
    constructor(countryCodeQueryService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("countryCodeQuery", countryCodeQueryService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.countryCodeQueryService = countryCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;
        // log = new Logger();

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );
    } 

    clearQuery(){

        // log.info( 'clearQuery' );
        this.domain.queryData = {
            active: true,
            countryName: null,
            countryCode: null
        };
    }

    queryData(){
        // log.info( 'queryData' );
        let params = {
            countryCode: this.domain.queryData.countryCode,
            countryName: this.domain.queryData.countryName,
            rstatus: this.domain.queryData.active == true ? "A" : "I"
        };
        this.countryCodeQueryService.getCountryCodeList( params )
            .then( data => {
                // log.info( 'countryCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
