// LINT_TAG 260C3C3C9CA5AEAC2A1CFFCEBFADBBBC0E9AE237BAF3508E3DB00034FF3F88F9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPriorityByPartNumberFormViewComponent from './riPriorityByPartNumberFormView.component';
import riPriorityByPartNumberFormViewService from './riPriorityByPartNumberFormView.svc';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';

let riPriorityByPartNumberFormView = angular.module('riPriorityByPartNumberFormView', [
    'ui.router','dx','ngSanitize','app.common',
    partNumberFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypartnumber.riprioritybypartnumberformview', {
                url: '/riprioritybypartnumberformview',
                template: '<riprioritybypartnumberformview></riprioritybypartnumberformview>'
            });
    })
.directive('riprioritybypartnumberformview', riPriorityByPartNumberFormViewComponent)
.factory('riPriorityByPartNumberFormViewService', riPriorityByPartNumberFormViewService.factory);

export default riPriorityByPartNumberFormView;