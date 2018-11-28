// LINT_TAG 7490CF9D9DA6E477FAEA126F117626D911A12ED700925FAC5A3DBCD9EADF4DEA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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