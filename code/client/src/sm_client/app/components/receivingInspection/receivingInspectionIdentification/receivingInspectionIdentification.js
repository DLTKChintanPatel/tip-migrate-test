// LINT_TAG 51E4A012E834C9F1DD37E80243A7081F7B9260320E5D4243468E75CA8CAF79DE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import receivingInspectionIdentificationComponent from './receivingInspectionIdentification.component';
import receivingInspectionIdentificationService from './receivingInspectionIdentification.svc';
import partCriticalityFindForm from '../../common/partCriticalityFindForm/partCriticalityFindForm';
import projectFindForm from '../../common/projectFindForm/projectFindForm';
import contractFindForm from '../../common/contractFindForm/contractFindForm';
import factoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import programFindForm from '../../common/programFindForm/programFindForm';
import warehouseFindForm from '../../common/warehouseFindForm/warehouseFindForm';
import locationFindForm from '../../common/locationFindForm/locationFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let receivingInspectionIdentification = angular.module('receivingInspectionIdentification', [
    'ui.router','dx','ngSanitize','app.common', 'grid',
    partCriticalityFindForm.name,
    projectFindForm.name,
    contractFindForm.name,
    factoryFindForm.name,
    programFindForm.name,
    warehouseFindForm.name,
    locationFindForm.name,
    infoDrilldownForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.receivinginspectionidentification', {
                url: '/receivinginspectionidentification',
                template: '<receivinginspectionidentification></receivinginspectionidentification>'
            });
    })
.directive('receivinginspectionidentification', receivingInspectionIdentificationComponent)
.factory('receivingInspectionIdentificationService', receivingInspectionIdentificationService.factory);

export default receivingInspectionIdentification;