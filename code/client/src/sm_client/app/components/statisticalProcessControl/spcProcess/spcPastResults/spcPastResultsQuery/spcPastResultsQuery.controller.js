// LINT_TAG DDC3CC5D011B66FD428451174C99911B43AA1128938003E164D3D069A0DDF16B
'use strict';
import $log from 'hlog';
import SpcPastResultsController from '../spcPastResults.controller'

class SpcPastResultsQueryController extends SpcPastResultsController {
    constructor(spcPastResultsQueryService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService) {
        super("spcPastResultsQuery", spcPastResultsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.spcPastResultsQueryService = spcPastResultsQueryService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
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
            RStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.spcPastResultsQueryService.getPastResultsList( params )
            .then( data => {
                $log.info( 'spcPastResultList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.gridData = data.pastResultList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.statisticalprocesscontrol.spcpastresults.spcpastresultslist');
                }
            } );
    }
}

export default SpcPastResultsQueryController;