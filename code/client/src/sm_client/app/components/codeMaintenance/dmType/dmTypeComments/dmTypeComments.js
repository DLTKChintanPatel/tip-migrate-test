// LINT_TAG 59F6D922FD9D33820809828BA5487D014A43C4B9AF288A4C25CF4AC40FC80872
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeCommentsComponent from './dmTypeComments.component';
import dmTypeCommentsService from './dmTypeComments.svc';

let dmtypecomments = angular.module( 'dmtypecomments', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypecomments', {
                "url":      '/comments',
                "template": '<dmtypecomments></dmtypecomments>'
            } );
    } )
    .directive( 'dmtypecomments', dmTypeCommentsComponent )
    .factory( 'dmTypeCommentsService', dmTypeCommentsService.factory );
export default dmtypecomments;