// LINT_TAG BEE795F3D65F8878B72FC628A96789CC9ED2A2F1754BD087F44B368F6783A305
'use strict';
import template from './tmTrainingType.html!text';
import controller from './tmTrainingType.controller';

let tmTrainingTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingTypeComponent;