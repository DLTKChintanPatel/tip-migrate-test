// LINT_TAG 4788E14D7D5D671DE4866B797B8DD434E17D24ED5D48908186D7FD0EE969D7A5
'use strict';
import template from './tmSkillLevelDetail.html-modified.js';
import controller from './tmSkillLevelDetail.controller';

let tmSkillLevelDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillLevelDetailComponent;
