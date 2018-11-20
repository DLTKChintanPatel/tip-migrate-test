// LINT_TAG 75631771978C93366F88828F4BEE9619AE03274478D33A9A997554AC03C48A6C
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
        amTypeCATypeRelation.name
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