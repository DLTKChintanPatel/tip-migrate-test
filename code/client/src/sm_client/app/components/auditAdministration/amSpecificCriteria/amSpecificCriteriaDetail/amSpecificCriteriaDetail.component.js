// LINT_TAG 5BFAE9A015D77B80AD9C239AF20A04D5142E31FA0C301F24E70810068873C41C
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
