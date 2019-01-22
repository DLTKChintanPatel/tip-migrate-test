// LINT_TAG 6152FDFB45F1D3C52A111676D5ACBA63D641DA80A06C7F89DAE5FC4243F9C996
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