// LINT_TAG 4DB0D073E0012A7846DE663FB67A8EB5E77129BF6A901E62E8D84E3B946FC93D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
// import CorrectiveActionFindForm from '../../../common/correctiveActionFindForm/correctiveActionFindForm';
// import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import dmReleaseService from './dmRelease.svc';
import dmReleaseComponent from './dmRelease.component';
// import ReassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
let dmRelease = angular.module('dmRelease', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    // 'partnumberfindform',
    'zoommemoform',
    // 'reassigneefindform',
    // 'correctiveactionfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmrelease', {
                "url":      '/dmrelease',
                "template": '<dmrelease></dmrelease>'
            });
    })
    .directive('dmrelease', dmReleaseComponent)
    .factory('dmReleaseService', dmReleaseService.factory);

export default dmRelease;