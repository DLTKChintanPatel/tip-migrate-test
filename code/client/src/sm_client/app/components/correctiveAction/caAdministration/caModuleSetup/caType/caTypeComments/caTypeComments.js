// LINT_TAG DBD1EC7458CF3C8B705B9BDA29465F8CAA8176135BEC7B85C2EC1F7B9AE5404A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeCommentsComponent from './caTypeComments.component';
import caTypeCommentsService from './caTypeComments.svc';

let caTypeComments = angular.module('caTypeComments', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catypecomments', {
                url: '/catypecomments',
                template: '<catypecomments></catypecomments>'
            });
    })
    .directive('catypecomments', caTypeCommentsComponent)
    .factory('caTypeCommentsService', caTypeCommentsService.factory);

export default caTypeComments;