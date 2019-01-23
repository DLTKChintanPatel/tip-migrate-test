// LINT_TAG 6F14CB95F2692F229517CD353D906079245CC77FAE75F35B5A6D9569D87243E7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmClassSchedulingComponent from './tmClass.component';
import tmClassService from './tmClass.svc';
// import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let tmClass = angular.module('tmClass', [
    'ui.router','dx','ngSanitize','app.common', 'grid', 
    // loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmclassscheduling.tmclass', {
                url: '/tmclass',
                template: '<tmclass></tmclass>'
            });
    })
.directive('tmclass', tmClassSchedulingComponent)
.factory('tmClassService', tmClassService.factory);

export default tmClass;
