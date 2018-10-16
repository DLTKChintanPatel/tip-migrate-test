// LINT_TAG A8D5390070C61B40906B69625566D428653808DF8DB40B18DEA526B9A8E9F610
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