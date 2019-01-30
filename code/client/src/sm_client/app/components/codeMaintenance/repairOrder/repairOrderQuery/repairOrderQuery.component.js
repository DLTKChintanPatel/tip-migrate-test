// LINT_TAG 2F61F165D76657D6FFF5ED1344F1D4DCBD1C0553D233EE20E4FFF3ECD5EB7707
'use strict';
import template from './repairOrderQuery.html!text';
import controller from './repairOrderQuery.controller';

let repairOrderQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderQueryComponent;
