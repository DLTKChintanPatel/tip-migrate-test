'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import zoomZoomImageComponent from './zoomZoomImage.component';

let zoomZoomImageModule = angular.module('zoomzoomimage', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipzoomzoomimage', zoomZoomImageComponent);

export default zoomZoomImageModule;