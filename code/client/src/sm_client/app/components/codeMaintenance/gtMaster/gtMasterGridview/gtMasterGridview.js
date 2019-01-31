// LINT_TAG 23A8D62C9E4E702912EDA71B3F879A154A1CCBC4ED376E56CCE598BDC02705C1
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