// LINT_TAG 3A3115AA4CD5137B6DEFE5EAA404ADDEA7028046CC732C367392006D61E55498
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