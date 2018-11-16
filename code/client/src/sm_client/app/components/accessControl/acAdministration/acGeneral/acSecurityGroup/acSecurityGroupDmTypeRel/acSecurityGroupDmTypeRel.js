// LINT_TAG 1160B08C2620FDFE24D061E1F1759B4040F686D7571B56C4C411661C8E61B0E7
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