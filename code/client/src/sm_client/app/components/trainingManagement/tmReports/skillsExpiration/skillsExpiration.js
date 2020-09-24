// LINT_TAG 40CE9598C8235C2AEE3A499B1D7B2640B0D7B09772E40947E2E41EA41CDC4267
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import skillsExpirationService from './skillsExpiration.svc';
import skillsExpirationComponent from './skillsExpiration.component';

let skillsExpiration = angular.module('skillsexpiration', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmreports.skillsexpiration', {
                "url":      '/skillsexpiration',
                'template': '<skillsexpiration></skillsexpiration>'
            });
    })
    .directive('skillsexpiration', skillsExpirationComponent)
    .factory('skillsExpirationService', skillsExpirationService.factory);

export default skillsExpiration;
