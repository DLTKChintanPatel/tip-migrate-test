// LINT_TAG D815AC757BFE98B5817D0E81A8127C15BD3365A0F92260A594CB593BCBFDDA0A
'use strict';

import ComponentController from '../../components.controller';

class TmReportsController extends ComponentController {
    constructor(name, dataService, tmreportsdomain, tmreportsservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = tmreportsdomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        let self = this;
        $scope.$on('tip:logout', () => {
            $log.info("tmreports tip:logout");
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

    downloadReport(result) {
        let contentDispositionHeader = result.headers('Content-Disposition');
        let fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
        let file = new Blob([ result.data ], { "type": 'octet/stream' });
        let dllink = document.createElement('a');
        dllink.href = window.URL.createObjectURL(file);
        dllink.setAttribute("download", fileName);
        document.body.appendChild(dllink);
        dllink.click();
        document.body.removeChild(dllink);
    }
}

export default TmReportsController;
