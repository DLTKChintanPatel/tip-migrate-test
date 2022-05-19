// LINT_TAG A2CE13F2EDF548CFE8A8CE857080FED3F17C9CD3621FF6870ADF5334F73430BE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './assetLimitaionFindForm.html-modified.js';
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
