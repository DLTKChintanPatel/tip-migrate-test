// LINT_TAG 4E77BF56476C8A967E1E26C4BC4CD7F6AB9839935950F4D46635C24E38421E35
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import auditObjectiveCommentsListComponent from './auditObjectiveCommentsList.component';
import auditObjectiveCommentsListService from './auditObjectiveCommentsList.svc';

import 'angular-ui-sortable';

let auditObjectiveCommentsList = angular.module('auditobjectivecommentslist', [
    'ui.router', 'ui.bootstrap', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditobjectivecomments.auditobjectivecommentslist', {
                "url": '/auditobjectivecommentslist',
                "template": '<auditobjectivecommentslist></auditobjectivecommentslist>'
            });
    })
    .directive('auditobjectivecommentslist', auditObjectiveCommentsListComponent)
    .factory('auditObjectiveCommentsListService', auditObjectiveCommentsListService.factory);
export default auditObjectiveCommentsList;