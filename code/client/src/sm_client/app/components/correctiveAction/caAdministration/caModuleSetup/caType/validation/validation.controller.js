// LINT_TAG 1D27882A17CF44B99F6E3F58567F8BC31537D11FB057D26D3C0C0C54411C1EB9
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'

class ValidationController extends CaTypeController {
    constructor(validationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("validation", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.validationService = validationService;
        this.parentScope = $scope.$parent.$parent;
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
        let self = this;
    }
}

export default ValidationController;
