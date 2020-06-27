// LINT_TAG 2CF3A318EB0C8AEFFFC6BB8994FB9D3D79AAAA0B753752AA38F2634CF0F1419C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import endUsePartModelComponent from './endUsePartModel.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import endUsePartModelQuery from './endUsePartModelQuery/endUsePartModelQuery';
import endUsePartModelList from './endUsePartModelList/endUsePartModelList';
import endUsePartModelFormView from './endUsePartModelFormView/endUsePartModelFormView';
import endUsePartModelService from './endUsePartModel.svc';
import endUsePartModelDomain from './endUsePartModel.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';
let endUsePartModel = angular.module('endUsePartModel', [
    'ui.router',
    'ui.bootstrap',
    endUsePartModelQuery.name,
    endUsePartModelList.name,
    endUsePartModelFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.endusepartmodel', {
                "abstract": true,
                "url":      '/endusepartmodel',
                "template": '<endusepartmodel></endusepartmodel>'
            });
    })
    .directive('endusepartmodel', endUsePartModelComponent)
    .factory('endUsePartModelDomain', endUsePartModelDomain.factory)
    .factory('endUsePartModelService', endUsePartModelService.factory);
export default endUsePartModel;
