// LINT_TAG B65A551F3CB6861058F9D10F974E5A0E378D459E5A1D60ECDCD7AE8E6D639444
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