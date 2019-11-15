// LINT_TAG 64564298BCEC1D8666956FDF9099655F38DD34886D2A218BA455DE8ECEF4567F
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
    loginIdFindForm.name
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