// LINT_TAG 776323154AA120003E65AA70DC2747119675DDED00F4C7A7A93690B247FC8905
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