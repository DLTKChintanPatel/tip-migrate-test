// LINT_TAG 5521BE6A8D7DF404A80C8A90E882CA1547A3F0358237E6D0EE1A50D99D49062E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import auditObjectiveCommentsListComponent from './auditObjectiveCommentsList.component';
import auditObjectiveCommentsListService from './auditObjectiveCommentsList.svc';

import 'angular-ui-sortable';

let auditObjectiveCommentsList = angular.module( 'auditobjectivecommentslist', [
    'ui.router', 'ui.bootstrap', 'dx','ngSanitize', 'app.common', 'ui.sortable'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.auditobjectivecomments.auditobjectivecommentslist', {
                "url":      '/auditobjectivecommentslist',
                "template": '<auditobjectivecommentslist></auditobjectivecommentslist>'
            } );
    } )
    .directive( 'auditobjectivecommentslist', auditObjectiveCommentsListComponent )
    .factory( 'auditObjectiveCommentsListService', auditObjectiveCommentsListService.factory );
export default auditObjectiveCommentsList;