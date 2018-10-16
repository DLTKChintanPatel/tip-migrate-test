// LINT_TAG 1761F8D6B1A933ED8D8CB12A11FDF108D4F9EAA5F2F4139E473965EF33C1107D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupComponent from './acSecurityGroup.component.js';
import acSecurityGroupDomain from './acSecurityGroup.domain';
import acSecurityGroupService from './acSecurityGroup.svc';
import 'angular-ui-sortable';

import acSecurityGroupQuery from './acSecurityGroupQuery/acSecurityGroupQuery';
import acSecurityGroupSecurityView from './acSecurityGroupSecurityView/acSecurityGroupSecurityView';
import acSecurityGroupList from './acSecurityGroupList/acSecurityGroupList';
import acSecurityGroupApprovalRel from './acSecurityGroupApprovalRel/acSecurityGroupApprovalRel';
import acSecurityGroupNcTypeRel from './acSecurityGroupNcTypeRel/acSecurityGroupNcTypeRel';

let acSecurityGroup = angular.module( 'app.acsecuritygroup', [
    'ui.router',
    'ui.bootstrap',  
    acSecurityGroupQuery.name , acSecurityGroupSecurityView.name, acSecurityGroupList.name, acSecurityGroupApprovalRel.name, acSecurityGroupNcTypeRel.name,
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup', {
                "abstract": true,
                "url":      '/acsecuritygroup',
                params: {
                    accessType: null,
                },
                "template": '<acsecuritygroup></acsecuritygroup>'
            } );
    } )
    .directive( 'acsecuritygroup', acSecurityGroupComponent )
    .factory( 'acsecuritygroupdomain', acSecurityGroupDomain.factory )
    .factory( 'acsecuritygroupservice', acSecurityGroupService.factory );
export default acSecurityGroup;