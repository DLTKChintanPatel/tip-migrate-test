// LINT_TAG 4659DB72FCDE2C7CA6F5C95A053A66E2DEEAB5761B55609E518EB75CAB35A57C
'use strict';
import template from './riCriteriaClassificationList.html!text';
import controller from './riCriteriaClassificationList.controller';

let riCriteriaClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaClassificationListComponent;
