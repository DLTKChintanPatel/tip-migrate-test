// LINT_TAG 16E3BB3DA56F49FDBE9175F5B53F150B7D761131796538B792CFB75165A07B90
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelStandardTextComponent from './rskTypeRelStandardText.component';
import rskTypeRelStandardTextService from './rskTypeRelStandardText.svc';
import caStdTextsFindFormModule from '../../../../../../common/caStdTextsFindForm/caStdTextsFindForm';

let rskTypeRelStandardText = angular.module('rskTypeRelStandardText', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        caStdTextsFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelstandardtext', {
                url: '/rsktyperelstandardtext',
                template: '<rsktyperelstandardtext></rsktyperelstandardtext>'
            });
    })
    .directive('rsktyperelstandardtext', rskTypeRelStandardTextComponent)
    .factory('rskTypeRelStandardTextService', rskTypeRelStandardTextService.factory);

export default rskTypeRelStandardText;
