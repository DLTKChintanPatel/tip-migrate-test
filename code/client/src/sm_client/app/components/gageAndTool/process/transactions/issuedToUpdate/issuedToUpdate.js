// LINT_TAG 24D8E389DD16B97CD83FDF366EA1D4BF2864C3B4A5814BCDF15EEBC552374022
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import issuedToUpdateComponent from './issuedToUpdate.component';
import issuedToUpdateService from './issuedToUpdate.svc';
import loginIdFindFormModule from '../../../../common/loginIdFindForm/loginIdFindForm';
import assetNumberFindFormModule from '../../../../common/assetNumberFindForm/assetNumberFindForm';
import locationFindFormModule from '../../../../common/locationFindForm/locationFindForm';
import workCenterFindFormModule from '../../../../common/workCenterFind/workCenterFind';
import workOrderFindFormModule from '../../../../common/workOrderFindForm/workOrderFindForm';
import factoryFindFormModule from '../../../../common/factoryFindForm/factoryFindForm';
import messageDialogBox from "../../../../messageDialogBox/messageDialogBox";

let issuedToUpdate = angular.module('app.issuedToupdate', [
    'ui.router',
    'ui.bootstrap',
    assetNumberFindFormModule.name,
    loginIdFindFormModule.name,
    locationFindFormModule.name,
    workCenterFindFormModule.name,
    workOrderFindFormModule.name,
    factoryFindFormModule.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.issuedtoupdate', {
                'abstract': false,
                'url': '/issuedtoupdate',
                'template': '<issuedtoupdate></issuedtoupdate>'
            });
    })
    .directive('issuedtoupdate', issuedToUpdateComponent)
    .factory('issuedToUpdateService', issuedToUpdateService.factory);
export default issuedToUpdate;
