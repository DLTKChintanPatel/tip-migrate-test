// LINT_TAG 666BFBC79ABC4279A12504E7756D1B7750538175DC2FC16561134B84D040CC3A
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeTypeCommentsComponent from './fmeTypeComments.component';
import fmeTypeCommentsService from './fmeTypeComments.svc';

let fmeTypeComments = angular.module('fmeTypeComments', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetypecomments', {
                "url":      '/fmetypecomments',
                "template": '<fmetypecomments></fmetypecomments>'
            });
    })
    .directive('fmetypecomments', fmeTypeCommentsComponent)
    .factory('fmeTypeCommentsService', fmeTypeCommentsService.factory);

export default fmeTypeComments;