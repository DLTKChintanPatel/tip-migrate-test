// LINT_TAG 6BC74207BC6D8B38B0CF21E1F0EC7CDEB683717755FD0A78DAC0232E1D5E8FE7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './sfeMultiOpClock.html-modified.js';
import controller from './sfeMultiOpClock.controller';

let sfeMultiOpClockComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			lang: '=',
			pagescope: '=',
		},
		bindToController: true
	};
};

export default sfeMultiOpClockComponent;
