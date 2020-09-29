// LINT_TAG 643A76294A89F7A406DEA5080F288759E0E018EF7D0D94C280359CCD860F1524
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import tmSkillLevelByPersonnelService from './tmSkillLevelByPersonnel.svc';
import tmSkillLevelByPersonnelComponent from './tmSkillLevelByPersonnel.component';

let tmSkillLevelByPersonnel = angular.module('skilllevelbypersonnel', [
    'ui.router',
    'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmreports.skilllevelbypersonnel', {
                "url":      '/skilllevelbypersonnel',
                'template': '<skilllevelbypersonnel></skilllevelbypersonnel>'
            });
    })
    .directive('skilllevelbypersonnel', tmSkillLevelByPersonnelComponent)
    .factory('tmSkillLevelByPersonnelService', tmSkillLevelByPersonnelService.factory);

export default tmSkillLevelByPersonnel;
