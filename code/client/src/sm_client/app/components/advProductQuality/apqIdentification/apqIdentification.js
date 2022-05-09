// LINT_TAG F7DA9FA167F5D510E7886A0F5F6AF25DEB7E94E4983FBD1649DDE364BD6F0145
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import apqIdentificationService from './apqIdentification.svc';
import apqIdentificationComponent from './apqIdentification.component';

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

let apqIdentification = angular.module('apqIdentification', [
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
            .state('app.advproductquality.apqidentification', {
                "url":      '/apqidentification',
                "template": '<apqidentification></apqidentification>'
            });
    })
    .directive('apqidentification', apqIdentificationComponent)
    .factory('apqIdentificationService', apqIdentificationService.factory);

export default apqIdentification;