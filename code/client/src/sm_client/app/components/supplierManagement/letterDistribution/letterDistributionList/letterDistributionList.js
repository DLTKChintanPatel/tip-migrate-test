// LINT_TAG 4CE7A3CF2E2697663D7055BFE268503001B9974A24BA684AC7172DD4F7AF04F6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import letterDistributionListComponent from './letterDistributionList.component';
import letterDistributionListService from './letterDistributionList.svc';

let letterDistributionList = angular.module('letterDistributionList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermanagement.letterdistribution.letterdistributionlist', {
                "url":      '/letterdistributionlist',
                "template": '<letterdistributionlist></letterdistributionlist>'
            });
    })
    .directive('letterdistributionlist', letterDistributionListComponent)
    .factory('letterDistributionListService', letterDistributionListService.factory);

export default letterDistributionList;