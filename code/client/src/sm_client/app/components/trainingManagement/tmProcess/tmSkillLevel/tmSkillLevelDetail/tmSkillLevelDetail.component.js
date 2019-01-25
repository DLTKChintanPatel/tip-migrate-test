// LINT_TAG 538E07703606E734502BF8D430701F622D147E0B59A6D51D5F8C00C82CE75775
'use strict';
import template from './tmSkillLevelDetail.html!text';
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
