// LINT_TAG DC099A092844C52CD13BC32892AAB68F77F181425690D5A35B44946EF5C3FA49
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import fracasListComponent from './fracasList.component';
import fracasListService from './fracasList.svc';

let fracasList = angular.module('fracaslist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fracas.fracaslist', {
                "url":      '/fracaslist',
                "template": '<fracaslist></fracaslist>'
            });
    })
    .directive('fracaslist', fracasListComponent)
    .factory('fracasListService', fracasListService.factory);

export default fracasList;