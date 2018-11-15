// LINT_TAG 1C3634415423209BFEBAF3DE55AC445A0D02F92A5CAE004573BA163996A1CE2A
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
