// LINT_TAG ECFE0D599AF2F317CDA860990DCC4DBA1204F603A2AB1C46FBC982474D274AF7
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmTypeCommentsComponent from './cmTypeComments.component';
import cmTypeCommentsService from './cmTypeComments.svc';

let cmTypeComments = angular.module('cmTypeComments', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cmtype.cmtypecomments', {
                "url":      '/cmtypecomments',
                "template": '<cmtypecomments></cmtypecomments>'
            });
    })
    .directive('cmtypecomments', cmTypeCommentsComponent)
    .factory('cmTypeCommentsService', cmTypeCommentsService.factory);

export default cmTypeComments;