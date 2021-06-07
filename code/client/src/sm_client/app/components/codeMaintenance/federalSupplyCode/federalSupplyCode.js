// LINT_TAG 29C6648C95B8FEF9461A3E7709C057914DEBE3C8A9898208099075CA4050F1F2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import federalSupplyCodeComponent from './federalSupplyCode.component';
import 'angular-sanitize';
import federalSupplyCodeService from './federalSupplyCode.svc';
import federalSupplyCodeQuery from './federalSupplyCodeQuery/federalSupplyCodeQuery';
import federalSupplyCodeList from './federalSupplyCodeList/federalSupplyCodeList';
import federalSupplyCodeFormView from './federalSupplyCodeFormView/federalSupplyCodeFormView';
import federalSupplyCodeDomain from './federalSupplyCode.domain';
import 'angular-ui-sortable';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let federalSupplyCode = angular.module('federalsupplycode', [
    'ui.router',
    'ui.bootstrap',
    federalSupplyCodeQuery.name,
    federalSupplyCodeList.name,
    federalSupplyCodeFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.federalsupplycode', {
                "abstract": false,
                "url":      '/federalsupplycode',
                "params":   {
                    "accessType": null,
                },
                "template": '<federalsupplycode></federalsupplycode>'
            });
    })
    .directive('federalsupplycode', federalSupplyCodeComponent)
    .factory('federalsupplycodedomain', federalSupplyCodeDomain.factory)
    .factory('federalsupplycodeservice', federalSupplyCodeService.factory);
export default federalSupplyCode;