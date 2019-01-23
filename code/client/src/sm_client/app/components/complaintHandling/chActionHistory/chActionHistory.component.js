// LINT_TAG 4D11357A41247F77865B6B61F27F01B9177ABE7AF812B0A7FDE01F38374DB092
'use strict';
import template from './chActionHistory.html!text';
import controller from './chActionHistory.controller';

let chActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chActionHistoryComponent;