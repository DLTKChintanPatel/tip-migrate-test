'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncIdentificationComponent from './ncIdentification.component';
import ncIdentificationService from './ncIdentification.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
// import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import SupplierFindForm from '../../common/supplierFindForm/supplierFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import PoNumberFindForm from '../../common/poNumberFindForm/poNumberFindForm';
import CustomerFindForm from '../../common/customerFindForm/customerFindForm';
import RecieverFindForm from '../../common/receiverFindForm/receiverFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm.controller';
import LocationFindForm from '../../common/locationFindForm/locationFindForm.controller';
import ProgramFindForm from '../../common/programFindForm/programFindForm';
import OperationFindForm from '../../common/operationFindForm/operationFindForm';

let ncIdentification = angular.module('ncIdentification', [
    'ui.router','dx','ngSanitize','app.common', 'grid','supplierfindform','partnumberfindform',
    'ponumberfindform', 'zoommemoform', 'customerfindform', 'receiverfindform', 'workorderfindform',
    'infodrilldownform', 'locationfindform', 'programfindform', 'operationfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncidentification', {
                url: '/ncidentification',
                template: '<ncidentification></ncidentification>',
                params: {
                    ncType : null,   //Used on create of new NC
                    ncsn: null,
                },
            });
    })
.directive('ncidentification', ncIdentificationComponent)
.factory('ncIdentificationService', ncIdentificationService.factory);

export default ncIdentification;