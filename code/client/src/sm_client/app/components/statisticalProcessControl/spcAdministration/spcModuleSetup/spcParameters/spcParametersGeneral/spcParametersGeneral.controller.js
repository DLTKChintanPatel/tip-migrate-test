// LINT_TAG 64FFE698741EA97C43ECC2677DF59252A34A5322152A0DB59AA61F492D1331B5
'use strict';
import $log from 'hlog';
import SpcParametersController from '../spcParameters.controller';

class SpcParametersGeneralController extends SpcParametersController {
    constructor(spcParametersGeneralService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $location, $timeout, spcParametersService, messageDialogBoxService) {
        super("spcParametersGeneral", spcParametersService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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