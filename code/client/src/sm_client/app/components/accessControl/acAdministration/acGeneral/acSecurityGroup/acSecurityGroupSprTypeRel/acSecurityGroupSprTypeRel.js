// LINT_TAG A8D5390070C61B40906B69625566D428653808DF8DB40B18DEA526B9A8E9F610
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