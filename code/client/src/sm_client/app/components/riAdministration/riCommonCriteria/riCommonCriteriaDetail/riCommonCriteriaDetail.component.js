'use strict';
import template from './riCommonCriteriaDetail.html!text';
import controller from './riCommonCriteriaDetail.controller';

let riCommonCriteriaDetailsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaDetailsComponent;
