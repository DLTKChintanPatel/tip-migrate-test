// LINT_TAG DADA302B2569F2C154A53AA58E4B663956CA8565078F5AE4430816CA65A1204A
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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

let caIdentification = angular.module('caIdentification', [
    'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','supplierfindform','partnumberfindform',
    'ponumberfindform', 'programfindform', 'projectfindform', 'factoryfindform', 'zoommemoform', 'locationfindform',
    'infodrilldownform', 'datasegmentfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.caidentification', {
                url: '/caidentification',
                template: '<caidentification></caidentification>',
                params: {
                    caParams : null,
                    caType : null,   //Used on create of new CA
                    amIdentificationParams: null,
                    casn : null,
                    caReturnState: null
                },
            });
    })
.directive('caidentification', caIdentificationComponent)
.factory('caIdentificationService', caIdentificationService.factory);

export default caIdentification;