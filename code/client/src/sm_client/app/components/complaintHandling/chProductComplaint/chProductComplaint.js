// LINT_TAG F6C4AEB5FA165C4D97D0B6AEA9BB2E463E79C71CAEEFEDFE911EBFA1F9E8B071
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import CorrectiveActionFindForm from '../../common/correctiveActionFindForm/correctiveActionFindForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import chProductComplaintService from './chProductComplaint.svc';
import chProductComplaintComponent from './chProductComplaint.component';
// import StandardTextFindForm from '../../common/standardTextFindForm/standardTextFindForm';
// import loginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';

let chProductComplaint = angular.module('chProductComplaint', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'partnumberfindform', 'zoommemoform', 'correctiveactionfindform',
    'workorderfindform', 'locationfindform', 'contractfindform', 'projectfindform', 'alternatepartfindform', 'programfindform',
    // loginIdFindForm.name, 'infodrilldownform', 'standardtextfindform',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.complainthandling.chproductcomplaint', {
                "url":      '/chproductcomplaint',
                "template": '<chproductcomplaint></chproductcomplaint>'
            });
    })
    .directive('chproductcomplaint', chProductComplaintComponent)
    .factory('chProductComplaintService', chProductComplaintService.factory);

export default chProductComplaint;