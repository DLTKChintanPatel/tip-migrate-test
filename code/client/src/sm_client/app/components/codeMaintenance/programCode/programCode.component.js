// LINT_TAG 3578D3F7D072BC07A269911244F77E4FEF2D56DA2F0DE2AC94E4B6C465465219
'use strict';
import template from './programCode.html!text';
import controller from './programCode.controller';

let programCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeComponent;