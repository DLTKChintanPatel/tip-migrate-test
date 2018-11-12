// LINT_TAG 6A2EDA1DEFAF3D55376766BCF227E2A6BE29AE895B1F3424AC4901C0C7694DBB
'use strict';
import template from './caTypeRelCauseCode.html!text';
import controller from './caTypeRelCauseCode.controller';

let caTypeRelCauseCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelCauseCodeComponent;