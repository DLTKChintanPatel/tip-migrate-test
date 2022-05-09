// LINT_TAG C606BE2FC9DC8416343227B574B2862EC5E603BD3B6DC9E4B25D9DE40D0F49BB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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