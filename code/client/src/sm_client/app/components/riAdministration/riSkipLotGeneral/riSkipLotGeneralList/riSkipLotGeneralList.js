// LINT_TAG 1EF7ED253E813762DF2CEEDA812118A660883B00FDE8AF5517FBD8F22B6FD898
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riSkipLotGeneralListComponent from './riSkipLotGeneralList.component';
import riSkipLotGeneralListService from './riSkipLotGeneralList.svc';

let riSkipLotGeneralList = angular.module('riSkipLotGeneralList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riskiplotgeneral.riskiplotgenerallist', {
                url: '/riskiplotgenerallist',
                template: '<riskiplotgenerallist></riskiplotgenerallist>'
            });
    })
.directive('riskiplotgenerallist', riSkipLotGeneralListComponent)
.factory('riSkipLotGeneralListService', riSkipLotGeneralListService.factory);

export default riSkipLotGeneralList;
