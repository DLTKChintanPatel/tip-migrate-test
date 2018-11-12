// LINT_TAG 2B8C9E812E597C5CA9E478F89B60663D91F7338B9F002370A99D2127EF51192A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeRelationsComponent from './caTypeRelations.component';
import caTypeRelationsService from './caTypeRelations.svc';

let caTypeRelations = angular.module('caTypeRelations', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations', {
                abstract: true,
                url: '/catyperelations',
                template: '<catyperelations></catyperelations>'
            });
    })
    .directive('catyperelations', caTypeRelationsComponent)
    .factory('caTypeRelationsService', caTypeRelationsService.factory);

export default caTypeRelations;