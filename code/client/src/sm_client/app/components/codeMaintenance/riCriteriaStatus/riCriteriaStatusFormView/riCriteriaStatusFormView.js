// LINT_TAG AC590675259A59EFA8C61A0FD2CE79230D7D43AD0E7422D2C977491CCA650A9A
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