// LINT_TAG 63D9611724FF6FD98C35480CBFB2792E66D8112E8AFD32A7CE07EF86115C01BC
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