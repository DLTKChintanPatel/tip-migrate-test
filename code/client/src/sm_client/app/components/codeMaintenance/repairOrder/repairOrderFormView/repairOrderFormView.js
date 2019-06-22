// LINT_TAG 804AD16EA9E11155257FEBFB0F5D5341731C4D172A0BDD31DFDF1677446C9DEF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import repairOrderFormViewComponent from './repairOrderFormView.component';
import repairOrderFormViewService from './repairOrderFormView.svc';

let repairOrderFormView = angular.module('repairOrderFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repairorder.repairorderformview', {
                url: '/repairorderformview',
                template: '<repairorderformview></repairorderformview>'
            });
    })
.directive('repairorderformview', repairOrderFormViewComponent)
.factory('repairOrderFormViewService', repairOrderFormViewService.factory);

export default repairOrderFormView;