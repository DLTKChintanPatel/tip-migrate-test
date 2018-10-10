// LINT_TAG 47C47B07BD78F70DBD7F0921BFBC8EA72983E8E035F8CCD865AADF2437E0B335
'use strict';
import ComponentController from '../../../components.controller';

class NcReportsController extends ComponentController {
    constructor(name, dataService, ncreportsdomain, ncreportsservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = ncreportsdomain;
        this.ncreportsservice = ncreportsservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("ncreports tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

}
export default NcReportsController;