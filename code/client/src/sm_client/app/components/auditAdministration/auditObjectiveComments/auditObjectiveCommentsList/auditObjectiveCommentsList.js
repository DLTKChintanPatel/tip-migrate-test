// LINT_TAG 7A26BEF0007A7EF71BCCCB342D05953D695E99437C2D96C8AD835E35102CE8D9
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