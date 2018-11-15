// LINT_TAG F8AE79FE4FED85344BE1C771249C25B919B22A72DA89B0F3D8677EDEB1346275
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