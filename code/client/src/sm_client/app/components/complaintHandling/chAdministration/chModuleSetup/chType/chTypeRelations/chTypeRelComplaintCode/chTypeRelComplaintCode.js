// LINT_TAG 3365417918C9031CD972E09FFB1C48EA8D0B942ACC0FA4493606A29DF93D427
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeRelComplaintCodeComponent from './chTypeRelComplaintCode.component';
import chTypeRelComplaintCodeService from './chTypeRelComplaintCode.svc';
import complaintCodeFindForm from '../../../../../../common/complaintCodeFindForm/complaintCodeFindForm';

let chTypeRelComplaintCode = angular.module('chTypeRelComplaintCode', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        complaintCodeFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtyperelations.chtyperelcomplaintcode', {
                url: '/chtyperelcomplaintcode',
                template: '<chtyperelcomplaintcode></chtyperelcomplaintcode>'
            });
    })
    .directive('chtyperelcomplaintcode', chTypeRelComplaintCodeComponent)
    .factory('chTypeRelComplaintCodeService', chTypeRelComplaintCodeService.factory);

export default chTypeRelComplaintCode;