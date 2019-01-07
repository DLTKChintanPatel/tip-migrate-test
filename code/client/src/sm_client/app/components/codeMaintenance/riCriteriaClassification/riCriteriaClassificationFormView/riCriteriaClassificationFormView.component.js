// LINT_TAG BD40CE458E0CD9EC1F26363730DE8EC8901A680D8F28344DD6A2090FBEB97E95
'use strict';
import template from './riCriteriaClassificationFormView.html!text';
import controller from './riCriteriaClassificationFormView.controller';

let riCriteriaClassificationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaClassificationFormViewComponent;
