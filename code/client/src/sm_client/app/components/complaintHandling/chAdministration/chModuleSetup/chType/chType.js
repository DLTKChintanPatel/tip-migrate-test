// LINT_TAG 9B4781DCF81FE21D8677BEBCD9337F4EEEB27AEC0D041A27D68EF0A57DF3A849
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
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let chType = angular.module('app.chType', [
        'ui.router',
        'ui.bootstrap',
        chTypeList.name,
        activation.name,
        chIntegration.name,
        messageDialogBox.name,
        chCodeUsage.name,
        chGeneralCodeUsage.name,
        chForceCodeusage.name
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