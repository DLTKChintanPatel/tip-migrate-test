'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import commodityToCommonCriteriaComponent from './commodityToCommonCriteria.component';
import commodityToCommonCriteriaService from './commodityToCommonCriteria.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import commonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import operationFindForm  from '../../common/operationFindForm/operationFindForm';

let commodityToCommonCriteria = angular.module('commoditytocommoncriteria', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'commoncriteriafindform','operationfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipcommoditytocommonrelation.commoditytocommoncriteria', {
                url: '/commoditytocommoncriteria',
                template: '<commoditytocommoncriteria></commoditytocommoncriteria>'
            });
    })
.directive('commoditytocommoncriteria', commodityToCommonCriteriaComponent)
.factory('commodityToCommonCriteriaService', commodityToCommonCriteriaService.factory);

export default commodityToCommonCriteria;