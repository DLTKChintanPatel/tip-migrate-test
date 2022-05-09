// LINT_TAG 65671C3C8524569B3B6E5B2ED71EE5F445E196DECD5A6213BDFCE219C135254D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import tmJobToSkillQueryComponent from './tmJobToSkillQuery.component';
import tmJobToSkillQueryService from './tmJobToSkillQuery.svc';

let tmJobToSkillQuery = angular.module('tmJobToSkillQuery', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmjobtoskill.tmjobtoskillquery', {
                url: '/tmjobtoskillquery',
                template: '<tmjobtoskillquery></tmjobtoskillquery>'
            });
    })
    .directive('tmjobtoskillquery', tmJobToSkillQueryComponent)
    .factory('tmJobToSkillQueryService', tmJobToSkillQueryService.factory);

export default tmJobToSkillQuery;
