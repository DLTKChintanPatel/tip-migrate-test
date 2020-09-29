// LINT_TAG 40CE9598C8235C2AEE3A499B1D7B2640B0D7B09772E40947E2E41EA41CDC4267
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import tmSkillsExpirationService from './tmSkillsExpiration.svc';
import tmSkillsExpirationComponent from './tmSkillsExpiration.component';

let tmSkillsExpiration = angular.module('skillsexpiration', [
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
    .directive('skillsexpiration', tmSkillsExpirationComponent)
    .factory('skillsExpirationService', tmSkillsExpirationService.factory);

export default tmSkillsExpiration;
