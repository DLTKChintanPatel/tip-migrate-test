// LINT_TAG 6546F2CCE10EDAE54CA44DC97CB909DA419A6D1423322598FEFF52B298B6978B
'use strict';
import template from './riCriteriaClassification.html!text';
import controller from './riCriteriaClassificationState.controller';

let riCriteriaClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaClassificationComponent;