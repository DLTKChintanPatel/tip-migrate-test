// LINT_TAG 36CE60152B70E0FB3199E5826717CB3D5558ACC8E220ADD067AD40617C3EB80
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPriorityByProjectQueryComponent from './riPriorityByProjectQuery.component';
import riPriorityByProjectQueryService from './riPriorityByProjectQuery.svc';
import projectFindForm from '../../../../common/projectFindForm/projectFindForm';

let riPriorityByProjectQuery = angular.module('riPriorityByProjectQuery', [
    'ui.router','dx','ngSanitize','app.common',
    projectFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybyproject.riprioritybyprojectquery', {
                url: '/riprioritybyprojectquery',
                template: '<riprioritybyprojectquery></riprioritybyprojectquery>'
            });
    })
.directive('riprioritybyprojectquery', riPriorityByProjectQueryComponent)
.factory('riPriorityByProjectQueryService', riPriorityByProjectQueryService.factory);

export default riPriorityByProjectQuery;