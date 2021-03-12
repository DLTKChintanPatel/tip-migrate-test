// LINT_TAG DD842E73FE97721A2B6108DC9630D28E5F8296179191E533BF9700B5D16EF13F
'use strict';

import FmeTypeController from '../fmeType.controller';

class FmeTypeActivationController extends FmeTypeController {
    constructor(fmeTypeActivationService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeActivation", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeTypeActivationService = fmeTypeActivationService;

        this.nmpOptions = [
            {
                "id":   'N',
                "name": this.vari[0].NMP_NO_MESSAGE
            }, {
                "id":   'M',
                "name": this.vari[0].NMP_MESSAGE
            }, {
                "id":   'P',
                "name": this.vari[0].NMP_PREVENT
            }
        ];
    }

    validateSpecifiedRpn () {
        if (!this.domain.currentSelectedRecord.specifiedRpn) {
            this.domain.currentSelectedRecord.specifiedRpn = 0;
        }
    }
}

export default FmeTypeActivationController;
