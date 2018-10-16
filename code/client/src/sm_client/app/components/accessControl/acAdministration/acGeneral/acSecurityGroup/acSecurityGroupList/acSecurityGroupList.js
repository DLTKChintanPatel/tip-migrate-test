// LINT_TAG 5093D9B6DA323868D8386C5E25CEA98A9ADDA8670107AF308212EAA32DB43703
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