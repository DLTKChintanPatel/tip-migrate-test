// LINT_TAG 4E0ED324A43D4C5ED4137811A157BF52B272F681EC0D054E89BCD97BD38E3001
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
import { openPersonApprovalGroupModal } from "../../../common/reassigneeFindForm/reassigneeFindForm.controller";
class CriteriaController extends RiParametersController {
    constructor(criteriaService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("criteria", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.criteriaService = criteriaService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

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
        if (!this.objectIsEmpty(this.domain.operationStati)) {
            this.dfltCritStatusOptions = this.domain.operationStati.map(row => row.statusCode);
        }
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
