// LINT_TAG 2DAB1AE18903383BA8B940218D2C516FB6B41A868E4F594DAA01374B08595554
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditObjectiveCommentsListComponent from './auditObjectiveCommentsList.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
    .factory( 'auditobjectivecommentslistservice', auditObjectiveCommentsListService.factory );
export default auditObjectiveCommentsList;