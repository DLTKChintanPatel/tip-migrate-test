// LINT_TAG F3707A2A6F1D4C653F16FA01552233B44D338E918CA271ED870B15AB0ADB2DAB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './copyMultiNcForm.html-modified.js';
import controller from './copyMultiNcForm.controller';

let copyMultiNcFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '=',
           
		},
		bindToController: true
	};
};

export default copyMultiNcFormComponent;