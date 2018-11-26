// LINT_TAG EF0D454E50BA4C2C10CE6C56887EA55CF87ED35F88B50BF19F4D246BDB12EAAF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import amTypeComponent from './amType.component';
import amTypeService from './amType.svc';
import amTypeDomain from './amType.domain';
import amTypeList from './amTypeList/amTypeList';
import amTypeActivation from './amTypeActivation/amTypeActivation';
import amTypeIntegration from './amTypeIntegration/amTypeIntegration';
import amTypeCriteria from './amTypeCriteria/amTypeCriteria';
import amTypePopUp from './amTypePopUp/amTypePopUp';
import amTypeCATypeRelation from './amTypeCATypeRelation/amTypeCATypeRelation';
import amTypeEscalation from './amTypeEscalation/amTypeEscalation';
import amTypeComments from './amTypeComments/amTypeComments';
import amTypeUiConfig from './amTypeUiConfig/amTypeUiConfig';

let amType = angular.module('app.amType', [
        'ui.router',
        'ui.bootstrap',
        messageDialogBox.name,
        amTypeList.name,
        amTypeActivation.name,
        amTypeUiConfig.name,
        amTypeIntegration.name,
        amTypeCriteria.name,
        amTypePopUp.name,
        amTypeCATypeRelation.name,
        amTypeEscalation.name,
        amTypeComments.name
    ])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype', {
                abstract: true,
                url: '/amtype',
                template: '<amtype></amtype>'
            });
    })
    .directive('amtype', amTypeComponent)
    .factory('amTypeDomain', amTypeDomain.factory)
    .factory('amTypeService', amTypeService.factory)
    
export default amType;