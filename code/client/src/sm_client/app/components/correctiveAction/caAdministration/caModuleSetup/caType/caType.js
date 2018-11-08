// LINT_TAG B7B050FD10AC77F5A6C4BDE15AA82939D63A2874F07AB9C7EF007D9CE5CFE2D4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeComponent from './caType.component';
import caTypeService from './caType.svc';
import caTypeDomain from './caType.domain';
import caTypeList from './caTypeList/caTypeList';
import activation from './activation/activation';
import integration from './integration/integration';
import codeUsage from './codeUsage/codeUsage';
import escalation from './escalation/escalation';
import voidRevisionReassignment from './voidRevisionReassignment/voidRevisionReassignment';
import caTypeRelations from './caTypeRelations/caTypeRelations';
import caTypeRelApprovalGroup from './caTypeRelations/caTypeRelApprovalGroup/caTypeRelApprovalGroup';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let caType = angular.module('app.caType', [
        'ui.router',
        'ui.bootstrap',
        caTypeList.name,
        activation.name,
        integration.name,
        codeUsage.name,
        escalation.name,
        voidRevisionReassignment.name,
        caTypeRelations.name,
        caTypeRelApprovalGroup.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype', {
                abstract: true,
                url: '/catype',
                template: '<catype></catype>'
            });
    })
    .directive('catype', caTypeComponent)
    .factory('caTypeDomain', caTypeDomain.factory)
    .factory('caTypeService', caTypeService.factory)
    
export default caType;