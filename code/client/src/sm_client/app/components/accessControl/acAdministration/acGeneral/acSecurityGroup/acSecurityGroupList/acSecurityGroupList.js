// LINT_TAG 5C7BE3505ED26069B0F6F6D69682E90ADC1E1BACF5348D1C5953ECF009945F00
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