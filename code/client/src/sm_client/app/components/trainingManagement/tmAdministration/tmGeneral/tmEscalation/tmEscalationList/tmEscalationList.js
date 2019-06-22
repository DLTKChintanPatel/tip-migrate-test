// LINT_TAG 45161809264557F5DEEC97322066B0E93DED7993D0D47B7AEEC68D27C4562353
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmEscalationListComponent from './tmEscalationList.component';
import tmEscalationListService from './tmEscalationList.svc';

let tmEscalationList = angular.module('tmEscalationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tmescalation.tmescalationlist', {
                url: '/tmescalationlist',
                template: '<tmescalationlist></tmescalationlist>'
            });
    })
.directive('tmescalationlist', tmEscalationListComponent)
.factory('tmEscalationListService', tmEscalationListService.factory);

export default tmEscalationList;