// LINT_TAG 5553C512B5EA7861E5C028B2C24982F17D4BF1F228921D47C1E6C25E9E4CE792
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import commodityCodeLoginIdRelationComponent from './commodityCodeLoginIdRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import commodityCodeLoginIdRelationService from './commodityCodeLoginIdRelation.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaUi/tipqaUi';

let commoditycodeloginIdrelation = angular.module('commoditycodeloginIdrelation', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable', 'loginidfindform'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.commoditycode.commoditycodeloginIdrelation', {
                url: '/commoditycodeloginIdrelation',
                template: '<commoditycodeloginIdrelation></commoditycodeloginIdrelation>'
            });
    })
.directive('commoditycodeloginIdrelation', commodityCodeLoginIdRelationComponent)
.factory('commodityCodeLoginIdRelationService', commodityCodeLoginIdRelationService.factory);

export default commoditycodeloginIdrelation;
