// LINT_TAG 7F2D17FFE7498D26B2AB591DE25C3AD790FEEB56A44C0AD9306F67E9215DAA68
'use strict';

import FmeTypeController from '../fmeType.controller';

class FmeTypeValidationController extends FmeTypeController {
    constructor(fmeTypeValidationService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeValidation", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeTypeValidationService = fmeTypeValidationService;

        this.validationTypes = [ {
            "id":   'O',
            "name": this.vari[0].O_TO_TURN_VALIDATIONS_OFF
        }, {
            "id":   'L',
            "name": this.vari[0].L_TO_TURN_LOOKUPS_ON
        }, {
            "id":   'V',
            "name": this.vari[0].V_TO_TURN_VALIDATIONS_ON
        }, {
            "id":   'N',
            "name": this.vari[0].N_TO_TURN_VALIDATIONS_ON_THAT_ALLOW_NULL_VALUES
        } ];
    }
}

export default FmeTypeValidationController;
