// LINT_TAG EFEF1BD0650C0C1BB3A8C3B7E51AA777B0E48B15ABD053E5B67DC7E8DC4AB727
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