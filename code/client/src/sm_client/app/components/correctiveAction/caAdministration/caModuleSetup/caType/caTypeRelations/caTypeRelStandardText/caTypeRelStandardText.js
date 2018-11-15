// LINT_TAG 17A63BA6AC6ECD56D48A999380351ADB2A3665A8508FC3BA7365ED62CEA2DFD4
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
