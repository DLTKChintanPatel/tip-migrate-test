// LINT_TAG 380401584787D2812AFFDF843D43E53714D0F5CD045767A6A97097C921A797E5
'use strict';
import template from './amSpecificCriteriaDetail.html!text';
import controller from './amSpecificCriteriaDetail.controller';

let amSpecificCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaDetailComponent;
