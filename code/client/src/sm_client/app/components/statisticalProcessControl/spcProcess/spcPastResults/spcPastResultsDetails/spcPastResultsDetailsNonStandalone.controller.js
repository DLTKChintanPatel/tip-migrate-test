// LINT_TAG 810ED18D6F5877D09D3DF44889A751752C998FA5FE4D548C965C212BECC7C593
'use strict';
import $log from 'hlog';
import SpcPastResultsDetailsController from './spcPastResultsDetails.controller'

class SpcPastResultsDetailsNonStandaloneController extends SpcPastResultsDetailsController {
    constructor(spcPastResultsDetailsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService) {
        super(spcPastResultsDetailsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService);
    }
}

export default SpcPastResultsDetailsNonStandaloneController;