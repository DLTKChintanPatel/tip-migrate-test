// LINT_TAG 77EFA338B66C92E3A673E7746084E18F331F46BB6C413C358494D35CB3E0A13E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPriorityByPoLineNumberFormViewComponent from './riPriorityByPoLineNumberFormView.component';
import riPriorityByPoLineNumberFormViewService from './riPriorityByPoLineNumberFormView.svc';
import poNumberFindForm from '../../../../common/poNumberFindForm/poNumberFindForm';

let riPriorityByPoLineNumberFormView = angular.module('riPriorityByPoLineNumberFormView', [
	'ui.router','dx','ngSanitize','app.common',poNumberFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybypolinenumber.riprioritybypolinenumberformview', {
                url: '/riprioritybypolinenumberformview',
                template: '<riprioritybypolinenumberformview></riprioritybypolinenumberformview>'
            });
    })
.directive('riprioritybypolinenumberformview', riPriorityByPoLineNumberFormViewComponent)
.factory('riPriorityByPoLineNumberFormViewService', riPriorityByPoLineNumberFormViewService.factory);

export default riPriorityByPoLineNumberFormView;