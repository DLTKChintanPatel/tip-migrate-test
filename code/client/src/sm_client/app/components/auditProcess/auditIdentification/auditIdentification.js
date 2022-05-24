// LINT_TAG 39973460E05B92878CF1B64471A5184EB9BA0DC2AE9F186777D306C7C244F9C3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditIdentificationComponent from './auditIdentification.component';
import auditIdentificationService from './auditIdentification.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import CommodityFindForm from '../../common/commodityFindForm/commodityFindForm';
import ProcessCodeFindForm from '../../common/processCodeFindForm/processCodeFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import PartGroupFindForm from '../../common/partGroupFindForm/partGroupFindForm';
import MemoTextFindForm from '../../common/memoTextFindForm/memoTextFindForm';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import ProjectFindForm from '../../common/projectFindForm/projectFindForm';
import FactoryFindForm from '../../common/factoryFindForm/factoryFindForm';
import LocationFindForm from '../../common/locationFindForm/locationFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import operationFindForm from '../../common/operationFindForm/operationFindForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';
import CustomerFindForm from './../../common/customerFindForm/customerFindForm';

let auditIdentification = angular.module('auditIdentification', [
    'ui.router', 'ui.bootstrap', 'grid', 'adminuidrawer', 'tipqauicomponent', 'commodityfindform',
    'partnumberfindform', 'processcodefindform', 'partgroupfindform', 'memotextfindform', 'reassigneefindform', 'supplierfindform',
    'programfindform', 'projectfindform', 'zoommemoform', 'factoryfindform', 'locationfindform', 'datasegmentfindform', 'infodrilldownform', 'operationfindform',
    CustomerFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess.auditidentification', {
                "url":    '/auditidentification',
                "params": {
                    "auditDTO":      null,
                    "amsn":          null,
                    "stateToReturn": null
                },
                "template": '<auditidentification></auditidentification>'
            });
    })
    .directive('auditidentification', auditIdentificationComponent)
    .factory('auditIdentificationService', auditIdentificationService.factory);

export default auditIdentification;
