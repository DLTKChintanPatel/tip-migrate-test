// LINT_TAG 39BADF99D4159D828DFE04968E0A57CEB428350A5D6EBAFC055C4C277C03B405
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskTypeRelationsComponent from './rskTypeRelations.component';
import rskTypeRelationsService from './rskTypeRelations.svc';

let rskTypeRelations = angular.module('rskTypeRelations', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations', {
                abstract: true,
                url: '/rsktyperelations',
                template: '<rsktyperelations></rsktyperelations>'
            });
    })
    .directive('rsktyperelations', rskTypeRelationsComponent)
    .factory('rskTypeRelationsService', rskTypeRelationsService.factory);

export default rskTypeRelations;