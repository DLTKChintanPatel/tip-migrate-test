// LINT_TAG 297D2D85FD1104C1789A5AE7AED9BAEE29ACDB9244A9B06DE0036E84CB81A06D
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller'

class RskTypeIntegrationController extends RskTypeController {
    constructor(rskTypeIntegrationService, dataService, $state, rskTypeDomain,  $q, $scope, $location, $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeIntegration", rskTypeService, dataService, $state, rskTypeDomain, $q, $scope, $timeout, messageDialogBoxService)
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