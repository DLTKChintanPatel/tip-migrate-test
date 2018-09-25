// LINT_TAG 637C5BF3E73238605EC32FAE79560DFB0BD40052227E3590093087E99CE7A951
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './binLocationFindForm.html!text';
import controller from './binLocationFindForm.controller';

let binLocationFindFormComponent = function(){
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

export default binLocationFindFormComponent;