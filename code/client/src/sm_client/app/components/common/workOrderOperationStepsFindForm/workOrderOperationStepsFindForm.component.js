// LINT_TAG A4DE6FC26399DC5AE728D2652A6DCF6D1C3DC496A116A37455454A6AEC3904A3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './workOrderOperationStepsFindForm.html-modified.js';
import controller from './workOrderOperationStepsFindForm.controller';

let workOrderOperationStepsFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default workOrderOperationStepsFindFormComponent;