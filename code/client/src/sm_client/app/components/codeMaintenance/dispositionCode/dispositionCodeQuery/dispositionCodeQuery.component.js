// LINT_TAG A7E7F27E0FF700DB93DC47A48C2BFBF7DFDD6771C13079F5304AAC86F61FCEFD
'use strict';
import template from './dispositionCodeQuery.html!text';
import controller from './dispositionCodeQuery.controller';

let dispositionCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeQueryComponent;
