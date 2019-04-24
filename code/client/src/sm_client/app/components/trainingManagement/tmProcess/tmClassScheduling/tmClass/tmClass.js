// LINT_TAG 85E84E1C311B608F6BE7FFF5AA909D93443AB017069AD737652046072E198010
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmClassSchedulingComponent from './tmClass.component';
import tmClassService from './tmClass.svc';
import skillLevelFindForm from '../../../../common/skillLevelFindForm/skillLevelFindForm';
import courseTemplateFindForm from '../../../../common/courseTemplateFindForm/courseTemplateFindForm';
import personnelIdFindForm from '../../../../common/personnelIdFindForm/personnelIdFindForm';


let tmClass = angular.module('tmClass', [
    'ui.router','dx','ngSanitize','app.common', 'grid', 
    'skilllevelfindform','coursetemplatefindform','personnelidfindform'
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
