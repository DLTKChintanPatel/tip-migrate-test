// LINT_TAG 22A3CAFE229B855DA23D9E903308292F1F453D2E43687FED057EBE357FCF1D24
'use strict';
import $log from 'hlog';
import ViewDpmResultsController from '../viewDpmResults.controller';

class ViewDpmResultsFormViewController extends ViewDpmResultsController {
    constructor(viewDpmResultsFormViewService, dataService, $state, viewdpmresultsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('viewDpmResultsFormView', dataService, viewdpmresultsdomain, viewDpmResultsFormViewService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = viewdpmresultsdomain;
        this.viewDpmResultsFormViewService = viewDpmResultsFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("viewDpmResultsFormView tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        }, this);

        $scope.$on( 'RECORD_CHANGED', () => {
            $log.info("viewDpmResultsFormView tip:logout");
            if (self.domain.selectedListRow) {
                self.domain.selectedListRow.calcDateString = self.domain.selectedListRow ? self.dateToFrmtDateDetailed(self.domain.selectedListRow.calcDate) : "";
            }
        });

        if (this.domain.selectedListRow) {
            this.domain.selectedListRow.calcDateString = this.domain.selectedListRow ? this.dateToFrmtDateDetailed(this.domain.selectedListRow.calcDate) : "";
        }
    }
}

export default ViewDpmResultsFormViewController;
