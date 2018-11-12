// LINT_TAG 48B6AD75152C69FEFE5E8F2575A9CED623AE3DEC1E1D2FEA23C521368A7A9A81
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