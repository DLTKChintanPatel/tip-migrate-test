// LINT_TAG 68BC2DA34AB1DD0329FAAA4E1A4D26139691002245D75424230FB0A1C39F6DC3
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
