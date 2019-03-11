// LINT_TAG 74DAC22B982AC89EF2CC33D812F64B25953E9635FE86439718E333B9F6F7B54D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditObjectiveCommentsComponent from './auditObjectiveComments.component';

import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import auditObjectiveCommentsDomain from './auditObjectiveComments.domain';
import auditObjectiveCommentsService from './auditObjectiveComments.svc';
import auditObjectiveCommentsList from './auditObjectiveCommentsList/auditObjectiveCommentsList';
import auditObjectiveCommentsForm from './auditObjectiveCommentsForm/auditObjectiveCommentsForm';

import 'angular-ui-sortable';

let auditObjectiveComments = angular.module( 'app.auditobjectivecomments', [
    'ui.router',
    'ui.bootstrap',
    auditObjectiveCommentsList.name,
    auditObjectiveCommentsForm.name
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