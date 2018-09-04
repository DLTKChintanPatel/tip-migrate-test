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
                //"abstract": true,
                "url":      '/comments',
                "template": '<nctypesetupcomments></nctypesetupcomments>'
            } );
    } )
    .directive( 'nctypesetupcomments', ncTypeSetupCommentsComponent )
    .factory( 'ncTypeSetupCommentsService', ncTypeSetupCommentsService.factory );
export default nctypesetupcomments;