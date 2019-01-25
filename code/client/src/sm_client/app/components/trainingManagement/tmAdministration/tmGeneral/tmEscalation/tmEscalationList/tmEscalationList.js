// LINT_TAG BC5BE842E87947D97D82EB2925B0E5D2CB387170C3D458738AADD7F3482C9B8C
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