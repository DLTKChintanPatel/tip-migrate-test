// LINT_TAG C3EDE26DFE89A96F8DD5C576E5101A0B93C1FA97D6BC7E5ABADD0E12C555188D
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