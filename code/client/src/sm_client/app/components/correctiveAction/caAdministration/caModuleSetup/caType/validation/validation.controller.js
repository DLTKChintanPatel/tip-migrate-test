// LINT_TAG 2A4F3C4A371A312F3148B015F02FD7D4FB0F43301B9F50962F20919705EDA24A
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller';

class ValidationController extends CaTypeController {
    constructor(validationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("validation", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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
