// LINT_TAG FC9773D360A2E54154924BC030C0120BCA5D577165E15F0CFB05247F79D3DE58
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
