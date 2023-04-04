// LINT_TAG 6AD9980E29B2EB8F78DE03B1C9EF3040855D673687DA07E4C1B24F376C404B8F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ca6mPopUpComponent from './ca6mPopUp.component';
import treeList from "../../treeList/treeList";
import messageDialogBox from "../../messageDialogBox/messageDialogBox";

let ca6mPopUpModule = angular.module('ca6mpopup', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name,
    treeList.name,
    messageDialogBox.name
])
    .directive('tipca6mpopup', ca6mPopUpComponent);

export default ca6mPopUpModule;