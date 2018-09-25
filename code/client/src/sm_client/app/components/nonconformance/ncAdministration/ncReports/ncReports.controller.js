// LINT_TAG E1612C823FD3F7E67EE434D9A20C366A75104D8EA21EB41C746696A15F0CCE13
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