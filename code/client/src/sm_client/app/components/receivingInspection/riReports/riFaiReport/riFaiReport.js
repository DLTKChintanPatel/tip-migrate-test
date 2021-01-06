// LINT_TAG D970C4C398EFD5130A0C7470E574E58B3B1010957F432344B23332A5BE6BD928
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';

import RiFaiReportComponent from './riFaiReport.component';
import RiFaiReportService from './riFaiReport.svc';
import RiFaiReportDomain from './riFaiReport.domain';

import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import ManufacturerFindForm from '../../../common/manufacturerFindForm/manufacturerFindForm';
import SupplierFindForm from '../../../common/supplierFindForm/supplierFindForm';
import messageDialogboxService from '../../../../components/messageDialogBox/messageDialogBox';

let riFaiReport = angular.module('app.rifaireport', [
    'ui.router', 'ngSanitize', 'app.common', 'partnumberfindform', 'manufacturerfindform', 'supplierfindform', messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rifaireport', {
                "abstract": false,
                "url":      '/rifaireport',
                "template": '<rifaireport></rifaireport>'
            });
    })
    .directive('rifaireport', RiFaiReportComponent)
    .factory('riFaiReportService', RiFaiReportService.factory)
    .factory('riFaiReportDomain', RiFaiReportDomain.factory);

export default riFaiReport;