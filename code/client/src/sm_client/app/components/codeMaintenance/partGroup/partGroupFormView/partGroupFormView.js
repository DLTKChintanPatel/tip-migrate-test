// LINT_TAG CD95E56F9AE14CCA97AED8F988502AC0D48EBCE948446DA9E08A76C14DE9BCA0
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
