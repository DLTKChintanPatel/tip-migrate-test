// LINT_TAG 53DF7095E27137E942E6802F594C2793CBA25F1826974352B3F48ECD360083A1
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