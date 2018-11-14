// LINT_TAG E6E63E226684F370B4EDB18DE72031EFEEF621115B10AC83F9285EACE5A33CC9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './caStdTextsFindForm.html!text';
import controller from './caStdTextsFindForm.controller';

let caStdTextsFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default caStdTextsFindFormComponent;
