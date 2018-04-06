'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import TipAdminUIDrawer from '../../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../../common/tipqaUi/tipqaUi';
import ReassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import PoNumberFindForm from '../../../common/poNumberFindForm/poNumberFindForm';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
// import ncIdentificationComponent from './ncIdentification.component';
import ncIdentificationService from '../../../nonconformance/ncIdentification/ncIdentification.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncIdentification/ncIdentification.controller';
import template from './sfeNcIdentification.html!text';


let ncIdentificationComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let ncIdentification = angular.module('sfeNcIdentification', [
    'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','supplierfindform','partnumberfindform',
    'ponumberfindform', 'zoommemoform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfencidentification', {
                url: '/sfencidentification',
                template: '<sfencidentification></sfencidentification>',
                params: {
                    ncType : null,   //Used on create of new NC
                    ncsn: null,
                },
            });
    })
.directive('sfencidentification', ncIdentificationComponent)
.factory('ncIdentificationService', ncIdentificationService.factory);

export default ncIdentification;
// export default ncIdentificationComponent;
