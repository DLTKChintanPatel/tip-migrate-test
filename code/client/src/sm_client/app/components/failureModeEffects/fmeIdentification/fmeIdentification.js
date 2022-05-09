// LINT_TAG 449D5BBD71C593C20F257DC1150AA9E002E84900A4EE8AF0B8FAC87E9F283483
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import fmeIdentificationService from './fmeIdentification.svc';
import fmeIdentificationComponent from './fmeIdentification.component';

import ReassigneeFindForm from  '../../common/reassigneeFindForm/reassigneeFindForm';
import SupplierFindForm from  '../../common/supplierFindForm/supplierFindForm';
import PartNumberFindForm from  '../../common/partNumberFindForm/partNumberFindForm';
import PoNumberFindForm from  '../../common/poNumberFindForm/poNumberFindForm';
import ProgramFindForm from  '../../common/programFindForm/programFindForm';
import ProjectFindForm from  '../../common/projectFindForm/projectFindForm';
import FactoryFindForm from  '../../common/factoryFindForm/factoryFindForm';
import LocationFindForm from  '../../common/locationFindForm/locationFindForm';
import ZoomMemoForm from  '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from  '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from  '../../common/dataSegmentFindForm/dataSegmentFindForm';
import CorrectiveActionFindForm from  '../../common/correctiveActionFindForm/correctiveActionFindForm';
import NonconformanceFindForm from  '../../common/nonconformanceFindForm/nonconformanceFindForm';
import ComplaintFindForm from  '../../common/complaintFindForm/complaintFindForm';
import AlternatePartFindForm from  '../../common/alternatePartFindForm/alternatePartFindForm';
import auditFindForm from  '../../common/auditFindForm/auditFindForm';

let fmeIdentification = angular.module('fmeIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name,
    ReassigneeFindForm.name,
    SupplierFindForm.name,
    PartNumberFindForm.name,
    PoNumberFindForm.name,
    ProgramFindForm.name,
    ProjectFindForm.name,
    FactoryFindForm.name,
    LocationFindForm.name,
    ZoomMemoForm.name,
    infoDrilldownForm.name,
    DataSegmentFindForm.name,
    CorrectiveActionFindForm.name,
    NonconformanceFindForm.name,
    ComplaintFindForm.name,
    AlternatePartFindForm.name,
    auditFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.failuremodeeffects.fmeidentification', {
                "url":      '/fmeidentification',
                "template": '<fmeidentification></fmeidentification>'
            });
    })
    .directive('fmeidentification', fmeIdentificationComponent)
    .factory('fmeIdentificationService', fmeIdentificationService.factory);

export default fmeIdentification;