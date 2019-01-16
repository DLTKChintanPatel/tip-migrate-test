// LINT_TAG 40D134ADC2145E045988FE3D54C1BCA6EB242EB49993F1A3955C4B0F81F76424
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
	'ui.router','dx','ngSanitize','app.common', 'grid','partnumberfindform', 'zoommemoform', 'correctiveactionfindform', 'infodrilldownform', 'workorderfindform', 'partnumberfindform', 'locationfindform', 'contractfindform', 'projectfindform', 'alternatepartfindform', 'programfindform'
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