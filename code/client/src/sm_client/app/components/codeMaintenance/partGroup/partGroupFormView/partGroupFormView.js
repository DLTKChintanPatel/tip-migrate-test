// LINT_TAG D7434935CA612ADCD13ACABEEB5FBFF0B499C3411030B623DDCF69765CAE05A2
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
