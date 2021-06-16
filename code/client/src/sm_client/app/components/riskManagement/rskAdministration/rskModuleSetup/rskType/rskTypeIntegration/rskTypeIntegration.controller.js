// LINT_TAG 5D5CBE9A02D7045601B75F33ABEDBAC508EC2222B537469DA707332FB88740C1
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller';

class RskTypeIntegrationController extends RskTypeController {
    constructor(rskTypeIntegrationService, dataService, $state, rskTypeDomain,  $q, $scope, $location, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeIntegration", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.rskTypeIntegrationService = rskTypeIntegrationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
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

export default RskTypeIntegrationController;