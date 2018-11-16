// LINT_TAG 15F6E1D165FA38FD6F169576AD1CC834B53B6BDED148D6D9320B5505C98339CE
'use strict';
import template from './amCommonCriteriaQuery.html!text';
import controller from './amCommonCriteriaQuery.controller';

let amCommonCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaQueryComponent;
