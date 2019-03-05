// LINT_TAG AE8808B353B138ABA3A9FEC03712B90245BA7E90C9B02C5B9C3A86BA9F9AF295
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

let issuedToUpdate = angular.module('app.issuedToupdate', [
    'ui.router',
    'ui.bootstrap',
    assetNumberFindFormModule.name,
    loginIdFindFormModule.name,
    locationFindFormModule.name,
    workCenterFindFormModule.name,
    workOrderFindFormModule.name,
    factoryFindFormModule.name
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
