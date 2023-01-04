// LINT_TAG BE563FA9C1AC2EB55AD8FFEDF6BDDBD5A33C68BC2B3605C029FE8C68A6B95A09
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './stockRoomFindForm.html-modified.js';
import controller from './stockRoomFindForm.controller';

let stockRoomFindFormComponent = function(){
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

export default stockRoomFindFormComponent;