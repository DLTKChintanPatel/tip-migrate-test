// LINT_TAG 59F6D922FD9D33820809828BA5487D014A43C4B9AF288A4C25CF4AC40FC80872
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtTypeCommentsComponent from './gtTypeComments.component';
import gtTypeCommentsService from './gtTypeComments.svc';

let gttypecomments = angular.module( 'gttypecomments', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gttype.gttypecomments', {
                "url":      '/comments',
                "template": '<gttypecomments></gttypecomments>'
            } );
    } )
    .directive( 'gttypecomments', gtTypeCommentsComponent )
    .factory( 'gtTypeCommentsService', gtTypeCommentsService.factory );
export default gttypecomments;