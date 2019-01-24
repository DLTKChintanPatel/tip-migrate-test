// LINT_TAG 7CCE6E9BC601AB9F56926CF11F299026E4734D568F38A90FD8CDB57BA16A5F98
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