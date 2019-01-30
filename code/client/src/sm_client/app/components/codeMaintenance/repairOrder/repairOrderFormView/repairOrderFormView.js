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