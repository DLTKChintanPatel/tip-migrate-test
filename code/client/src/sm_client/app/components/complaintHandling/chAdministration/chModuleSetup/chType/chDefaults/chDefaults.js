// LINT_TAG B18E06007129604A2DB87CF54B7D1CE641B879998BD0D7B6A2564885A802BF12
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