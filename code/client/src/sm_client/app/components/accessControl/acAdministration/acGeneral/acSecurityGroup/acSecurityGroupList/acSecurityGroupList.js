// LINT_TAG 1409E30A1025C176C1992905B836744F1D4477B506E0B0B5385B7DB3D362F216
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupListComponent from './acSecurityGroupList.component';
import acSecurityGroupListService from './acSecurityGroupList.svc';

let acSecurityGroupList = angular.module( 'acsecuritygrouplist', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygrouplist', {
                //"abstract": true,
                "url":      '/acsecuritygrouplist',
                "template": '<acsecuritygrouplist></acsecuritygrouplist>'
            } );
    } )
    .directive( 'acsecuritygrouplist', acSecurityGroupListComponent )
    .factory( 'acSecurityGroupListService', acSecurityGroupListService.factory );
export default acSecurityGroupList;