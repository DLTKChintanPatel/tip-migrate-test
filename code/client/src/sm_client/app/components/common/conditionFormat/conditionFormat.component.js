'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './conditionFormat.html-modified.js';
import controller from './conditionFormat.controller';

let conditionFormatComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			'lang': '=',
			'pagescope': '=',
			'queryType': '=',
			'accessName': '=',
			'useDefault': '=',
			'loadFunction': '='
		},
		bindToController: true
	};
};

export default conditionFormatComponent;