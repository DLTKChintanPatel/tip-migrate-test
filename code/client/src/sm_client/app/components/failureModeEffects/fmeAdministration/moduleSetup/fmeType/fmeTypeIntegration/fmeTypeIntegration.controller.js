// LINT_TAG 2DF484B8E6049C4472058F6CEE04A24F1BE9E5A46DC977160D11372507618A77
'use strict';

import FmeTypeController from '../fmeType.controller';

class FmeTypeIntegrationController extends FmeTypeController {
    constructor(fmeTypeIntegrationService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, fmeTypeService, messageDialogBoxService) {
        super("fmeTypeIntegration", fmeTypeService, dataService, $state, fmeTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.fmeTypeIntegrationService = fmeTypeIntegrationService;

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
}

export default FmeTypeIntegrationController;
