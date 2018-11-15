// LINT_TAG 34E3EDBDDCB9381068C90E88E4A56B11AAAE7138CFF45E9BFAB0AF25F2EE9BD6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
