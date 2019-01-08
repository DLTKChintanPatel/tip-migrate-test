// LINT_TAG D8EE3C5F523460751C1C15347716F83984FD1DCE6338B5DB1882A67398000BD0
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