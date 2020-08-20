// LINT_TAG D541954FEF3FE4C2A154AE8C5A51621F69549A65C5111DEC76006FD4C7551D
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class CodeUsageController extends RiParametersController {
    constructor(codeUsageService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("codeUsage", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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

    defaultShortValueUsed () {
        if (this.domain.currentSelectedRevision.allowAutoGenTraceCode == 'T' && this.domain.currentSelectedRevision.traceCodeMethod == 'S' && !this.domain.currentSelectedRevision.lastShortValueUsed) {
            this.domain.currentSelectedRevision.lastShortValueUsed = 'AAAAA';
        }
    }
}

export default CodeUsageController;
