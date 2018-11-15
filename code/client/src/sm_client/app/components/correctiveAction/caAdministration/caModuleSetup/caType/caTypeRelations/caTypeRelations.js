// LINT_TAG ED3B4AD6401505670E0F046859A998EE40DCC08A9FF9C42A34ADAAC46037A0E8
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