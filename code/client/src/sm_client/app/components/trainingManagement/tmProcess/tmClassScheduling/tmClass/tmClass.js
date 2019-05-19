// LINT_TAG 48740E459A0FB673654E3EFC0F196691891823AE34F88D5C8C6DA3905D674B42
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmClassSchedulingComponent from './tmClass.component';
import tmClassService from './tmClass.svc';
import skillLevelFindForm from '../../../../common/skillLevelFindForm/skillLevelFindForm';
import courseTemplateFindForm from '../../../../common/courseTemplateFindForm/courseTemplateFindForm';
import personnelIdFindForm from '../../../../common/personnelIdFindForm/personnelIdFindForm';
import messageDialogboxService from '../../../../../components/messageDialogBox/messageDialogBox';

let tmClass = angular.module('tmClass', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    'skilllevelfindform', 'coursetemplatefindform', 'personnelidfindform',
    messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmclassscheduling.tmclass', {
                "url":      '/tmclass',
                "template": '<tmclass></tmclass>'
            });
    })
    .directive('tmclass', tmClassSchedulingComponent)
    .factory('tmClassService', tmClassService.factory);

export default tmClass;
