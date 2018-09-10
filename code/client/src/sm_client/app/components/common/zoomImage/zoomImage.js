'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import zoomImageComponent from './zoomImage.component';

let zoomImageModule = angular.module('zoomimage', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipzoomimage', zoomImageComponent);

export default zoomImageModule;