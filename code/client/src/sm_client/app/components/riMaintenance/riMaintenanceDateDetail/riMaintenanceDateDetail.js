// LINT_TAG 80DA01CD15D9EBB2B688C5A3DE8061A7B1AE21705CCA0610BC6C9E8010390774
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riMaintenanceDateDetailComponent from './riMaintenanceDateDetail.component';
import riMaintenanceDateDetailService from './riMaintenanceDateDetail.svc';
import partCriticalityFindForm from '../../common/partCriticalityFindForm/partCriticalityFindForm';
import projectFindForm from '../../common/projectFindForm/projectFindForm';
import contractFindForm from '../../common/contractFindForm/contractFindForm';
import factoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import programFindForm from '../../common/programFindForm/programFindForm';
import warehouseFindForm from '../../common/warehouseFindForm/warehouseFindForm';
import locationFindForm from '../../common/locationFindForm/locationFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import tipqauicomponent from '../../common/tipqaui/tipqaUi';

let riMaintenanceDateDetail = angular.module('riMaintenanceDateDetail', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    partCriticalityFindForm.name,
    projectFindForm.name,
    contractFindForm.name,
    factoryFindForm.name,
    programFindForm.name,
    warehouseFindForm.name,
    locationFindForm.name,
    infoDrilldownForm.name,
    tipqauicomponent.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintenance.rimaintenancedatedetail', {
                url: '/rimaintenancedatedetail',
                template: '<rimaintenancedatedetail></rimaintenancedatedetail>',
                params: {
                    focusId: null
                }
            });
    })
.directive('rimaintenancedatedetail', riMaintenanceDateDetailComponent)
.factory('riMaintenanceDateDetailService', riMaintenanceDateDetailService.factory);

export default riMaintenanceDateDetail;
