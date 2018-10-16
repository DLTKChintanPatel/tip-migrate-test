// LINT_TAG A8D5390070C61B40906B69625566D428653808DF8DB40B18DEA526B9A8E9F610
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupChTypeRelComponent from './acSecurityGroupChTypeRel.component';
import acSecurityGroupChTypeRelService from './acSecurityGroupChTypeRel.svc';

let acSecurityGroupChTypeRel = angular.module( 'acsecuritygroupchtyperel', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupchtyperel', {
                //"abstract": true,
                "url":      '/acsecuritygroupchtyperel',
                "template": '<acsecuritygroupchtyperel></acsecuritygroupchtyperel>'
            } );
    } )
    .directive( 'acsecuritygroupchtyperel', acSecurityGroupChTypeRelComponent )
    .factory( 'acSecurityGroupChTypeRelService', acSecurityGroupChTypeRelService.factory );
export default acSecurityGroupChTypeRel;