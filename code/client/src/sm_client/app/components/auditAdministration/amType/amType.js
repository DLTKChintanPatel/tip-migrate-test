// LINT_TAG F8FD6DA884347A02199B938D0C05A0591304E198E5EEEF6AFAB5AFAE12065DF8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import amTypeComponent from './amType.component';
import amTypeService from './amType.svc';
import amTypeDomain from './amType.domain';
import amTypeList from './amTypeList/amTypeList';
import amTypeActivation from './amTypeActivation/amTypeActivation';
import amTypeIntegration from './amTypeIntegration/amTypeIntegration';
import amTypeValidation from './amTypeValidation/amTypeValidation';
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
        amTypeValidation.name,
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