// LINT_TAG B7FFBF4D5C86D8E9EA82673B2C9AE34655004E1216685FCA32AC0FB2AEF38B4
'use strict';
import template from './loginIdDetails.html!text';
import controller from './loginIdDetails.controller';

let loginIdDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default loginIdDetailsComponent;