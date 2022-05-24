'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './commodityFindForm.html-modified.js';
import controller from './commodityFindForm.controller';

let commodityFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '=',
            // clickOkFunction: '&clickOkParentFunction'
		},
		bindToController: true
	};
};

export default commodityFindFormComponent;
