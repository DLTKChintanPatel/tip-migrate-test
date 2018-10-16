// LINT_TAG A8D5390070C61B40906B69625566D428653808DF8DB40B18DEA526B9A8E9F610
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupAmTypeRelComponent from './acSecurityGroupAmTypeRel.component';
import acSecurityGroupAmTypeRelService from './acSecurityGroupAmTypeRel.svc';

let acSecurityGroupAmTypeRel = angular.module( 'acsecuritygroupamtyperel', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupamtyperel', {
                //"abstract": true,
                "url":      '/acsecuritygroupamtyperel',
                "template": '<acsecuritygroupamtyperel></acsecuritygroupamtyperel>'
            } );
    } )
    .directive( 'acsecuritygroupamtyperel', acSecurityGroupAmTypeRelComponent )
    .factory( 'acSecurityGroupAmTypeRelService', acSecurityGroupAmTypeRelService.factory );
export default acSecurityGroupAmTypeRel;