'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeDefectRelationComponent from './operationCodeDefectRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import operationCodeDefectRelationService from './operationCodeDefectRelation.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import DefectCodeFindForm from '../../../common/defectCodeFindForm/defectCodeFindForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';

let operationcodedefectrelation = angular.module('operationcodedefectrelation', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'defectcodefindform'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationcode.operationcodedefectrelation', {
                url: '/operationcodedefectrelation',
                template: '<operationcodedefectrelation></operationcodedefectrelation>'
            });
    })
.directive('operationcodedefectrelation', operationCodeDefectRelationComponent)
.factory('operationCodeDefectRelationService', operationCodeDefectRelationService.factory);

export default operationcodedefectrelation;