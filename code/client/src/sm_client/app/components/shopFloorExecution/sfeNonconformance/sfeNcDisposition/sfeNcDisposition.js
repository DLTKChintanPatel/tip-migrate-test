'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ReassigneeFindForm from '../../../common/reassigneeFindForm/reassigneeFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
// import ncDispositionComponent from './ncDisposition.component';
import ncDispositionService from '../../../nonconformance/ncDisposition/ncDisposition.svc';
// merged in from .component.js
import controller from '../../../nonconformance/ncDisposition/ncDisposition.controller';
import template from './sfeNcDisposition.html!text';

let ncDispositionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

let ncDisposition = angular.module('sfeNcDisposition', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'reassigneefindform','partnumberfindform', 'zoommemoform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfenonconformance.sfencdisposition', {
                url: '/sfencdisposition',
                template: '<sfencdisposition></sfencdisposition>'
            });
    })
.directive('sfencdisposition', ncDispositionComponent)
.factory('ncDispositionService', ncDispositionService.factory);

export default ncDisposition;
// export default ncDispositionComponent;