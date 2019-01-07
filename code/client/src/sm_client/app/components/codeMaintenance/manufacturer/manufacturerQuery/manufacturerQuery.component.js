// LINT_TAG 846A97F27E3DAD97F622E36D0660AD5D004813116EE556FA3595071C79A8D99D
'use strict';
import template from './manufacturerQuery.html!text';
import controller from './manufacturerQuery.controller';

let manufacturerQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerQueryComponent;
