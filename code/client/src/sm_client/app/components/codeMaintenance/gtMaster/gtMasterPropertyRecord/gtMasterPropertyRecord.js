// LINT_TAG FFF55CBD585A86760A16D0A360761D5DCB40935D03624F65A1FDA7E233930733
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterPropertyRecordComponent from './gtMasterPropertyRecord.component';
import gtMasterPropertyRecordService from './gtMasterPropertyRecord.svc';
import fedSupllyClassificationFindForm from './../../../common/fedSupllyClassificationFindForm/fedSupllyClassificationFindForm';
import FedSupllyCodeFindForm from './../../../common/fedSupllyCodeFindForm/fedSupllyCodeFindForm';
import assetClassifictaionFindForm from './../../../common/assetClasificationFindForm/assetClasificationFindForm';
let gtMasterPropertyRecord = angular.module('gtMasterPropertyRecord', [
	'ui.router','dx','ngSanitize','app.common', 'grid', fedSupllyClassificationFindForm.name, FedSupllyCodeFindForm.name, assetClassifictaionFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterpropertyrecord', {
                url: '/gtmasterpropertyrecord',
                template: '<gtmasterpropertyrecord></gtmasterpropertyrecord>'
            });
    })
.directive('gtmasterpropertyrecord', gtMasterPropertyRecordComponent)
.factory('gtMasterPropertyRecordService', gtMasterPropertyRecordService.factory);

export default gtMasterPropertyRecord;
