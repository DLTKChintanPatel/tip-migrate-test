// LINT_TAG 984293B67319436E39D08FF41FE14C123DA8BB0698AE6A223266DF9AAAC7E31D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import exportLicensePartNumberRelComponent from './exportLicensePartNumberRel.component';
import exportLicensePartNumberRelService from './exportLicensePartNumberRel.svc';

import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

let exportLicensePartNumberRel = angular.module('exportLicensePartNumberRel', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'partnumberfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicensepartnumberrel', {
                url: '/exportlicensepartnumberrel',
                params: {
                    redirectToState: null
                },
                template: '<exportlicensepartnumberrel></exportlicensepartnumberrel>'
            });
    })
.directive('exportlicensepartnumberrel', exportLicensePartNumberRelComponent)
.factory('exportLicensePartNumberRelService', exportLicensePartNumberRelService.factory);

export default exportLicensePartNumberRel;