// LINT_TAG 8ADEDCA1BD50FEA0F97504636B18A648D53FCBBEE9A35A0CC641F0B681B76DE3
'use strict';
import template from './customerTypeList.html!text';
import controller from './customerTypeList.controller';

let customerTypeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerTypeListComponent;
