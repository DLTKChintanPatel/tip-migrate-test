// LINT_TAG 3066F905FFEC50CCF9BBEF9FB4A3AFBB5B7AEAB51969D845B7BE294378148AE5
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
            .state('app.documentmanagement.dmrelease', {
                url: '/dmrelease',
                template: '<dmrelease></dmrelease>'
            });
    })
.directive('dmrelease', dmReleaseComponent)
.factory('dmReleaseService', dmReleaseService.factory);

export default dmRelease;