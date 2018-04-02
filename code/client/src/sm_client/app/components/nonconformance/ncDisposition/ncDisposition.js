'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncDispositionComponent from './ncDisposition.component';
import ncDispositionService from './ncDisposition.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';

let ncDisposition = angular.module('ncdisposition', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'reassigneefindform','partnumberfindform', 'zoommemoform'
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