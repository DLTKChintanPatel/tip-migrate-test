// LINT_TAG 426E27423F937716E1E147F737FB22D753B699691505DBE75DE3F60722A50D9A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupDispCdRelComponent from './acSecurityGroupDispCdRel.component';
import acSecurityGroupDispCdRelService from './acSecurityGroupDispCdRel.svc';
import dispositionCodeFindForm from '../../../../../common/dispositionCodeFindForm/dispositionCodeFindForm';

let acSecurityGroupDispCdRel = angular.module( 'acsecuritygroupdispcdrel', [
    'ui.router',
    'ui.bootstrap',
    'dispositioncodefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygroupdispcdrel', {
                //"abstract": true,
                "url":      '/acsecuritygroupdispcdrel',
                "template": '<acsecuritygroupdispcdrel></acsecuritygroupdispcdrel>'
            } );
    } )
    .directive( 'acsecuritygroupdispcdrel', acSecurityGroupDispCdRelComponent )
    .factory( 'acSecurityGroupDispCdRelService', acSecurityGroupDispCdRelService.factory );
export default acSecurityGroupDispCdRel;