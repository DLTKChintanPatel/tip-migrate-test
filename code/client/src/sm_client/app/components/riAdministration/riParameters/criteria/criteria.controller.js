// LINT_TAG BC5BDE99C86D4BD8EE4F956590A6DC395E3393EB9BF49278D4A00DA34E3E8A4
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
import { openPersonApprovalGroupModal } from "../../../common/reassigneeFindForm/reassigneeFindForm.controller";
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
        this.specGrpOrdOptions = [1, 2, 3, 4];
        this.commGrpOrdOptions = [1, 2, 3, 4];
        this.pgrpGrpOrdOptions = [1, 2, 3, 4];
        this.clauseGrpOrdOptions = [1, 2, 3, 4];
    }

    openPersonApprovalGroupModal(){
        openPersonApprovalGroupModal(this,'RI',true,false);
    }

    approvalGroupFindFormGridClickOK(data) {
        this.domain.currentSelectedRevision.approvalGroup = data.apprGrp;
    }

}

export default CriteriaController;
