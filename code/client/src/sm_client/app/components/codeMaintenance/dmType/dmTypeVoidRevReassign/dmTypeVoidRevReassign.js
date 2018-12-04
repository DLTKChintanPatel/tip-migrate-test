// LINT_TAG B246C631DBECE44E3F511D7494B7AFBF03966BBBF567D2A6A2ACDA63F993EF36
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTypeVoidRevReassignComponent from './dmTypeVoidRevReassign.component';
import dmTypeVoidRevReassignService from './dmTypeVoidRevReassign.svc';

let dmtypevoidrevreassign = angular.module( 'dmtypevoidrevreassign', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmtype.dmtypevoidrevreassign', {
                "url":      '/voidrevreassign',
                "template": '<dmtypevoidrevreassign></dmtypevoidrevreassign>'
            } );
    } )
    .directive( 'dmtypevoidrevreassign', dmTypeVoidRevReassignComponent )
    .factory( 'dmTypeVoidRevReassignService', dmTypeVoidRevReassignService.factory );
export default dmtypevoidrevreassign;