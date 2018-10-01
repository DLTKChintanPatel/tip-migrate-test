// LINT_TAG 6B3F7C3890E2603ED84F6509D42BE7663D937C564335DB568E1C5F85A2E61FBF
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