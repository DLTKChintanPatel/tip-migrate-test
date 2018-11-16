// LINT_TAG 425BD3D81F91AD54C7E242C9EAA6B2AD1F584FC184561B4D656548BD412907F7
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