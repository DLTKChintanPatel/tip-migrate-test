// LINT_TAG 52C97D5FB8CDBA2E68A08B28DCEC0163B8666519F2D4DD0B3046FCB151D5F9E6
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