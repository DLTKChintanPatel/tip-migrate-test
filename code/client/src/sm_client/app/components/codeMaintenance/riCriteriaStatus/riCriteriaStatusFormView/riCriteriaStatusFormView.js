// LINT_TAG 856598F61387E995C45128B0B87D9D5129C1CA9AD038AA40944B1F0F08570B43
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riCriteriaStatusFormViewComponent from './riCriteriaStatusFormView.component';
import riCriteriaStatusFormViewService from './riCriteriaStatusFormView.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm'

let riCriteriaStatusFormView = angular.module('riCriteriaStatusFormView', [
    'ui.router','dx','ngSanitize','app.common',
    infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriastatus.ricriteriastatusformview', {
                url: '/ricriteriastatusformview',
                template: '<ricriteriastatusformview></ricriteriastatusformview>'
            });
    })
.directive('ricriteriastatusformview', riCriteriaStatusFormViewComponent)
.factory('riCriteriaStatusFormViewService', riCriteriaStatusFormViewService.factory);

export default riCriteriaStatusFormView;