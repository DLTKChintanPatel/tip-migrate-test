// LINT_TAG F1A109C6C349DEE063AE877E864D507207B1F83F0B41A0A903B28CD3F6EAB230
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riClauseComponent from './riClause.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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