// LINT_TAG 170689762253B8330B848593D761B560666D9DB0AF676166026836B1D628ABD4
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
            },
            {
                "value": 78,
                "label": this.vari[0].SUPPLIER_RECOVERY_POPUP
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
            },
            {
                "value": 78,
                "label": this.vari[0].SUPPLIER_RECOVERY_POPUP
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