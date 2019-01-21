// LINT_TAG D057BA72BF1ED527377552A30F0E39FE474E58CFA926A81BEE9C548C79A1C492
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
