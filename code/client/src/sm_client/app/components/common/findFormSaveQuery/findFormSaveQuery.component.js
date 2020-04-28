'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './findFormSaveQuery.html!text';
import controller from './findFormSaveQuery.controller';

let findFormSaveQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
            findformname: '=',
            pagescope: '=',
           
		},
		bindToController: true
	};
};

export default findFormSaveQueryComponent;