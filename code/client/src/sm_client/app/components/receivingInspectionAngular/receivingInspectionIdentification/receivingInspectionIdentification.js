// LINT_TAG BD80075AEE0DA04CBC69862E707A6D316E1A87797BC9BD8B2D0A1FA8BA2B861C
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
import tipqauicomponent from '../../common/tipqaui/tipqaUi';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';
import loginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';
import modelNumberInfoForm from '../../common/modelNumberInfoForm/modelNumberInfoForm';

let receivingInspectionIdentification = angular.module('receivingInspectionIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    partCriticalityFindForm.name,
    projectFindForm.name,
    contractFindForm.name,
    factoryFindForm.name,
    programFindForm.name,
    warehouseFindForm.name,
    locationFindForm.name,
    infoDrilldownForm.name,
    tipqauicomponent.name,
    DataSegmentFindForm.name,
    loginIdFindForm.name,
    modelNumberInfoForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.receivinginspectionidentification', {
                "url":      '/receivinginspectionidentification',
                "template": '<receivinginspectionidentification></receivinginspectionidentification>'
            });
    })
    .directive('receivinginspectionidentification', receivingInspectionIdentificationComponent)
    .factory('receivingInspectionIdentificationService', receivingInspectionIdentificationService.factory);

export default receivingInspectionIdentification;