// LINT_TAG D229F0E3FC9C8F0F6960E270080CB5868007232784AA3F2334920E8C5BBBB92B
'use strict';

import template from './countryCodeQuery.html!text'
import controller from './countryCodeQuery.controller'; 
// var template = require('./countryCodeQuery.html!text');


let countryCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default countryCodeQueryComponent;
