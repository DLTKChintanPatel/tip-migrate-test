// LINT_TAG 826148611D9330191F647D21D608B7CA9DB00CB5250F8D30943BBDAB497750E8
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