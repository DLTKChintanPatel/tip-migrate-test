// LINT_TAG BEE795F3D65F8878B72FC628A96789CC9ED2A2F1754BD087F44B368F6783A305
'use strict';
import template from './tmTrainingMethod.html!text';
import controller from './tmTrainingMethod.controller';

let tmTrainingMethodComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodComponent;