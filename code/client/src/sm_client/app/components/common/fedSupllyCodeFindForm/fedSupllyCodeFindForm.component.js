// LINT_TAG 6DDC12B076C2AD978124AECB7F28CA3E80D8640BAD15B73CBE5624F847990114
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './fedSupplyCodeFindForm.html!text';
import controller from './fedSupplyCodeFindForm.controller';

let fedSupplyCodeFindFormComponent = function(){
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

export default fedSupplyCodeFindFormComponent;