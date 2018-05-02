'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ipCreateFormComponent from './ipCreateForm.component';
import LocationFindForm from '../locationFindForm/locationFindForm.controller';
import ProgramFindForm from '../programFindForm/programFindForm.controller';

let ipCreateFormModule = angular.module('ipcreateform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 
    'locationfindform', 'programfindform'
])
.directive('tipipcreateform', ipCreateFormComponent);

export default ipCreateFormModule;