// LINT_TAG 9D99792F2BC5436EA3DCDB62449DDE53CE7B4069EFFBBFCA0D804B1F1F367AB5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupCaTypeRelComponent from './acSecurityGroupCaTypeRel.component';
import acSecurityGroupCaTypeRelService from './acSecurityGroupCaTypeRel.svc';

let acSecurityGroupCaTypeRel = angular.module( 'acsecuritygroupcatyperel', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupcatyperel', {
                //"abstract": true,
                "url":      '/acsecuritygroupcatyperel',
                "template": '<acsecuritygroupcatyperel></acsecuritygroupcatyperel>'
            } );
    } )
    .directive( 'acsecuritygroupcatyperel', acSecurityGroupCaTypeRelComponent )
    .factory( 'acSecurityGroupCaTypeRelService', acSecurityGroupCaTypeRelService.factory );
export default acSecurityGroupCaTypeRel;