'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import template from './zoomMemoForm.html-modified.js';
import controller from './zoomMemoForm.controller';

let zoomMemoFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '=',

		},
		bindToController: true
	};
};

export default zoomMemoFormComponent;