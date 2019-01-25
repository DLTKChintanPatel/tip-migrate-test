// LINT_TAG F760EE909DD92B4079DFE4CB02D8E57FDD2A820242176755A03AA2754087E0C1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './assetLimitaionFindForm.html!text';
import controller from './assetLimitaionFindForm.controller';

let assetLimitaionFindFormComponent = function(){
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

export default assetLimitaionFindFormComponent;
