// LINT_TAG 66C3703928F5B35F708955795E3EBEDA510E24EDE150DEB8457E50D098C6A53A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmJobToSkillListComponent from './tmJobToSkillList.component';
import tmJobToSkillListService from './tmJobToSkillList.svc';

let tmJobToSkillList = angular.module('tmJobToSkillList', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmjobtoskill.tmjobtoskilllist', {
                url: '/tmjobtoskilllist',
                template: '<tmjobtoskilllist></tmjobtoskilllist>'
            });
    })
    .directive('tmjobtoskilllist', tmJobToSkillListComponent)
    .factory('tmJobToSkillListService', tmJobToSkillListService.factory);

export default tmJobToSkillList;
