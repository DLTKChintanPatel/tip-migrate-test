// LINT_TAG D386202747965082601F05C1FA144649EDF8F7983A99607B1B8D106C1EBE9B9B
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