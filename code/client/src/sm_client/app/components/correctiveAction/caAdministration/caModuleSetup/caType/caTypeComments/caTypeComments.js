// LINT_TAG E49F5A63E473C54AAE54C05BE8083B829C74451E0B8FDB3CD881B534E4A42287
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