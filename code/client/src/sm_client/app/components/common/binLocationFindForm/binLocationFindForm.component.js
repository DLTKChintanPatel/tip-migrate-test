// LINT_TAG 6586663FC8054E18345996BE576BAFF57145548B50C29F2EC3860E34F9B89611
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