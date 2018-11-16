// LINT_TAG A63A2995301B6D73433A51668F644167D4E5E71D41CB4734E88694D23B0D11E5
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
