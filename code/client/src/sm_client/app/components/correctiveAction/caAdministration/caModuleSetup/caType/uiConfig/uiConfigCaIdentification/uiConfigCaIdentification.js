// LINT_TAG 65B85EF95966B7DDB936125A66B0BD8970C69D87802D51C670AC239B5478F63D
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caIdentificationService from '../../../../../caIdentification.svc';
import TipAdminUIDrawer from '../../../../../../common/adminUiDrawer/adminUiDrawer';
import ReassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';
import TipqaUi from '../../../../../../common/tipqaUi/tipqaUi';
import SupplierFindForm from '../../../../../../common/supplierFindForm/supplierFindForm';
import PartNumberFindForm from '../../../../../../common/partNumberFindForm/partNumberFindForm';
import PoNumberFindForm from '../../../../../../common/poNumberFindForm/poNumberFindForm';
import ProgramFindForm from '../../../../../../common/programFindForm/programFindForm';
import ProjectFindForm from '../../../../../../common/projectFindForm/projectFindForm';
import FactoryFindForm from '../../../../../../common/factoryFindForm/factoryFindForm';
import LocationFindForm from '../../../../../../common/locationFindForm/locationFindForm';
import ZoomMemoForm from '../../../../../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../../../../../common/infoDrilldownForm/infoDrilldownForm';
import template from '../../../../../caIdentification.html!text';
import controller from '../../../../../caIdentification.controller';

let caTypeUiConfigCaIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let caIdentification = angular.module('caTypeUiSetupCaIdentification', [
    'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','supplierfindform','partnumberfindform',
    'ponumberfindform', 'programfindform', 'projectfindform', 'factoryfindform', 'zoommemoform', 'locationfindform',
    'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.caType.catypeuisetup.caidentification', {
                url: '/caidentification',
                template: '<caidentification></caidentification>',
                params: {
                    caParams : null,
                    caType : null,   //Used on create of new CA
                    amIdentificationParams: null,
                    casn : null,
                },
            });
    })
.directive('catypeuisetupcaidentification', caTypeUiConfigCaIdentificationComponent)
.factory('caIdentificationService', caIdentificationService.factory);

export default caIdentification;