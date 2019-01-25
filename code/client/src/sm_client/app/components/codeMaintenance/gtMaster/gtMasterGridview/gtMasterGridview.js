// LINT_TAG 3BED0693C05770C0CA1C85B0E86A96857F0F1BFB6EB641D314420C42EA9AB712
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