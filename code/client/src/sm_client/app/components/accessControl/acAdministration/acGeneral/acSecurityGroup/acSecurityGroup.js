// LINT_TAG E108DEDD4921DD09D760D57B314B78112628F2F04F9D2514F54EDDFE7536D09D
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
import acSecurityGroupLoginId from './acSecurityGroupLoginId/acSecurityGroupLoginId';
import acSecurityGroupCaTypeRel from './acSecurityGroupCaTypeRel/acSecurityGroupCaTypeRel';
import acSecurityGroupAmTypeRel from './acSecurityGroupAmTypeRel/acSecurityGroupAmTypeRel';
import acSecurityGroupDmTypeRel from './acSecurityGroupDmTypeRel/acSecurityGroupDmTypeRel';
import acSecurityGroupChTypeRel from './acSecurityGroupChTypeRel/acSecurityGroupChTypeRel';
import acSecurityGroupSprTypeRel from './acSecurityGroupSprTypeRel/acSecurityGroupSprTypeRel';
import acSecurityGroupDispCdRel from './acSecurityGroupDispCdRel/acSecurityGroupDispCdRel';
import acSecurityGroupNcTypeRel from './acSecurityGroupNcTypeRel/acSecurityGroupNcTypeRel';

let acSecurityGroup = angular.module( 'app.acsecuritygroup', [
    'ui.router',
    'ui.bootstrap',  
    acSecurityGroupQuery.name , 
    acSecurityGroupSecurityView.name, 
    acSecurityGroupList.name, 
    acSecurityGroupApprovalRel.name, 
    acSecurityGroupNcTypeRel.name,
    acSecurityGroupLoginId.name,  
    acSecurityGroupCaTypeRel.name,
    acSecurityGroupAmTypeRel.name,
    acSecurityGroupDmTypeRel.name,
    acSecurityGroupChTypeRel.name,
    acSecurityGroupSprTypeRel.name,
    acSecurityGroupDispCdRel.name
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