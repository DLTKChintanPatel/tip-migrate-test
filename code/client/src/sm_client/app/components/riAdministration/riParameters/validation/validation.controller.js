// LINT_TAG 122B7D48E6AE6726916806055F1EDBB79682DFAC3153AADCC9D954F0194B439F
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class ValidationController extends RiParametersController {
    constructor(validationService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("validation", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.validationService = validationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        this.validateOptions = ['O','L','V','N'];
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
    }

}

export default ValidationController;
