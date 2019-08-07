// LINT_TAG 1435147230C8467148847675F4A73721A1D371B7DF822F77AAA3C3B79F093D0E
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller';

class CaPopUpController extends CaTypeController {
    constructor(caPopUpService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("caPopUp", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caPopUpService = caPopUpService;
        this.parentScope = $scope.$parent.$parent;
        this.identPopUps = [
            {
                "value": 0,
                "label": ""
            }
        ];
        this.dispPopUps = [
            {
                "value": 0,
                "label": ""
            },
            {
                "value": 81,
                "label": this.vari[0].CA_6M_POPUP
            }
        ];
        this.caCoPopUps = [
            {
                "value": 0,
                "label": ""
            },
            {
                "value": 81,
                "label": this.vari[0].CA_6M_POPUP
            }
        ];
        this.flwPopUps = [
            {
                "value": 0,
                "label": ""
            },
            {
                "value": 81,
                "label": this.vari[0].CA_6M_POPUP
            }
        ];
        let self = this;
    }
}

export default CaPopUpController;