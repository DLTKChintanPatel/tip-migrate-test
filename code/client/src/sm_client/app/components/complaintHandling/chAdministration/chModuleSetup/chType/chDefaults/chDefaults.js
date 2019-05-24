// LINT_TAG 94C4E48A7ED0B5974E6BDD0E611DE15A897FCD5A12BFB39F9CC0178B68BD91C0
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