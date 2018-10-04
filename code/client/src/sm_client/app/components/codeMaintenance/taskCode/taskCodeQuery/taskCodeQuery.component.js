// LINT_TAG 5E5E5ED46DE0E7E7E1DDCE6802A8452032BA80E196C568ECC3E9E104B513D3D8
'use strict';
import template from './taskCodeQuery.html!text';
import controller from './taskCodeQuery.controller';

let taskCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeQueryComponent;
