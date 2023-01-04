'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import template from './zoomImage.html-modified.js';
import controller from './zoomImage.controller';

let zoomImageComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
			pagescope: '=',
			visableimage: '=',
		},
		bindToController: true
	};
};

export default zoomImageComponent;