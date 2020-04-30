// LINT_TAG 6D1002C92E86181261037F68FB01A57BE745BC9D6BF55D43F374DF18044EC769
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import caIdentificationComponent from './caIdentification.component';
import caIdentificationService from './caIdentification.svc';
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

let caIdentification = angular.module('caIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'supplierfindform', 'partnumberfindform',
    'ponumberfindform', 'programfindform', 'projectfindform', 'factoryfindform', 'zoommemoform', 'locationfindform',
    'infodrilldownform', 'datasegmentfindform', CorrectiveActionFindForm.name, NonconformanceFindForm.name, auditFindForm.name,
    ComplaintFindForm.name, AlternatePartFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.caidentification', {
                "url":      '/caidentification',
                "template": '<caidentification></caidentification>',
                "params":   {
                    "caParams":               null,
                    "caType":                 null,   //Used on create of new CA
                    "amIdentificationParams": null,
                    "casn":                   null,
                    "caReturnState":          null,
                    "isCreateFromOtherMod":   false,
                    "caDataInfo":             null,
                    "fromModule":             null
                },
            });
    })
    .directive('caidentification', caIdentificationComponent)
    .factory('caIdentificationService', caIdentificationService.factory);

export default caIdentification;