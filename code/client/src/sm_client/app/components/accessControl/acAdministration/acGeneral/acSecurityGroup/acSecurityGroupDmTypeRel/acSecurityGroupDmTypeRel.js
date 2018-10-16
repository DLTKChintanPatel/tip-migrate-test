// LINT_TAG A8D5390070C61B40906B69625566D428653808DF8DB40B18DEA526B9A8E9F610
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupDmTypeRelComponent from './acSecurityGroupDmTypeRel.component';
import acSecurityGroupDmTypeRelService from './acSecurityGroupDmTypeRel.svc';

let acSecurityGroupDmTypeRel = angular.module( 'acsecuritygroupdmtyperel', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupdmtyperel', {
                //"abstract": true,
                "url":      '/acsecuritygroupdmtyperel',
                "template": '<acsecuritygroupdmtyperel></acsecuritygroupdmtyperel>'
            } );
    } )
    .directive( 'acsecuritygroupdmtyperel', acSecurityGroupDmTypeRelComponent )
    .factory( 'acSecurityGroupDmTypeRelService', acSecurityGroupDmTypeRelService.factory );
export default acSecurityGroupDmTypeRel;