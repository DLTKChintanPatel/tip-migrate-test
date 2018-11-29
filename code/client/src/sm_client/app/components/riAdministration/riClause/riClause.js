// LINT_TAG BFFCC428E3880B9E5C629183822CB4CC10D574ECDED4A3C59F25CC8B1B9D806B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riClauseComponent from './riClause.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riClauseQuery from './riClauseQuery/riClauseQuery';
import riClauseList from './riClauseList/riClauseList';
import riClauseFormView from './riClauseFormView/riClauseFormView';
import riClauseService from './riClause.svc';
import riClauseDomain from './riClause.domain';

import 'angular-ui-sortable';

let riClause = angular.module('riClause', [
    'ui.router',
    'ui.bootstrap',
    riClauseQuery.name,
    riClauseList.name,
    riClauseFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riclause', {
                abstract: true,
                url: '/riclause',
                template: '<riclause></riclause>'
            });
    })
.directive('riclause', riClauseComponent)
.factory('riClauseDomain', riClauseDomain.factory)
.factory('riClauseService', riClauseService.factory)
export default riClause;