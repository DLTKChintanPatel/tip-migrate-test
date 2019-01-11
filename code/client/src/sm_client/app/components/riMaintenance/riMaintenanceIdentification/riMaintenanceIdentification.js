// LINT_TAG 1845812679033EF98D5BAAEB809854CAF638289336C17BAFD680732C6CEC3B3D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import riMaintenanceIdentificationComponent from './riMaintenanceIdentification.component';
import riMaintenanceIdentificationService from './riMaintenanceIdentification.svc';
import partCriticalityFindForm from '../../common/partCriticalityFindForm/partCriticalityFindForm';
import projectFindForm from '../../common/projectFindForm/projectFindForm';
import contractFindForm from '../../common/contractFindForm/contractFindForm';
import factoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import programFindForm from '../../common/programFindForm/programFindForm';
import warehouseFindForm from '../../common/warehouseFindForm/warehouseFindForm';
import locationFindForm from '../../common/locationFindForm/locationFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import tipqauicomponent from '../../common/tipqaui/tipqaUi';

let riMaintenanceIdentification = angular.module('riMaintenanceIdentification', [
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
