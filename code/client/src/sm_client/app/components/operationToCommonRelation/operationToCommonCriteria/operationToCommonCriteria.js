'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationToCommonCriteriaComponent from './operationToCommonCriteria.component';
import operationToCommonCriteriaService from './operationToCommonCriteria.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import commonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';

let operationToCommonCriteria = angular.module('operationtocommoncriteria', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'commoncriteriafindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationtocommonrelation.operationtocommoncriteria', {
                url: '/operationtocommoncriteria',
                template: '<operationtocommoncriteria></operationtocommoncriteria>'
            });
    })
.directive('operationtocommoncriteria', operationToCommonCriteriaComponent)
.factory('operationToCommonCriteriaService', operationToCommonCriteriaService.factory);

export default operationToCommonCriteria;