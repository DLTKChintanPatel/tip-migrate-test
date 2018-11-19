// LINT_TAG EBA3053813C8B75217B1607CF0AE10A5A141EA1DFBBD15C743ECE2D81B198F0F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caLetterComponent from './caLetter.component';
import caLetterService from './caLetter.svc';

let caLetter = angular.module('caLetter', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.caletter', {
                url: '/caletter',
                template: '<caletter></caletter>'
            });
    })
    .directive('caletter', caLetterComponent)
    .factory('caLetterService', caLetterService.factory);

export default caLetter;