// LINT_TAG 594509F85C883271C50A6CAE63F7306306B46388AE4B213BF04A9FF183C6621D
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

let riMaintenanceIdentification = angular.module('riMaintenanceIdentification', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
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
