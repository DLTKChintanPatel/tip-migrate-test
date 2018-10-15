// LINT_TAG 34C857743D4161AB45ED92562ED54D9ADAD64D5CDEBF9410A2ADECB4BC47BFB5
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

let acSecurityGroup = angular.module( 'app.acsecuritygroup', [
    'ui.router',
    'ui.bootstrap',  
    acSecurityGroupQuery.name , acSecurityGroupSecurityView.name, acSecurityGroupList.name, acSecurityGroupApprovalRel.name,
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