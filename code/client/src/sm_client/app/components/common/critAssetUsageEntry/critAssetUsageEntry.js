// LINT_TAG E958964B6B7EA394EE5053E10FFF596D9691DC11FD1D657DB0F82C40C19E5C1A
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