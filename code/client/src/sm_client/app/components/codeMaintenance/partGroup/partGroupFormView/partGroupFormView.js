// LINT_TAG 38636F21B0ED540C7FFCDD68C16E709C0F6CFEC553741CAD798440E98499E864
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
