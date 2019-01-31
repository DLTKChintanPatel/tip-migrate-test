// LINT_TAG EB2C13800D55ADB479751163E2B0F9CB18D7DE196E66F4CD7F938CCEAB38C4A8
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
    tipqauicomponent.name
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
