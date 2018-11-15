// LINT_TAG 591526C47A4CCF0E6ABF24BA263D6CC3863E37660578C581A8C89A27473EBBCB
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../../../grid/grid';
import caIdentificationService from '../../../../../caIdentification/caIdentification.svc';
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
import template from '../../../../../caIdentification/caIdentification.html!text';
import controller from '../../../../../caIdentification/caIdentification.controller';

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

let caIdentification = angular.module('caTypeUiConfigCaIdentification', [
    'ui.router','dx','ngSanitize','app.common', 'grid','reassigneefindform','supplierfindform','partnumberfindform',
    'ponumberfindform', 'programfindform', 'projectfindform', 'factoryfindform', 'zoommemoform', 'locationfindform',
    'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catypeuiconfig.caidentification', {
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
.directive('catypeuiconfigcaidentification', caTypeUiConfigCaIdentificationComponent)
.factory('caIdentificationService', caIdentificationService.factory);

export default caIdentification;