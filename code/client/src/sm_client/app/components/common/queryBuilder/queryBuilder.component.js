'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './queryBuilder.html!text';
import controller from './queryBuilder.controller';

let queryBuilderComponent = function(){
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

export default queryBuilderComponent;

        