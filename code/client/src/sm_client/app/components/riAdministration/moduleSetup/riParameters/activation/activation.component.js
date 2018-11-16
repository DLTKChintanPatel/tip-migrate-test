// LINT_TAG 5ED6F35B9CBB4AD98B53C5E876DBF7A1255B23DD7AC7EF93B6A41AB181618952
'use strict';
import template from './activation.html!text';
import controller from './activation.controller';

let activationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default activationComponent;
