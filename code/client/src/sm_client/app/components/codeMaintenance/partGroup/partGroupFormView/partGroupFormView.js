// LINT_TAG 147F6C1108DC923614414B070AE2CE2ABF2FE8858780E723FB293E8709CEBE72
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import partGroupFormViewComponent from './partGroupFormView.component';
import partGroupFormViewService from './partGroupFormView.svc';

let partGroupFormView = angular.module('partGroupFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partgroup.partgroupformview', {
                url: '/partgroupformview',
                template: '<partgroupformview></partgroupformview>'
            });
    })
.directive('partgroupformview', partGroupFormViewComponent)
.factory('partGroupFormViewService', partGroupFormViewService.factory);

export default partGroupFormView;
