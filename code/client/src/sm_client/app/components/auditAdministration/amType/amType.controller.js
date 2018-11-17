// LINT_TAG 48C09A8E0A897D0361E5F70772AFE6F12EE641321C32C4B6174670D84E5F27EC
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class AmTypeController extends ComponentController {
    constructor(name, amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = amTypeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.amTypeService = amTypeService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

    }
}

export default AmTypeController;