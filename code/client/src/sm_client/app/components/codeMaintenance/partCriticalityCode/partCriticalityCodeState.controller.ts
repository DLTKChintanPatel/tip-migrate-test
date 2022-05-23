// LINT_TAG 4AD01EF04DA39EA73BC81E08D9A5483C691E6814089914D590064C8148990544
'use strict';
import PartCriticalityCodeController from './partCriticalityCode.controller'

import MessageDialogBox from '../../messageDialogBox/messageDialogBox'

class PartCriticalityCodeStateController extends PartCriticalityCodeController {
    scope: any;
    partCriticalityCodeService: any;
    partCriticalityCodeDomain: any;
    messageDialogBoxService: any;
    constructor(dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $location, $timeout, partCriticalityCodeService, messageDialogBoxService) {
        super('partCriticalityCode', partCriticalityCodeService, dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default PartCriticalityCodeStateController;