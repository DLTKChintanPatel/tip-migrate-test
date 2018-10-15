// LINT_TAG 27A72709E57450E5E9753810EB2608A4339BCBA56B8EC57A3FEBA03BAFC37FE6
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