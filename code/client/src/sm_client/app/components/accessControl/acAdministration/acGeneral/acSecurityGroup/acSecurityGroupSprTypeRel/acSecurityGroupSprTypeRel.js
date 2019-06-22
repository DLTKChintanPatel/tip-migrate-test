// LINT_TAG D19415387908DE84570500324E54D1B9FE189BA58D675856DD04F87D13137E7E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupSprTypeRelComponent from './acSecurityGroupSprTypeRel.component';
import acSecurityGroupSprTypeRelService from './acSecurityGroupSprTypeRel.svc';

let acSecurityGroupSprTypeRel = angular.module( 'acsecuritygroupsprtyperel', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupsprtyperel', {
                //"abstract": true,
                "url":      '/acsecuritygroupsprtyperel',
                "template": '<acsecuritygroupsprtyperel></acsecuritygroupsprtyperel>'
            } );
    } )
    .directive( 'acsecuritygroupsprtyperel', acSecurityGroupSprTypeRelComponent )
    .factory( 'acSecurityGroupSprTypeRelService', acSecurityGroupSprTypeRelService.factory );
export default acSecurityGroupSprTypeRel;