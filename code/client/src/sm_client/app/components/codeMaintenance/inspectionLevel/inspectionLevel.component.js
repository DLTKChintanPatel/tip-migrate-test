// LINT_TAG C17FF9D5D986D01150F227B700F41DF315A5BE7A379BFB4DE46E2A813D5A2680
'use strict';
import template from './inspectionLevel.html!text';
import controller from './inspectionLevelState.controller';

let inspectionLevelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default inspectionLevelComponent;