// LINT_TAG F7D4F751F0D56B50A68DBD1E73FC2F8CCC9B9C1D5495A1E792A0FF347C2B207
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import criteriaStatusFormViewComponent from './criteriaStatusFormView.component';
import criteriaStatusFormViewService from './criteriaStatusFormView.svc';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm'

let criteriaStatusFormView = angular.module('criteriaStatusFormView', [
    'ui.router','dx','ngSanitize','app.common',
    infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.criteriastatus.criteriastatusformview', {
                url: '/criteriastatusformview',
                template: '<criteriastatusformview></criteriastatusformview>'
            });
    })
.directive('criteriastatusformview', criteriaStatusFormViewComponent)
.factory('criteriaStatusFormViewService', criteriaStatusFormViewService.factory);

export default criteriaStatusFormView;