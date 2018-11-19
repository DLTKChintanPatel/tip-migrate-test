// LINT_TAG F8A9A57D0622C597A209470776BA1E3B31E42D8802703444F8011D725DC0F4AA
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';

class CriteriaController extends RiParametersController {
    constructor(criteriaService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("criteria", criteriaService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.criteriaService = criteriaService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {});
        this.checkBoxes = [
            'useDefIfnoCrit',
            'statusRequired',
            'requireSerialMeasurements',
            'ignoreCritCert',
            'activatePlanningCheck',
            'reqCritApproval',
            'reqApprovalDiff',
        ];
        this.autofillRcvrCritOptions = ['A', 'M', 'N'];
        this.reqResultTextOptions = ['N', 'M', 'P'];
        this.reqPassFailOptions = ['N', 'M', 'P'];
        this.alwPfEdAftMeasOptions = ['N', 'M', 'P'];
        this.useSupOrPnCertOptions = ['S', 'P', 'B'];
        this.dfltCritStatusOptions = ['COMP', 'FAIL', 'HOLD', 'INCOMP', 'SOURCE'];
        this.specGrpOrdOptions = ['1', '2', '3', '4'];
        this.commGrpOrdOptions = ['1', '2', '3', '4'];
        this.pgrpGrpOrdOptions = ['1', '2', '3', '4'];
        this.clauseGrpOrdOptions = ['1', '2', '3', '4'];
    }

}

export default CriteriaController;
