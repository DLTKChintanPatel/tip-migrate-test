// LINT_TAG 4D2C8B4B8BA8B9FBFF96B87A9B6B320F26857C1E341A140C892AC2A7F0948E0D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import potentialAreasOfImpactFindFormComponent from './potentialAreasOfImpactFindForm.component';

let potentialAreasOfImpactFindFormModule = angular.module('potentialareasofimpactfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tippotentialareasofimpactfindform', potentialAreasOfImpactFindFormComponent);

export default potentialAreasOfImpactFindFormModule;