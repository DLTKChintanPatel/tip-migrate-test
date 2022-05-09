// LINT_TAG 63FA0292229995E3E4DDB960D31C5D868EC90EA160DB81BE202843D7EFB8EB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeCommentsComponent from './chTypeComments.component';
import chTypeCommentsService from './chTypeComments.svc';

let chTypeComments = angular.module('chTypeComments', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtypecomments', {
                url: '/chtypecomments',
                template: '<chtypecomments></chtypecomments>'
            });
    })
    .directive('chtypecomments', chTypeCommentsComponent)
    .factory('chTypeCommentsService', chTypeCommentsService.factory);

export default chTypeComments;