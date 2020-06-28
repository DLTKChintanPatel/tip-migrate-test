// LINT_TAG 1DA2A7526BAFD04812EAB749AED481AB2B599D9966EEDD441CAFD2BD93368111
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
import endUsePartModelLoginIdRelation from './endUsePartModelLoginIdRelation/endUsePartModelLoginIdRelation';

import 'angular-ui-sortable';
let endUsePartModel = angular.module('endUsePartModel', [
    'ui.router',
    'ui.bootstrap',
    endUsePartModelQuery.name,
    endUsePartModelList.name,
    endUsePartModelFormView.name,
    messageDialogBox.name,
    endUsePartModelLoginIdRelation.name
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
