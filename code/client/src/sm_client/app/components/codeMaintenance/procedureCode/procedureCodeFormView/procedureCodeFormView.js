// LINT_TAG 38799FFA4D54D32FF59A0EF55D152FED396B6FFF5243EE1082CD13982C8B58FD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import procedureCodeFormViewComponent from './procedureCodeFormView.component';
import procedureCodeFormViewService from './procedureCodeFormView.svc';

let procedureCodeFormView = angular.module('procedureCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.procedurecode.procedurecodeformview', {
                url: '/procedurecodeformview',
                template: '<procedurecodeformview></procedurecodeformview>'
            });
    })
.directive('procedurecodeformview', procedureCodeFormViewComponent)
.factory('procedureCodeFormViewService', procedureCodeFormViewService.factory);

export default procedureCodeFormView;
