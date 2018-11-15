// LINT_TAG A996AD85ABC720DC37BE474C4389055282E12149B705DB0C5B197B23F48B09CC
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
