// import 'DevExpress/css/dx.common.css!';
// import '../../styles/devExTheme.css!';

import angular from 'angular';
import assetmanagement from './assetmanagement/assetmanagement';
import DataService from '../common/dataservice/dataService';
import waiting from './waiting/waiting';
import error from './error/error';
import ComponentController from './components.controller';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './grid/grid';

export default angular.module('app.components', [
    assetmanagement.name,
    waiting.name, 'ui.bootstrap',
    error.name,
    'app.common', 'grid','dx'
    ])
    .controller('ComponentController', ComponentController);
