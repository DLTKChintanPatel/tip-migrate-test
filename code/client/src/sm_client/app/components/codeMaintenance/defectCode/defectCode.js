// LINT_TAG 36D5EEE787A6691F6BA4747200A6301A984DEC8504BFCC5BF04570AB17865FC8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import defectCodeComponent from './defectCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import defectCodeService from './defectCode.svc';
import defectCodeQuery from './defectCodeQuery/defectCodeQuery';
import defectCodeList from './defectCodeList/defectCodeList';
import defectCodeFormView from './defectCodeFormView/defectCodeFormView';
import defectCodeDomain from './defectCode.domain';

import 'angular-ui-sortable';

let defectCode = angular.module('defectcode', [
    'ui.router',
    'ui.bootstrap',
    defectCodeQuery.name,
    defectCodeList.name,
    defectCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectcode', {
                abstract: false,
                url: '/defectcode',
                params: {
                    accessType: null,
                },
                template: '<defectcode></defectcode>'
            });
    })
.directive('defectcode', defectCodeComponent)
.factory('defectcodedomain', defectCodeDomain.factory)
.factory('defectcodeservice', defectCodeService.factory)
export default defectCode;