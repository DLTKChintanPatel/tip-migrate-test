// LINT_TAG A92298AE8D020450CC5F79175CBAD62CECF734558CF25D23FA7B434F0C781ED5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeRelationsComponent from './chTypeRelations.component';
import chTypeRelationsService from './chTypeRelations.svc';

let chTypeRelations = angular.module('chTypeRelations', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtyperelations', {
                abstract: true,
                url: '/chtyperelations',
                template: '<chtyperelations></chtyperelations>'
            });
    })
    .directive('chtyperelations', chTypeRelationsComponent)
    .factory('chTypeRelationsService', chTypeRelationsService.factory);

export default chTypeRelations;