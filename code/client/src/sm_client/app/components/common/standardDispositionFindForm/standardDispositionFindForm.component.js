// LINT_TAG 3FB07F4067AEC0FE0EB99A492DEDB21C6773EC05AD5BEBE423F72E3ABFE54132
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './standardDispositionFindForm.html-modified.js';
import controller from './standardDispositionFindForm.controller';

let standardDispositionFindFormComponent = function(){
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

export default standardDispositionFindFormComponent;