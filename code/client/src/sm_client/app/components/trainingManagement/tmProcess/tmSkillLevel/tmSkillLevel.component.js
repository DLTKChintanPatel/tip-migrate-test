// LINT_TAG AF9145FBF8F89C93154E6E8F313F1D7ADAC91202225181864B19A5DD615303BC
'use strict';
import template from './tmSkillLevel.html-modified.js';
import controller from './tmSkillLevelState.controller';

let tmSkillLevelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillLevelComponent;
