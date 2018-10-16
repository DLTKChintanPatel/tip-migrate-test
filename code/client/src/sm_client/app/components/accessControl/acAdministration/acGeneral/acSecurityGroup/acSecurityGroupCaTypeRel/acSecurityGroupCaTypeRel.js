// LINT_TAG A8D5390070C61B40906B69625566D428653808DF8DB40B18DEA526B9A8E9F610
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