// LINT_TAG 72631B557B7EEEF3C681F367CA1652B0DD165CBCDB293EDAE20FB0104534CDB2
'use strict';
import $log from 'hlog';
import SpcParametersController from '../spcParameters.controller'

class SpcParametersGeneralController extends SpcParametersController {
    constructor(spcParametersGeneralService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $location, $timeout, spcParametersService, messageDialogBoxService) {
        super("spcParametersGeneral", spcParametersService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.spcParametersGeneralService = spcParametersGeneralService;
        this.parentScope = $scope.$parent.$parent;
        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE 
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE 
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
        let self = this;
    }
}

export default SpcParametersGeneralController;