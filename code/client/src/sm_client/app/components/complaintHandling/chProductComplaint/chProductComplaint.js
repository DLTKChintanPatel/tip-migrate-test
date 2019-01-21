// LINT_TAG 9298901AF0EA8EA0522CEFE0DE6D8595FCF88D947AA11ABDA090CC5FFA09448C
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
import StandardTextFindForm from '../../common/standardTextFindForm/standardTextFindForm';

let chProductComplaint = angular.module('chProductComplaint', [
	'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'zoommemoform', 'correctiveactionfindform', 'infodrilldownform', 'workorderfindform', 'partnumberfindform', 'locationfindform', 'contractfindform', 'projectfindform', 'alternatepartfindform', 'programfindform', 'standardtextfindform'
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