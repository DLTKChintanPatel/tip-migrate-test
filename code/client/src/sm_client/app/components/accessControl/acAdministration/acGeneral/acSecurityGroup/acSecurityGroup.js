// LINT_TAG 992AAF149B8B2FF0F8FCA1B45B4B8A975BAD13BBA81A753F258B90D47FFF1E34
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
import acSecurityGroupGtTypeRel from './acSecurityGroupGtTypeRel/acSecurityGroupGtTypeRel';
import itemMasterUiConfig from './itemMasterUiConfig/itemMasterUiConfig';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';
import acSecurityGroupApqTypeRel from './acSecurityGroupApqTypeRel/acSecurityGroupApqTypeRel';
import acSecurityGroupRskTypeRel from './acSecurityGroupRskTypeRel/acSecurityGroupRskTypeRel'

let acSecurityGroup = angular.module( 'app.acsecuritygroup', [
    'ui.router',
    'ui.bootstrap',
    acSecurityGroupQuery.name,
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
    acSecurityGroupDispCdRel.name,
    acSecurityGroupGtTypeRel.name,
    itemMasterUiConfig.name,
    messageDialogBox.name,
    acSecurityGroupApqTypeRel.name,
    acSecurityGroupRskTypeRel.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup', {
                "abstract": true,
                "url":      '/acsecuritygroup',
                "params":   {
                    "accessType": null,
                },
                "template": '<acsecuritygroup></acsecuritygroup>'
            } );
    } )
    .directive( 'acsecuritygroup', acSecurityGroupComponent )
    .factory( 'acsecuritygroupdomain', acSecurityGroupDomain.factory )
    .factory( 'acsecuritygroupservice', acSecurityGroupService.factory );
export default acSecurityGroup;