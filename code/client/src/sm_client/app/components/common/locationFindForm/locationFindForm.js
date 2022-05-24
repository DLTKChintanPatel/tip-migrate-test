'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import locationFindFormComponent from './locationFindForm.component';
import loginIdFindForm from '../loginIdFindForm/loginIdFindForm';

let locationFindFormModule = angular.module('locationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'loginidfindform'
])
.directive('tiplocationfindform', locationFindFormComponent);

export default locationFindFormModule;