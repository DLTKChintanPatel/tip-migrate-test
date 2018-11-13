// LINT_TAG 1E697621C7686AF632F65C2891CFAB564B9A1BD8422957AE8A3CB12F36A85327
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
import caTypeRelCauseCode from './caTypeRelations/caTypeRelCauseCode/caTypeRelCauseCode';
import caTypeRelCorrectiveAction from './caTypeRelations/caTypeRelCorrectiveAction/caTypeRelCorrectiveAction';
import caTypeRelDefectLocation from './caTypeRelations/caTypeRelDefectLocation/caTypeRelDefectLocation';
import caTypeRelFactoryCode from './caTypeRelations/caTypeRelFactoryCode/caTypeRelFactoryCode';
import caTypeRelProcessCode from './caTypeRelations/caTypeRelProcessCode/caTypeRelProcessCode';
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
        caTypeRelCauseCode.name,
        caTypeRelCorrectiveAction.name,
        caTypeRelDefectLocation.name,
        caTypeRelFactoryCode.name,
        caTypeRelProcessCode.name,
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