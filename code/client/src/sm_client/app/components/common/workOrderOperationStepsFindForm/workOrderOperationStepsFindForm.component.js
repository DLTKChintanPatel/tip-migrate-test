// LINT_TAG D6383BA360F0F2E01608AB51FF13C2AE67E2E612BBA36454FD195AD560C5F167
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './workOrderOperationStepsFindForm.html!text';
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