// LINT_TAG 2A1FDAEA0BD9C5098E0F28382D38A1AF6EE75942C9151FB1AA2E6A0C1BB79BC5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import critAssetUsageEntryComponent from './critAssetUsageEntry.component';
import assetNumberFindForm  from '../../common/assetNumberFindForm/assetNumberFindForm';

let critAssetUsageEntryModule = angular.module('tipcritassetusageentry', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar',
    assetNumberFindForm.name,
])
    .directive('tipcritassetusageentry', critAssetUsageEntryComponent);

export default critAssetUsageEntryModule;