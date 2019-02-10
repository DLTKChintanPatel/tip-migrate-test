// LINT_TAG A9675CC081458AD65AE24524048DE24C3F7ECE43299579F51BF05499AC4C9D55
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chTypeComponent from './chType.component';
import chTypeService from './chType.svc';
import chTypeDomain from './chType.domain';
import chTypeList from './chTypeList/chTypeList';
import activation from './chActivation/chActivation'
import chIntegration from './chIntegration/chIntegration';
import chCodeUsage from './chCodeUsage/chCodeUsage';
import chGeneralCodeUsage from './chCodeUsage/chGeneralCodeUsage/chGeneralCodeUsage';
import chForceCodeusage from './chCodeUsage/chForceCodeUsage/chForceCodeUsage';
import chVoidRevisionReassignment from './chVoidRevisionReassignment/chVoidRevisionReassignment';
import chEscalation from './chEscalation/chEscalation';
import chTypeRelations from './chTypeRelations/chTypeRelations';
import chTypeRelCaType from './chTypeRelations/chTypeRelCaType/chTypeRelCaType';
import chTypeRelCauseCode from './chTypeRelations/chTypeRelCauseCode/chTypeRelCauseCode';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let chType = angular.module('app.chType', [
        'ui.router',
        'ui.bootstrap',
        chTypeList.name,
        activation.name,
        chIntegration.name,
        chCodeUsage.name,
        chGeneralCodeUsage.name,
        chForceCodeusage.name,
        chVoidRevisionReassignment.name,
        chEscalation.name,
        chTypeRelations.name,
        chTypeRelCaType.name,
        chTypeRelCauseCode.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype', {
                abstract: true,
                url: '/chtype',
                template: '<chtype></chtype>'
            });
    })
    .directive('chtype', chTypeComponent)
    .factory('chTypeDomain', chTypeDomain.factory)
    .factory('chTypeService', chTypeService.factory)
    
export default chType;
