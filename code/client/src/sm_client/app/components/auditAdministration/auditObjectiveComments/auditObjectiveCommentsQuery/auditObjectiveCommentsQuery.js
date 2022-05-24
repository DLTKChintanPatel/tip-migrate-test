// LINT_TAG F6B24E33DA384B21424871D870D55C9960033B0878C0ACE00D30D92E7CA98EAA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import auditObjectiveCommentsQueryComponent from './auditObjectiveCommentsQuery.component';
import auditObjectiveCommentsQueryService from './auditObjectiveCommentsQuery.svc';

import 'angular-ui-sortable';

let auditObjectiveCommentsQuery = angular.module('auditobjectivecommentsquery', [
    'ui.router', 'ui.bootstrap', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditobjectivecomments.auditobjectivecommentsquery', {
                "url":      '/auditobjectivecommentsquery',
                "template": '<auditobjectivecommentsquery></auditobjectivecommentsquery>'
            });
    })
    .directive('auditobjectivecommentsquery', auditObjectiveCommentsQueryComponent)
    .factory('auditObjectiveCommentsQueryService', auditObjectiveCommentsQueryService.factory);
export default auditObjectiveCommentsQuery;