// LINT_TAG 9A421362B032B552E869F2740D181432211FCB9B65B0D23A96C64096F29C1607
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterGridViewComponent from './gtMasterGridView.component';
import gtMasterGridViewService from './gtMasterGridview.svc';
import queryBuilder from "../../../common/queryBuilder/queryBuilder";

let gtMasterGridView = angular.module('gtMasterGridView', [
	'ui.router','dx','ngSanitize','app.common', 'grid', queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmastergridview', {
                url: '/gtmastergridview',
                template: '<gtmastergridview></gtmastergridview>'
            });
    })
.directive('gtmastergridview', gtMasterGridViewComponent)
.factory('gtMasterGridViewService', gtMasterGridViewService.factory);

export default gtMasterGridView;