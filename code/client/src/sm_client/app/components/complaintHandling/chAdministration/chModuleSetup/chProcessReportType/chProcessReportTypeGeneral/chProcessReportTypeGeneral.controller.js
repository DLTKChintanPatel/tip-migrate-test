// LINT_TAG DCE1F0D1AA8DA2A46B02645ECC6DFDEBCFBB102F0C5F965B6B2D954764DD4C31
'use strict';
import $log from 'hlog';
import ChProcessReportTypeController from '../chProcessReportType.controller'

class ChProcessReportTypeGeneralController extends ChProcessReportTypeController {
    constructor(chProcessReportTypeGeneralService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, chProcessReportTypeService, messageDialogBoxService) {
        super("chProcessReportTypeGeneral", chProcessReportTypeService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chProcessReportTypeGeneralService = chProcessReportTypeGeneralService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        let chRptTypeOrder = document.getElementById('chRptTypeOrder');
        chRptTypeOrder.onkeydown = this.preventNegative;
        let dfltLinesHeader = document.getElementById('dfltLinesHeader');
        dfltLinesHeader.onkeydown = this.preventNegative;
        let dfltLinesBody = document.getElementById('dfltLinesBody');
        dfltLinesBody.onkeydown = this.preventNegative;
        let dfltLinesFooter = document.getElementById('dfltLinesFooter');
        dfltLinesFooter.onkeydown = this.preventNegative;
    }

    preventNegative(e) {
        if(e.keyCode == 107 || e.keyCode == 109 || e.keyCode == 187 || e.keyCode == 189) 
        {
            return false;
        }
    }
}

export default ChProcessReportTypeGeneralController;