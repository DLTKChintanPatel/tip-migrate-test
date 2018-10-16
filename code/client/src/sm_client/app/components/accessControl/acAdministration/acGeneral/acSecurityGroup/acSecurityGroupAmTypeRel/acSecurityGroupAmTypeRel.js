// LINT_TAG FB29A4C8815A34ADC5AC7D7B951048F74279404B4D62E4A27C1FE8D5ABC6ACA1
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