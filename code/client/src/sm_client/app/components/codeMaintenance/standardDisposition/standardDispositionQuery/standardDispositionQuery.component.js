// LINT_TAG 693399FE0A4A30CFA46EEC03ADF6BD94BDEDD6797DDE3633E02869B22F3C072F
'use strict';
import template from './standardDispositionQuery.html!text';
import controller from './standardDispositionQuery.controller';

let standardDispositionQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionQueryComponent;
