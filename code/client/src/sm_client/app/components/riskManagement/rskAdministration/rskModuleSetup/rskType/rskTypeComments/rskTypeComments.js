// LINT_TAG C606BE2FC9DC8416343227B574B2862EC5E603BD3B6DC9E4B25D9DE40D0F49BB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskTypeCommentsComponent from './rskTypeComments.component';
import rskTypeCommentsService from './rskTypeComments.svc';

let rskTypeComments = angular.module('rskTypeComments', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypecomments', {
                url: '/rsktypecomments',
                template: '<rsktypecomments></rsktypecomments>'
            });
    })
    .directive('rsktypecomments', rskTypeCommentsComponent)
    .factory('rskTypeCommentsService', rskTypeCommentsService.factory);

export default rskTypeComments;