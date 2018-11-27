// LINT_TAG E95090728B1D86A2A675A7B6337F2CFC900E64AC2194E4B8BA1271DB88F87E5F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import ncDispositionService from './ncDisposition.svc';
import ncDispositionComponent from './ncDisposition.component';


let ncDisposition = angular.module('ncdisposition', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'partnumberfindform', 'zoommemoform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncdisposition', {
                url: '/ncdisposition',
                template: '<ncdisposition></ncdisposition>'
            });
    })
.directive('ncdisposition', ncDispositionComponent)
.factory('ncDispositionService', ncDispositionService.factory);

export default ncDisposition;