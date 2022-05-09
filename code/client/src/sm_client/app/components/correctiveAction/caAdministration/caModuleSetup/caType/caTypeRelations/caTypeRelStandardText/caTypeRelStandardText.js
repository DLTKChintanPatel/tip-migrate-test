// LINT_TAG 16E3BB3DA56F49FDBE9175F5B53F150B7D761131796538B792CFB75165A07B90
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import caTypeRelStandardTextComponent from './caTypeRelStandardText.component';
import caTypeRelStandardTextService from './caTypeRelStandardText.svc';
import caStdTextsFindFormModule from '../../../../../../common/caStdTextsFindForm/caStdTextsFindForm';

let caTypeRelStandardText = angular.module('caTypeRelStandardText', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        caStdTextsFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catyperelstandardtext', {
                url: '/catyperelstandardtext',
                template: '<catyperelstandardtext></catyperelstandardtext>'
            });
    })
    .directive('catyperelstandardtext', caTypeRelStandardTextComponent)
    .factory('caTypeRelStandardTextService', caTypeRelStandardTextService.factory);

export default caTypeRelStandardText;
