// LINT_TAG 40D80C11BD86C5D17481BA5EE9E35BA3B29605D7CFF19F31922A6DC19E50D23
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class CodeUsageController extends RiParametersController {
    constructor(codeUsageService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("codeUsage", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.codeUsageService = codeUsageService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;
        this.frcDefectCodeFailCritOptions = [ {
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

export default CodeUsageController;
