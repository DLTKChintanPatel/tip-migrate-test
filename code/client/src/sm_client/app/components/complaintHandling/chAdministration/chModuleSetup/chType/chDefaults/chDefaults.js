// LINT_TAG 44EBC1263831A7D54E6524F533966781C44ABAF0C77AED721C4DB8BEC4CB91AB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chDefaultsComponent from './chDefaults.component';
import chDefaultsService from './chDefaults.svc';
import openManufacturerFindForm from '../../../../../common/manufacturerFindForm/manufacturerFindForm';

let chDefaults = angular.module('chDefaults', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', openManufacturerFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chdefaults', {
                "url":      '/chdefaults',
                "template": '<chdefaults></chdefaults>'
            });
    })
    .directive('chdefaults', chDefaultsComponent)
    .factory('chDefaultsService', chDefaultsService.factory);

export default chDefaults;