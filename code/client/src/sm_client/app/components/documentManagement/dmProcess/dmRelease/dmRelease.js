// LINT_TAG 616F7AB3E82CB6A2BB42702AEC3B23F240FE1D8997F42E3002F0D219611B0090
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
import CorrectiveActionFindForm from '../../../common/correctiveActionFindForm/correctiveActionFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import dmReleaseService from './dmRelease.svc';
import dmReleaseComponent from './dmRelease.component';
import ReassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
let dmRelease = angular.module('dmRelease', [
	'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'zoommemoform', 'reassigneefindform','correctiveactionfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmrelease', {
                url: '/dmrelease',
                template: '<dmrelease></dmrelease>'
            });
    })
.directive('dmrelease', dmReleaseComponent)
.factory('dmReleaseService', dmReleaseService.factory);

export default dmRelease;