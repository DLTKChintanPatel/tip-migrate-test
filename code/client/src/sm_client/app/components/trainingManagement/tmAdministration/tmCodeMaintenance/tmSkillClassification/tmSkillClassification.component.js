// LINT_TAG 79DCA6819A19531D9F4E3234458D05DE90037F81B42421532F7851D4142C3B64
'use strict';
import template from './tmSkillClassification.html!text';
import controller from './tmSkillClassification.controller';

let tmSkillClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillClassificationComponent;