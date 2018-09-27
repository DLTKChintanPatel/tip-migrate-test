// LINT_TAG 76789F863CCC1323963BD40DA31E9C252FC19DCD756B608A85CBD30A01504933
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupCommentsComponent from './ncTypeSetupComments.component';
import ncTypeSetupCommentsService from './ncTypeSetupComments.svc';

let nctypesetupcomments = angular.module( 'nctypesetupcomments', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupcomments', {
                "url":      '/comments',
                "template": '<nctypesetupcomments></nctypesetupcomments>'
            } );
    } )
    .directive( 'nctypesetupcomments', ncTypeSetupCommentsComponent )
    .factory( 'ncTypeSetupCommentsService', ncTypeSetupCommentsService.factory );
export default nctypesetupcomments;