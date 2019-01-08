// LINT_TAG D538E0AF4707D5A15B8E01DFEB0B84D22EBFED2C54EC4A65266FA0837CF5700F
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