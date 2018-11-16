// LINT_TAG 3BF80864ED4358F95BF061F3F37B7A0E1BC2FE93C79D7CAFC095B340C3F1C8B5
'use strict';
import template from './RIInitiation.html!text';
import controller from './RIInitiation.controller';

let RIInitiationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			okfunction: '@',
		},
		bindToController: true
	};
};

export default RIInitiationComponent;
