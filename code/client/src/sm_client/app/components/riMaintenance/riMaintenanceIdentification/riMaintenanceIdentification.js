// LINT_TAG 5BE8E6FF322A2300BFC781DB68C7EFABCB088DF4B36F6129D1C7A65D9698806F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riMaintenanceIdentificationComponent from './riMaintenanceIdentification.component';
import riMaintenanceIdentificationService from './riMaintenanceIdentification.svc';
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import partCriticalityFindForm from '../../common/partCriticalityFindForm/partCriticalityFindForm';
import projectFindForm from '../../common/projectFindForm/projectFindForm';
import contractFindForm from '../../common/contractFindForm/contractFindForm';
import factoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import programFindForm from '../../common/programFindForm/programFindForm';
import warehouseFindForm from '../../common/warehouseFindForm/warehouseFindForm';
import locationFindForm from '../../common/locationFindForm/locationFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import tipqauicomponent from '../../common/tipqaui/tipqaUi';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import workOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import commodityFindForm from '../../common/commodityFindForm/commodityFindForm';
import partFamilyFindForm from '../../common/partFamilyFindForm/partFamilyFindForm';
import customerFindForm from '../../common/customerFindForm/customerFindForm';
import alternatePartFindForm from '../../common/alternatePartFindForm/alternatePartfindForm';
import partGroupFindForm from '../../common/partGroupFindForm/partGroupFindForm';
import manufacturerFindForm from '../../common/manufacturerFindForm/manufacturerFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';

let riMaintenanceIdentification = angular.module('riMaintenanceIdentification', [
    'ui.router','dx','ngSanitize','app.common', 'grid', 'supplierfindform',
    partNumberFindForm.name,
    partCriticalityFindForm.name,
    projectFindForm.name,
    contractFindForm.name,
    factoryFindForm.name,
    programFindForm.name,
    warehouseFindForm.name,
    locationFindForm.name,
    infoDrilldownForm.name,
    tipqauicomponent.name,
    workOrderFindForm.name,
    commodityFindForm.name,
    partFamilyFindForm.name,
    customerFindForm.name,
    alternatePartFindForm.name,
    partGroupFindForm.name,
    manufacturerFindForm.name,
    ZoomMemoForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rimaintenance.rimaintenanceidentification', {
                url: '/rimaintenanceidentification',
                template: '<rimaintenanceidentification></rimaintenanceidentification>',
                params: {
                    createNewRecord: false,
                    createInspOrigin: null,
                    focusId: null
                }
            });
    })
.directive('rimaintenanceidentification', riMaintenanceIdentificationComponent)
.factory('riMaintenanceIdentificationService', riMaintenanceIdentificationService.factory);

export default riMaintenanceIdentification;
