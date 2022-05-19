// LINT_TAG 56EA95CA2498766E45BEADEF1DD245412849FE2DB0A69867B05D463D49AD52D2
'use strict';
import template from './tmSkillLevelTraining.html-modified.js';
import controller from './tmSkillLevelTraining.controller';

let tmSkillLevelTrainingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillLevelTrainingComponent;
