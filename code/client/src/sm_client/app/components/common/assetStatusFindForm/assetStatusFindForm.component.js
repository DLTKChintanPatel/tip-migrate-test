// LINT_TAG AF99B5F28D8F2802F6265136947CED5CECCCEFCA25031BB3DFA7C68B35B584D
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
