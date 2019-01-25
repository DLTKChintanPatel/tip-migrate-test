// LINT_TAG EEFAE15DADC85615329B51FAA8DE0B30C5287B34293098A7152B146CB298211D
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