// LINT_TAG BFA0C529EDA6D3DEA1DEBBE06FC6AB09F9680169A621860DC203F5FE03B282EE

'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeListComponent from './fmeList.component';
import fmeListService from './fmeList.svc';
import queryBuilder from '../../common/queryBuilder/queryBuilder';

let fmeList = angular.module('fmelist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.advproductquality.fmelist', {
                "url":      '/fmelist',
                "template": '<fmelist></fmelist>',
                "params":   {
                    "data": null
                }
            });
    })
    .directive('fmelist', fmeListComponent)
    .factory('fmeListService', fmeListService.factory);

export default fmeList;
