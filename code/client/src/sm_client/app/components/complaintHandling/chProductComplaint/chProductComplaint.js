// LINT_TAG 6AA394EC0143681D5594D15124BD3365F74D24C09BF61DD259E0F447BC4B9F79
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
import CorrectiveActionFindForm from '../../common/correctiveActionFindForm/correctiveActionFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import chProductComplaintService from './chProductComplaint.svc';
import chProductComplaintComponent from './chProductComplaint.component';

let chProductComplaint = angular.module('chProductComplaint', [
	'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'zoommemoform', 'correctiveactionfindform', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chproductcomplaint', {
                url: '/chproductcomplaint',
                template: '<chproductcomplaint></chproductcomplaint>'
            });
    })
.directive('chproductcomplaint', chProductComplaintComponent)
.factory('chProductComplaintService', chProductComplaintService.factory);

export default chProductComplaint;