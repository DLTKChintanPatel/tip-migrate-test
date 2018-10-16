// LINT_TAG A8D5390070C61B40906B69625566D428653808DF8DB40B18DEA526B9A8E9F610
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupNcTypeRelComponent from './acSecurityGroupNcTypeRel.component';
import acSecurityGroupNcTypeRelService from './acSecurityGroupNcTypeRel.svc';

let acSecurityGroupNcTypeRel = angular.module( 'acsecuritygroupnctyperel', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupnctyperel', {
                //"abstract": true,
                "url":      '/acsecuritygroupnctyperel',
                "template": '<acsecuritygroupnctyperel></acsecuritygroupnctyperel>'
            } );
    } )
    .directive( 'acsecuritygroupnctyperel', acSecurityGroupNcTypeRelComponent )
    .factory( 'acSecurityGroupNcTypeRelService', acSecurityGroupNcTypeRelService.factory );
export default acSecurityGroupNcTypeRel;