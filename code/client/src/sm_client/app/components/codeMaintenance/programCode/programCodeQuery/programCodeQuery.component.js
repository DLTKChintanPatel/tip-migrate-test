// LINT_TAG EB8310D62E26D58368DDBAC41ABD30A77E4D1C80B8213D78E49A0A7CCD5C830C
'use strict';
import template from './programCodeQuery.html!text';
import controller from './programCodeQuery.controller';

let programCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeQueryComponent;
