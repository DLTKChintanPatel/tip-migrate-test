// LINT_TAG 8C3CFE5F0096B276A98C50048EC6CF1E41C3025D487AAD9E1F810B886788B1DE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditObjectiveCommentsComponent from './auditObjectiveComments.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import auditObjectiveCommentsDomain from './auditObjectiveComments.domain';
import auditObjectiveCommentsService from './auditObjectiveComments.svc';
import auditObjectiveCommentsList from './auditObjectiveCommentsList/auditObjectiveCommentsList';
import auditObjectiveCommentsQuery from './auditObjectiveCommentsQuery/auditObjectiveCommentsQuery';
import auditObjectiveCommentsForm from './auditObjectiveCommentsForm/auditObjectiveCommentsForm';

import 'angular-ui-sortable';

let auditObjectiveComments = angular.module( 'app.auditobjectivecomments', [
    'ui.router',
    'ui.bootstrap',
    auditObjectiveCommentsList.name,
    auditObjectiveCommentsForm.name,
    auditObjectiveCommentsQuery.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.auditobjectivecomments', {
                "abstract": true,
                "url":      '/auditobjectivecomments',
                "template": '<auditobjectivecomments></auditobjectivecomments>'
            } );
    } )
    .directive( 'auditobjectivecomments', auditObjectiveCommentsComponent )
    .factory( 'auditobjectivecommentsdomain', auditObjectiveCommentsDomain.factory )
    .factory( 'auditobjectivecommentsservice', auditObjectiveCommentsService.factory );
export default auditObjectiveComments;