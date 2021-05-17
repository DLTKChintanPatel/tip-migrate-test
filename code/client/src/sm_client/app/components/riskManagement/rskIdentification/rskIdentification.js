// LINT_TAG AAA7FB5A0762713C85FF21B8231028EEEB8AAAF3F552C2C963837A3ADEA438D3
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import rskIdentificationComponent from './rskIdentification.component';
import rskIdentificationService from './rskIdentification.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import PoNumberFindForm from '../../common/poNumberFindForm/poNumberFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';
import CorrectiveActionFindForm from './../../common/correctiveActionFindForm/correctiveActionFindForm';
import NonconformanceFindForm from './../../common/nonconformanceFindForm/nonconformanceFindForm';
import ComplaintFindForm from './../../common/complaintFindForm/complaintFindForm';
import AlternatePartFindForm from './../../common/alternatePartFindForm/alternatePartFindForm';
import auditFindForm from './../../common/auditFindForm/auditFindForm';

let rskIdentification = angular.module('rskIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'supplierfindform', 'partnumberfindform',
    'ponumberfindform', 'programfindform', 'projectfindform', 'factoryfindform', 'zoommemoform', 'locationfindform',
    'infodrilldownform', 'datasegmentfindform', CorrectiveActionFindForm.name, NonconformanceFindForm.name, auditFindForm.name,
    ComplaintFindForm.name, AlternatePartFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rskidentification.rskidentification', {
                "url":      '/rskidentification',
                "template": '<rskidentification></rskidentification>',
                "params":   {
                    "rskParams":               null,
                    "rskType":                 null,   //Used on create of new CA
                    "amIdentificationParams": null,
                    "rsksn":                   null,
                    "rskReturnState":          null,
                    "isCreateFromOtherMod":   false,
                    "rskDataInfo":             null,
                    "fromModule":             null,
                    "rskReturnStateCasn":      null
                },
            });
    })
    .directive('rskidentification', rskIdentificationComponent)
    .factory('rskIdentificationService', rskIdentificationService.factory);

export default rskIdentification;