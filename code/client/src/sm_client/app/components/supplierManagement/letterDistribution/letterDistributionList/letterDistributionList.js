// LINT_TAG AFC4AA6397A627AF3B0700BEACC5C3ED7BF55B10B9470DC3EF7E822A8BEF9A01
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