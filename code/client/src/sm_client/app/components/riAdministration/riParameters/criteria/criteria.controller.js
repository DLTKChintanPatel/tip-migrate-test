// LINT_TAG D62EE4F4AF11AE17EA3B9471CC1408CE875CF94252687626C12E582FF2334DB8
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
import { openPersonApprovalGroupModal } from "../../../common/reassigneeFindForm/reassigneeFindForm.controller";
class CriteriaController extends RiParametersController {
    constructor(criteriaService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("criteria", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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
        this.autofillRcvrCritOptions = [
            { "option": 'A', "label": this.vari[0].AMN_ALWAYS },
            { "option": 'M', "label": this.vari[0].AMN_MESSAGE },
            { "option": 'N', "label": this.vari[0].AMN_NO }
        ];
        this.reqResultTextOptions = [
            { "option": 'N', "label": this.vari[0].NMP_NO_VALIDATION },
            { "option": 'M', "label": this.vari[0].NMP_MESSAGE },
            { "option": 'P', "label": this.vari[0].NMP_PREVENT }
        ];
        this.reqPassFailOptions = [
            { "option": 'N', "label": this.vari[0].NMP_NO_VALIDATION },
            { "option": 'M', "label": this.vari[0].NMP_MESSAGE },
            { "option": 'P', "label": this.vari[0].NMP_PREVENT }
        ];
        this.alwPfEdAftMeasOptions = [
            { "option": 'N', "label": this.vari[0].NMP_NO_VALIDATION },
            { "option": 'M', "label": this.vari[0].NMP_MESSAGE },
            { "option": 'P', "label": this.vari[0].NMP_PREVENT }
        ];
        this.useSupOrPnCertOptions = [
            { "option": 'S', "label": this.vari[0].SPB_SUPPLIER },
            { "option": 'P', "label": this.vari[0].SPB_PART_NUMBER },
            { "option": 'B', "label": this.vari[0].SPB_BOTH }
        ];
        if (!this.objectIsEmpty(this.domain.operationStati)) {
            this.dfltCritStatusOptions = this.domain.operationStati.map(status => {
                return {
                    "label":  status.statusCode + ' - ' + status.statusCodeDesc,
                    "status": status.statusCode
                };
            });
            this.dfltCritStatusOptions.sort((a, b) => (a.label > b.label) ? 1 : -1);
        }
        this.specGrpOrdOptions = [ 1, 2, 3, 4 ];
        this.commGrpOrdOptions = [ 1, 2, 3, 4 ];
        this.pgrpGrpOrdOptions = [ 1, 2, 3, 4 ];
        this.clauseGrpOrdOptions = [ 1, 2, 3, 4 ];
    }

    openPersonApprovalGroupModal () {
        openPersonApprovalGroupModal(this, 'RI', true, false);
    }

    approvalGroupFindFormGridClickOK(data) {
        if (data) {
            this.domain.currentSelectedRevision.approvalGroup = data.apprGrp;
            this.valueChanged();
        }
    }
}

export default CriteriaController;
