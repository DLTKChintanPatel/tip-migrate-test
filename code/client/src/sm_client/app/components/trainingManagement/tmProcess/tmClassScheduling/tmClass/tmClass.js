// LINT_TAG BD1CED95894D2AB03A78E1DCDDF3EAAB3822664BE01986191115471B7F01A35E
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
