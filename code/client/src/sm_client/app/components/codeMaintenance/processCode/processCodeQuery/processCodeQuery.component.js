// LINT_TAG 3319EF9BEE82F72B9F8E8227AEF8C748C01409C61E42C96B34BB2774B29A38CE
'use strict';
import template from './processCodeQuery.html-modified.js';
import controller from './processCodeQuery.controller';

let processCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeQueryComponent;
