// LINT_TAG 3DCFBAF9E1A07909830F03CB5F5BB8E1A99CF220613CC186660382CCE52910F3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import massReassCommForNcCaComponent from './massReassCommForNcCa.component';
import reassigneeFindForm from '../reassigneeFindForm/reassigneeFindForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let massReassCommForNcCaModule = angular.module('massreasscommforncca', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'reassigneefindform', messageDialogBox.name
])
    .directive('tipmassreasscommforncca', massReassCommForNcCaComponent);

export default massReassCommForNcCaModule;