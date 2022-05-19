// LINT_TAG 34642D7D937591316DBD35A7F3FF506D4DDC46470770DB0FAC14B6F38FBA2F5A
'use strict';
import template from './costWorkTypeQuery.html-modified.js';
import controller from './costWorkTypeQuery.controller';

let costWorkTypeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeQueryComponent;
