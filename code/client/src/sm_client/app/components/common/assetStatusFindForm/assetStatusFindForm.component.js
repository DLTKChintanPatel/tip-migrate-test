// LINT_TAG B09A1F7EC8956A474BDD0B90E10F15DB3E6E9515D993C440A9B7D931613400BC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './assetStatusFindForm.html!text';
import controller from './assetStatusFindForm.controller';

let assetStatusFindFormComponent = function(){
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

export default assetStatusFindFormComponent;
