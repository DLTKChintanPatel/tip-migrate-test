// LINT_TAG FCD46B10F6D82B90763257B2B2BC3C2943706ADABD81E1C17504FCA4C2381FAF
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