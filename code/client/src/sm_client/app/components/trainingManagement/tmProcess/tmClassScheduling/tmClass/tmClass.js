// LINT_TAG 85E84E1C311B608F6BE7FFF5AA909D93443AB017069AD737652046072E198010
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmClassSchedulingComponent from './tmClass.component';
import tmClassService from './tmClass.svc';
// import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import skillLevelFindForm from '../../../../common/skillLevelFindForm/skillLevelFindForm';


let tmClass = angular.module('tmClass', [
    'ui.router','dx','ngSanitize','app.common', 'grid', 
    'skilllevelfindform'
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
