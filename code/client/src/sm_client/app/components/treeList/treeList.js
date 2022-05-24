'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import treeListComponent from './treeList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let treeListModule = angular.module('treeList', [
    'ui.router', 'ui.bootstrap', 'app.common'
])
.directive('tiptreelist', treeListComponent);

export default treeListModule;