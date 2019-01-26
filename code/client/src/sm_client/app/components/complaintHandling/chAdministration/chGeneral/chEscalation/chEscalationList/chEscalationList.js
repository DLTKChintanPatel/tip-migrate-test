// LINT_TAG 46561E0382F3BC5FE2D31EFC2AFCB248F0BA161A1D3FB304D330F8F25990FE7C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import chEscalationListComponent from './chEscalationList.component';
import chEscalationListService from './chEscalationList.svc';

let chEscalationList = angular.module('chEscalationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chescalation.chescalationlist', {
                url: '/chescalationlist',
                template: '<chescalationlist></chescalationlist>'
            });
    })
.directive('chescalationlist', chEscalationListComponent)
.factory('chEscalationListService', chEscalationListService.factory);

export default chEscalationList;