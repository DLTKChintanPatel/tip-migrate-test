// LINT_TAG 282E9D97E1A88893D87F440BD526B0804E14BD6EB650EDB664E89CE1C644BC9E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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